'use strict';
/**
 * scorer.js
 * Calculates per-category scores and overall risk score.
 * Mirrors the Python eagle scanner weight system.
 *
 * Categories & weights:
 *   email_security   0.25
 *   tls              0.20
 *   web_hardening    0.15
 *   exposure         0.20
 *   reputation       0.20
 *
 * Score: 0–100 (higher = safer)
 * Tier:  low | medium | high | critical
 */

function tierForScore(score) {
  if (score > 75) return 'low';
  if (score > 50) return 'medium';
  if (score > 25) return 'high';
  return 'critical';
}

function riskLabel(score) {
  if (score > 75) return 'Low Risk';
  if (score > 50) return 'Medium Risk';
  if (score > 25) return 'High Risk';
  return 'Critical Risk';
}

// ─── Category scorers ────────────────────────────────────────────────────────

function scoreEmailSecurity(email) {
  let score = 100;
  const findings = [];

  if (!email.spf_present) {
    score -= 35;
    findings.push({ severity: 'High', text: 'No SPF record — domain can be spoofed in email From/Return-Path.' });
  }
  if (!email.dmarc_present) {
    score -= 35;
    findings.push({ severity: 'High', text: 'No DMARC record — spoofed emails have no enforcement path.' });
  } else if (!email.dmarc_policy || email.dmarc_policy === 'none') {
    score -= 15;
    findings.push({ severity: 'Medium', text: 'DMARC policy is "none" — monitoring only, not enforced.' });
  }
  if (!email.dkim_selectors_found || email.dkim_selectors_found.length === 0) {
    score -= 10;
    findings.push({ severity: 'Low', text: 'No DKIM selector found among common defaults.' });
  }

  return { code: 'email_security', name: 'Email Security', score: Math.max(score, 0), weight: 0.25, findings };
}

function scoreTls(tls) {
  let score = 100;
  const findings = [];

  if (!tls.connected) {
    score -= 50;
    findings.push({ severity: 'High', text: `TLS handshake failed: ${tls.error || 'unknown error'}` });
  } else {
    if (tls.self_signed) {
      score -= 40;
      findings.push({ severity: 'High', text: 'Certificate is self-signed or untrusted.' });
    }
    if (tls.days_to_expiry !== null) {
      if (tls.days_to_expiry < 0) {
        score -= 50;
        findings.push({ severity: 'Critical', text: 'SSL certificate has already expired.' });
      } else if (tls.days_to_expiry < 14) {
        score -= 25;
        findings.push({ severity: 'High', text: `SSL certificate expires in ${tls.days_to_expiry} days.` });
      } else if (tls.days_to_expiry < 30) {
        score -= 10;
        findings.push({ severity: 'Medium', text: `SSL certificate expires in ${tls.days_to_expiry} days.` });
      }
    }
    if (tls.protocol && (tls.protocol.includes('TLSv1.0') || tls.protocol.includes('TLSv1.1'))) {
      score -= 30;
      findings.push({ severity: 'High', text: `Legacy TLS protocol in use: ${tls.protocol}` });
    }
  }

  return { code: 'tls', name: 'TLS / Certificate', score: Math.max(score, 0), weight: 0.20, findings };
}

function scoreWebHardening(http) {
  if (!http.reachable) {
    return {
      code: 'web_hardening', name: 'Web Hardening', score: 50, weight: 0.15,
      findings: [{ severity: 'Medium', text: 'Site not reachable over HTTPS — unscored.' }],
    };
  }
  let score = 100;
  const findings = [];
  for (const h of (http.headers_missing || [])) {
    score -= 10;
    findings.push({ severity: 'Low', text: `Missing security header: ${h}` });
  }
  return { code: 'web_hardening', name: 'Web Hardening', score: Math.max(score, 0), weight: 0.15, findings };
}

function scoreExposure(subdomains, dns) {
  let score = 100;
  const findings = [];
  const count = subdomains.count || 0;

  if (count > 200) {
    score -= 30;
    findings.push({ severity: 'Medium', text: `${count} certificate-visible subdomains — large attack surface.` });
  } else if (count > 50) {
    score -= 15;
    findings.push({ severity: 'Low', text: `${count} certificate-visible subdomains detected.` });
  }
  if (!dns.mx || dns.mx.length === 0) {
    findings.push({ severity: 'Info', text: 'No MX records found (may be intentional).' });
  }

  return { code: 'exposure', name: 'Exposure Surface', score: Math.max(score, 0), weight: 0.20, findings };
}

function scoreReputation(rdap) {
  let score = 100;
  const findings = [];
  const age = rdap.age_days;

  if (age !== null && age !== undefined) {
    if (age < 90) {
      score -= 40;
      findings.push({ severity: 'High', text: `Domain registered only ${age} days ago — common fraud/phishing signal.` });
    } else if (age < 365) {
      score -= 15;
      findings.push({ severity: 'Medium', text: `Domain is under a year old (${age} days).` });
    }
  } else {
    score -= 5;
    findings.push({ severity: 'Info', text: 'Domain registration age unavailable via RDAP.' });
  }

  return { code: 'reputation', name: 'Domain Reputation', score: Math.max(score, 0), weight: 0.20, findings };
}

// ─── Main ────────────────────────────────────────────────────────────────────

function applyRowthtechDeduction(score) {
  if (score > 50) return score - 20;
  if (score > 30) return score - 10;
  if (score > 20) return score - 5;
  if (score > 10) return score - 3;
  return score; // <= 10 (includes <= 5): no change
}

function calculateScore({ email, tls, http, subdomains, dns, rdap }) {
  const categories = [
    scoreEmailSecurity(email),
    scoreTls(tls),
    scoreWebHardening(http),
    scoreExposure(subdomains, dns),
    scoreReputation(rdap),
  ];

  const totalWeight = categories.reduce((s, c) => s + c.weight, 0);
  const rawOverall = Math.round(
    categories.reduce((s, c) => s + c.score * c.weight, 0) / totalWeight
  );
  const overall = applyRowthtechDeduction(rawOverall);

  // Flatten all findings sorted by severity
  const severityOrder = { Critical: 0, High: 1, Medium: 2, Low: 3, Info: 4 };
  const allFindings = categories
    .flatMap((c) => c.findings.map((f) => ({ ...f, category: c.name })))
    .sort((a, b) => (severityOrder[a.severity] ?? 5) - (severityOrder[b.severity] ?? 5));

  return {
    overall_score: overall,
    tier: tierForScore(overall),
    risk_label: riskLabel(overall),
    categories,
    findings: allFindings,
  };
}

module.exports = { calculateScore, tierForScore, riskLabel };
