'use strict';
/**
 * scanner.js
 * All passive OSINT checks using only:
 *  - Node built-ins (dns, https, net, tls)
 *  - Free public APIs (no key required):
 *      ip-api.com, rdap.org, crt.sh
 */

const dns = require('dns').promises;
const https = require('https');
const tls = require('tls');
const net = require('net');

const TIMEOUT_MS = 8000;
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124.0 Safari/537.36';

// ─── helpers ────────────────────────────────────────────────────────────────

function fetchJson(url, opts = {}) {
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve(null), opts.timeout || TIMEOUT_MS);
    https.get(url, { headers: { 'User-Agent': UA } }, (res) => {
      let raw = '';
      res.on('data', (c) => { raw += c; if (raw.length > 2_000_000) res.destroy(); });
      res.on('end', () => {
        clearTimeout(timer);
        try { resolve(JSON.parse(raw)); } catch { resolve(null); }
      });
      res.on('error', () => { clearTimeout(timer); resolve(null); });
    }).on('error', () => { clearTimeout(timer); resolve(null); });
  });
}

function fetchText(url, opts = {}) {
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve(''), opts.timeout || TIMEOUT_MS);
    const mod = url.startsWith('https') ? https : require('http');
    mod.get(url, { headers: { 'User-Agent': UA } }, (res) => {
      // follow one redirect
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        clearTimeout(timer);
        return fetchText(res.headers.location, opts).then(resolve);
      }
      let raw = '';
      res.on('data', (c) => { raw += c; if (raw.length > 500_000) res.destroy(); });
      res.on('end', () => { clearTimeout(timer); resolve(raw); });
      res.on('error', () => { clearTimeout(timer); resolve(''); });
    }).on('error', () => { clearTimeout(timer); resolve(''); });
  });
}

function fetchWithHeaders(url) {
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve({ ok: false, status: 0, headers: {}, body: '' }), TIMEOUT_MS);
    const mod = url.startsWith('https') ? https : require('http');
    mod.get(url, { headers: { 'User-Agent': UA } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        clearTimeout(timer);
        return fetchWithHeaders(res.headers.location).then(resolve);
      }
      let body = '';
      res.on('data', (c) => { body += c; if (body.length > 300_000) res.destroy(); });
      res.on('end', () => {
        clearTimeout(timer);
        resolve({ ok: res.statusCode < 400, status: res.statusCode, headers: res.headers, body });
      });
      res.on('error', () => { clearTimeout(timer); resolve({ ok: false, status: 0, headers: {}, body: '' }); });
    }).on('error', () => { clearTimeout(timer); resolve({ ok: false, status: 0, headers: {}, body: '' }); });
  });
}

// ─── DNS check ──────────────────────────────────────────────────────────────

async function checkDns(domain) {
  const out = { a: [], mx: [], ns: [], txt: [], cname: [], error: null };
  const types = [['A', 'a'], ['MX', 'mx'], ['NS', 'ns'], ['TXT', 'txt'], ['CNAME', 'cname']];
  await Promise.allSettled(
    types.map(async ([type, key]) => {
      try {
        const records = await dns.resolve(domain, type);
        out[key] = records.map((r) => (typeof r === 'object' ? JSON.stringify(r) : String(r)));
      } catch { /* ignore */ }
    })
  );
  return out;
}

// ─── Email security (SPF / DMARC / DKIM probe) ──────────────────────────────

async function checkEmailSecurity(domain, txtRecords) {
  const spf = txtRecords.find((t) => t.toLowerCase().includes('v=spf1')) || null;

  let dmarcRecord = null;
  let dmarcPolicy = null;
  try {
    const recs = await dns.resolveTxt(`_dmarc.${domain}`);
    for (const parts of recs) {
      const txt = parts.join('');
      if (txt.toLowerCase().includes('v=dmarc1')) {
        dmarcRecord = txt;
        const m = txt.match(/p=([^;]+)/i);
        if (m) dmarcPolicy = m[1].trim().toLowerCase();
      }
    }
  } catch { /* no DMARC */ }

  const selectors = ['default', 'selector1', 'selector2', 'google', 'k1', 'mail'];
  const dkimFound = (
    await Promise.allSettled(
      selectors.map((s) =>
        dns.resolveTxt(`${s}._domainkey.${domain}`).then(() => s).catch(() => null)
      )
    )
  ).map((r) => r.value).filter(Boolean);

  return {
    spf_present: !!spf,
    spf_record: spf,
    dmarc_present: !!dmarcRecord,
    dmarc_policy: dmarcPolicy,
    dkim_selectors_found: dkimFound,
  };
}

// ─── TLS certificate ─────────────────────────────────────────────────────────

function checkTls(domain) {
  return new Promise((resolve) => {
    const out = { connected: false, protocol: null, issuer: null, expires: null, days_to_expiry: null, self_signed: false, error: null };
    const timer = setTimeout(() => { out.error = 'timeout'; resolve(out); }, 6000);
    try {
      const socket = tls.connect(443, domain, { servername: domain, rejectUnauthorized: false }, () => {
        clearTimeout(timer);
        out.connected = true;
        out.protocol = socket.getProtocol();
        const cert = socket.getPeerCertificate();
        if (cert && cert.issuer) {
          out.issuer = cert.issuer.O || cert.issuer.CN || null;
          out.self_signed = cert.issuer.CN === cert.subject?.CN;
        }
        if (cert && cert.valid_to) {
          const exp = new Date(cert.valid_to);
          out.expires = exp.toISOString();
          out.days_to_expiry = Math.floor((exp - Date.now()) / 86_400_000);
        }
        socket.destroy();
        resolve(out);
      });
      socket.on('error', (e) => { clearTimeout(timer); out.error = e.message; resolve(out); });
    } catch (e) {
      clearTimeout(timer);
      out.error = e.message;
      resolve(out);
    }
  });
}

// ─── HTTP security headers ───────────────────────────────────────────────────

const SECURITY_HEADERS = [
  'strict-transport-security',
  'content-security-policy',
  'x-frame-options',
  'x-content-type-options',
  'referrer-policy',
  'permissions-policy',
];

async function checkHttpHeaders(domain) {
  const out = { reachable: false, status: null, server: null, headers_present: [], headers_missing: [], error: null };
  try {
    const res = await fetchWithHeaders(`https://${domain}`);
    if (!res.ok && res.status === 0) {
      out.error = 'unreachable';
      return out;
    }
    out.reachable = true;
    out.status = res.status;
    out.server = res.headers['server'] || null;
    const present = SECURITY_HEADERS.filter((h) => res.headers[h]);
    out.headers_present = present;
    out.headers_missing = SECURITY_HEADERS.filter((h) => !res.headers[h]);
    return out;
  } catch (e) {
    out.error = e.message;
    return out;
  }
}

// ─── Subdomain count via crt.sh ──────────────────────────────────────────────

async function checkSubdomains(domain) {
  const out = { count: 0, sample: [], error: null };
  try {
    const data = await fetchJson(`https://crt.sh/?q=%.${domain}&output=json`, { timeout: 10000 });
    if (Array.isArray(data)) {
      const names = new Set();
      for (const row of data) {
        for (const name of (row.name_value || '').split('\n')) {
          const n = name.trim().toLowerCase();
          if (n && !n.includes('*')) names.add(n);
        }
      }
      out.count = names.size;
      out.sample = [...names].sort().slice(0, 20);
    }
  } catch (e) {
    out.error = e.message;
  }
  return out;
}

// ─── Domain age via RDAP ─────────────────────────────────────────────────────

async function checkRdap(domain) {
  const out = { registrar: null, created: null, age_days: null, error: null };
  try {
    const data = await fetchJson(`https://rdap.org/domain/${domain}`);
    if (data && data.events) {
      for (const ev of data.events) {
        if (ev.eventAction === 'registration') {
          out.created = ev.eventDate;
          const created = new Date(ev.eventDate);
          out.age_days = Math.floor((Date.now() - created) / 86_400_000);
        }
      }
      for (const entity of (data.entities || [])) {
        if ((entity.roles || []).includes('registrar')) {
          const vcard = (entity.vcardArray || [null, []])[1] || [];
          for (const field of vcard) {
            if (field[0] === 'fn') { out.registrar = field[3]; break; }
          }
        }
      }
    }
  } catch (e) {
    out.error = e.message;
  }
  return out;
}

// ─── Geo / IP info via ip-api.com (free, no key) ────────────────────────────

async function checkGeo(domain) {
  const out = { city: null, country: null, isp: null, org: null, error: null };
  try {
    const data = await fetchJson(
      `http://ip-api.com/json/${domain}?fields=status,country,city,isp,org,query`,
      { timeout: 5000 }
    );
    if (data && data.status === 'success') {
      out.city = data.city;
      out.country = data.country;
      out.isp = data.isp;
      out.org = data.org;
      out.ip = data.query;
    }
  } catch (e) {
    out.error = e.message;
  }
  return out;
}

// ─── Homepage fetch (for tech detection) ────────────────────────────────────

async function fetchHomepage(domain) {
  for (const url of [`https://${domain}`, `https://www.${domain}`, `http://${domain}`]) {
    try {
      const res = await fetchWithHeaders(url);
      if (res.ok || res.status > 0) return res;
    } catch { /* try next */ }
  }
  return null;
}

module.exports = {
  checkDns,
  checkEmailSecurity,
  checkTls,
  checkHttpHeaders,
  checkSubdomains,
  checkRdap,
  checkGeo,
  fetchHomepage,
};
