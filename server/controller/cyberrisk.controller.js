'use strict';

const Scan = require('../models/scan.model');
const {
  checkDns,
  checkEmailSecurity,
  checkTls,
  checkHttpHeaders,
  checkSubdomains,
  checkRdap,
  checkGeo,
  fetchHomepage,
} = require('../services/cyberrisk/scanner');
const { detectTechnologies } = require('../services/cyberrisk/techDetect');
const { calculateScore } = require('../services/cyberrisk/scorer');

function validateInput({ domain }) {
  const errors = [];
  if (!domain || !/^([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/.test(domain.trim())) {
    errors.push('domain: must be a valid domain (e.g. example.com)');
  }
  return errors;
}

function normalizeDomain(raw) {
  return raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .split('/')[0];
}

exports.runScan = async (req, res) => {
  const { domain: rawDomain, email = 'scan@rowthtech.com' } = req.body || {};

  const errors = validateInput({ domain: rawDomain });
  if (errors.length) {
    return res.status(400).json({ success: false, errors });
  }

  const domain = normalizeDomain(rawDomain);
  const scannedAt = new Date().toISOString();
  console.log(`[SCAN] Starting -> ${domain}`);

  try {
    const [dns, tls, http, subdomains, rdap, geo, homepage] = await Promise.all([
      checkDns(domain),
      checkTls(domain),
      checkHttpHeaders(domain),
      checkSubdomains(domain),
      checkRdap(domain),
      checkGeo(domain),
      fetchHomepage(domain),
    ]);

    const emailSec = await checkEmailSecurity(domain, dns.txt || []);
    const technologies = detectTechnologies(homepage);
    const result = calculateScore({ email: emailSec, tls, http, subdomains, dns, rdap });

    console.log(`[SCAN] Done -> ${domain} | score: ${result.overall_score}`);

    Scan.create({
      full_name: email.trim(),
      email: email.trim().toLowerCase(),
      domain,
      overall_score: result.overall_score,
      tier: result.tier,
      risk_label: result.risk_label,
      categories: result.categories,
      findings: result.findings,
      technologies,
      raw: { dns, tls, http, subdomains, rdap, geo, email_security: emailSec },
      scanned_at: scannedAt,
    })
      .then((doc) => console.log(`[DB] Saved -> ${doc._id}`))
      .catch((err) => console.error('[DB] Save failed:', err.message));

    return res.json({
      success: true,
      domain,
      scanned_at: scannedAt,
      overall_score: result.overall_score,
      tier: result.tier,
      risk_label: result.risk_label,
      categories: result.categories,
      findings: result.findings,
      technologies,
      raw: { dns, tls, http, subdomains, rdap, geo, email_security: emailSec },
    });
  } catch (err) {
    console.error(`[SCAN ERROR] ${domain}:`, err.message);
    return res.status(500).json({ success: false, error: 'Scan failed. Please try again.' });
  }
};

exports.notifyExpert = async (req, res) => {
  const { email, domain, score } = req.body || {};
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return res.status(400).json({ success: false, error: 'Valid email required.' });
  }
  if (!domain) {
    return res.status(400).json({ success: false, error: 'Domain required.' });
  }

  try {
    if (!process.env.SENDGRID_API_KEY || !process.env.SENDGRID_FROM) {
      console.error('[NOTIFY] Missing SENDGRID_API_KEY or SENDGRID_FROM in .env');
      return res.status(500).json({
        success: false,
        error: 'Email service is not configured (missing SENDGRID_API_KEY or SENDGRID_FROM).',
      });
    }

    const sgMail = require('@sendgrid/mail');
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);

    const scoreVal = Number(score) || 0;
    const html = `<!DOCTYPE html>
<html><head><meta charset="UTF-8"></head>
<body style="margin:0;padding:0;background:#f0f4ff;font-family:'Segoe UI',Arial,sans-serif;">
<div style="max-width:560px;margin:24px auto;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 4px 24px rgba(21,101,255,0.10);">
  <div style="background:linear-gradient(135deg,#020b2d 0%,#0a2472 100%);padding:28px 32px;text-align:center;">
    <div style="font-size:28px;margin-bottom:6px;">🛡️</div>
    <h1 style="color:#fff;margin:0;font-size:19px;font-weight:700;">CyberRisk Scan — Expert Follow-Up</h1>
    <p style="color:rgba(255,255,255,0.5);margin:6px 0 0;font-size:12px;">${domain}</p>
  </div>
  <div style="padding:28px 32px;">
    <p style="font-size:15px;color:#111827;margin:0 0 14px;">Hello,</p>
    <p style="font-size:13px;color:#374151;line-height:1.7;margin:0 0 16px;">
      Thank you for scanning <strong style="color:#1d4ed8;">${domain}</strong> with CyberRisk Scan.
      Your domain received a security score of <strong style="color:#1d4ed8;">${scoreVal}/100</strong>.
    </p>
    <p style="font-size:13px;color:#374151;line-height:1.7;margin:0 0 20px;">
      One of our cybersecurity experts will <strong>get in touch with you</strong> shortly to walk you through
      the findings, explain the risks in detail, and help you take the right steps to improve your security posture.
    </p>
    <div style="background:#f0f9ff;border:1px solid #bae6fd;border-radius:10px;padding:16px 20px;margin-bottom:20px;">
      <p style="font-size:12px;font-weight:600;color:#0369a1;text-transform:uppercase;letter-spacing:0.8px;margin:0 0 8px;">What to expect</p>
      <ul style="margin:0;padding-left:18px;font-size:13px;color:#374151;line-height:1.8;">
        <li>A personalised review of your domain's risk areas</li>
        <li>Actionable recommendations tailored to your setup</li>
        <li>Guidance on prioritising fixes for maximum impact</li>
      </ul>
    </div>
    <p style="font-size:12px;color:#9ca3af;line-height:1.6;margin:0;">
      If you have any urgent questions in the meantime, simply reply to this email.
    </p>
  </div>
  <div style="background:linear-gradient(135deg,#020b2d,#0a2472);padding:14px 32px;text-align:center;">
    <p style="color:rgba(255,255,255,0.4);font-size:11px;margin:0;">© ${new Date().getFullYear()} CyberRisk Rowthtech · All rights reserved</p>
  </div>
</div>
</body></html>`;

    await sgMail.send({
      from: { email: process.env.SENDGRID_FROM, name: 'CyberRisk Scan' },
      to: email.trim(),
      subject: `🛡️ Your ${domain} scan — an expert will be in touch`,
      html,
    });

    console.log(`[NOTIFY] Expert follow-up sent -> ${email}`);
    return res.json({ success: true });
  } catch (err) {
    const sgDetails = err.response && err.response.body ? JSON.stringify(err.response.body) : err.message;
    console.error('[NOTIFY] Failed:', sgDetails);
    return res.status(500).json({
      success: false,
      error: 'Failed to send notification.',
      details: err.response?.body?.errors?.[0]?.message || err.message,
    });
  }
};

exports.getScans = async (req, res) => {
  try {
    const filter = {};
    if (req.query.domain) filter.domain = req.query.domain.toLowerCase();
    if (req.query.email) filter.email = req.query.email.toLowerCase();
    const scans = await Scan.find(filter).sort({ scanned_at: -1 }).limit(20).lean();
    return res.json({ success: true, count: scans.length, scans });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
};
