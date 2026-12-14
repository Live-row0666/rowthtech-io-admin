'use strict';
const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

// ─── Helpers ─────────────────────────────────────────────────────────────────

function scoreColor(score) {
  if (score > 75) return '#16a34a';
  if (score > 50) return '#d97706';
  if (score > 25) return '#ea580c';
  return '#dc2626';
}

function scoreGrade(score) {
  if (score > 90) return 'A+';
  if (score > 80) return 'A';
  if (score > 70) return 'B';
  if (score > 55) return 'C';
  if (score > 40) return 'D';
  return 'F';
}

function severityDot(severity) {
  const colors = { Critical: '#dc2626', High: '#ea580c', Medium: '#d97706', Low: '#65a30d', Info: '#0284c7' };
  return `<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${colors[severity] || '#6b7280'};margin-right:6px;vertical-align:middle;"></span>`;
}

function actionLine(score) {
  if (score > 75) return 'Your domain looks healthy. Keep monitoring regularly.';
  if (score > 50) return 'A few issues need attention — review the findings below and act within the month.';
  if (score > 25) return 'Several high-risk issues detected — we recommend addressing these this week.';
  return 'Critical vulnerabilities found — immediate action is strongly recommended.';
}

// ─── Email builder ────────────────────────────────────────────────────────────

function buildEmailHtml({ fullName, domain, result, technologies, geo, tls, rdap, emailSec, scannedAt }) {
  const { overall_score, risk_label, categories, findings } = result;
  const color  = scoreColor(overall_score);
  const grade  = scoreGrade(overall_score);
  const action = actionLine(overall_score);

  // Top 3 findings only
  const topFindings = findings.slice(0, 3).map((f) => `
    <tr>
      <td style="padding:10px 14px;border-bottom:1px solid #f3f4f6;font-size:13px;color:#374151;line-height:1.5;">
        ${severityDot(f.severity)}<strong style="color:#111827;">${f.severity}</strong> &nbsp;·&nbsp; ${f.text}
      </td>
    </tr>`).join('');

  // Category score pills (inline)
  const catPills = categories.map((c) => `
    <td style="padding:0 6px;text-align:center;">
      <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;padding:10px 8px;min-width:90px;">
        <div style="font-size:18px;font-weight:700;color:${scoreColor(c.score)};">${c.score}</div>
        <div style="font-size:10px;color:#6b7280;margin-top:2px;line-height:1.3;">${c.name}</div>
      </div>
    </td>`).join('');

  // Tech tags (max 8)
  const techTags = technologies.slice(0, 8).map((t) =>
    `<span style="display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;padding:3px 10px;border-radius:20px;font-size:11px;margin:3px 3px 0 0;">${t.name}${t.version ? ` ${t.version}` : ''}</span>`
  ).join('');

  // Quick facts
  const tlsStatus = tls.connected
    ? `✅ Valid · ${tls.protocol || 'TLS'} · ${tls.days_to_expiry ?? '?'} days left`
    : `❌ ${tls.error || 'Not connected'}`;
  const spfStatus  = emailSec.spf_present  ? '✅ Present' : '❌ Missing';
  const dmarcStatus = emailSec.dmarc_present ? `✅ ${emailSec.dmarc_policy || 'present'}` : '❌ Missing';
  const geoLine    = geo.country ? `${geo.city ? geo.city + ', ' : ''}${geo.country}` : 'Unknown';

  return `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>CyberRisk Report — ${domain}</title></head>
<body style="margin:0;padding:0;background:#f0f4ff;font-family:'Segoe UI',Arial,sans-serif;">
<div style="max-width:600px;margin:24px auto;background:#ffffff;border-radius:14px;overflow:hidden;box-shadow:0 4px 24px rgba(21,101,255,0.10);">

  <!-- ── Header ── -->
  <div style="background:linear-gradient(135deg,#020b2d 0%,#0a2472 100%);padding:28px 32px;text-align:center;">
    <div style="font-size:30px;margin-bottom:4px;">🛡️</div>
    <h1 style="color:#fff;margin:0;font-size:20px;font-weight:700;letter-spacing:-0.3px;">CyberRisk Scan Report</h1>
    <p style="color:rgba(255,255,255,0.5);margin:5px 0 0;font-size:12px;">${new Date(scannedAt).toDateString()} &nbsp;·&nbsp; ${domain}</p>
  </div>

  <!-- ── Greeting ── -->
  <div style="padding:24px 32px 0;">
    <p style="font-size:15px;color:#111827;margin:0;">Hi <strong>${fullName}</strong>,</p>
    <p style="font-size:13px;color:#6b7280;margin:8px 0 0;line-height:1.6;">
      Your security scan for <strong style="color:#1d4ed8;">${domain}</strong> is complete.
      ${action}
    </p>
  </div>

  <!-- ── Score Card ── -->
  <div style="margin:20px 32px;background:linear-gradient(135deg,#020b2d,#0a2472);border-radius:12px;padding:20px 24px;display:flex;align-items:center;">
    <table style="width:100%;border-collapse:collapse;">
      <tr>
        <td style="width:100px;text-align:center;vertical-align:middle;">
          <div style="font-size:52px;font-weight:800;color:${color};line-height:1;">${grade}</div>
          <div style="font-size:11px;color:rgba(255,255,255,0.5);margin-top:2px;">${overall_score}/100</div>
        </td>
        <td style="padding-left:20px;vertical-align:middle;">
          <div style="font-size:18px;font-weight:700;color:#fff;">${risk_label}</div>
          <div style="font-size:12px;color:rgba(255,255,255,0.55);margin-top:4px;">Overall Security Score</div>
          <div style="margin-top:10px;background:rgba(255,255,255,0.1);border-radius:6px;height:6px;overflow:hidden;">
            <div style="width:${overall_score}%;height:100%;background:${color};border-radius:6px;"></div>
          </div>
        </td>
      </tr>
    </table>
  </div>

  <!-- ── Category Scores ── -->
  <div style="padding:0 32px 20px;">
    <p style="font-size:12px;font-weight:600;color:#6b7280;text-transform:uppercase;letter-spacing:0.8px;margin:0 0 10px;">Score Breakdown</p>
    <table style="width:100%;border-collapse:collapse;"><tr>${catPills}</tr></table>
  </div>

  <!-- ── Top Findings ── -->
  ${topFindings ? `
  <div style="padding:0 32px 20px;">
    <p style="font-size:12px;font-weight:600;color:#6b7280;text-transform:uppercase;letter-spacing:0.8px;margin:0 0 10px;">Top Findings</p>
    <table style="width:100%;border-collapse:collapse;border:1px solid #f3f4f6;border-radius:8px;overflow:hidden;">
      <tbody>${topFindings}</tbody>
    </table>
  </div>` : ''}

  <!-- ── Quick Facts ── -->
  <div style="margin:0 32px 20px;background:#f9fafb;border:1px solid #e5e7eb;border-radius:10px;padding:14px 18px;">
    <p style="font-size:12px;font-weight:600;color:#6b7280;text-transform:uppercase;letter-spacing:0.8px;margin:0 0 10px;">Quick Facts</p>
    <table style="width:100%;font-size:12px;color:#374151;border-collapse:collapse;">
      <tr>
        <td style="padding:4px 0;color:#9ca3af;width:110px;">SSL / TLS</td>
        <td style="padding:4px 0;">${tlsStatus}</td>
      </tr>
      <tr>
        <td style="padding:4px 0;color:#9ca3af;">SPF</td>
        <td style="padding:4px 0;">${spfStatus}</td>
      </tr>
      <tr>
        <td style="padding:4px 0;color:#9ca3af;">DMARC</td>
        <td style="padding:4px 0;">${dmarcStatus}</td>
      </tr>
      <tr>
        <td style="padding:4px 0;color:#9ca3af;">Location</td>
        <td style="padding:4px 0;">${geoLine}</td>
      </tr>
      ${rdap.age_days !== null ? `
      <tr>
        <td style="padding:4px 0;color:#9ca3af;">Domain Age</td>
        <td style="padding:4px 0;">${rdap.age_days} days${rdap.registrar ? ` · ${rdap.registrar}` : ''}</td>
      </tr>` : ''}
    </table>
  </div>

  <!-- ── Technologies ── -->
  ${techTags ? `
  <div style="padding:0 32px 20px;">
    <p style="font-size:12px;font-weight:600;color:#6b7280;text-transform:uppercase;letter-spacing:0.8px;margin:0 0 8px;">Detected Technologies</p>
    <div>${techTags}</div>
  </div>` : ''}

  <!-- ── Disclaimer ── -->
  <div style="padding:0 32px 20px;">
    <p style="font-size:11px;color:#d1d5db;line-height:1.6;border-top:1px solid #f3f4f6;padding-top:14px;margin:0;">
      This report is based on passive external scanning. It may not reflect internal controls or recent changes. Validate findings with your security team.
    </p>
  </div>

  <!-- ── Footer ── -->
  <div style="background:linear-gradient(135deg,#020b2d,#0a2472);padding:16px 32px;text-align:center;">
    <p style="color:rgba(255,255,255,0.4);font-size:11px;margin:0;">© ${new Date().getFullYear()} CyberRisk Rowthtech · All rights reserved</p>
  </div>

</div>
</body>
</html>`;
}

// ─── Send ─────────────────────────────────────────────────────────────────────

async function sendReportEmail({ to, fullName, domain, result, technologies, geo, tls, rdap, emailSec, scannedAt }) {
  const html = buildEmailHtml({ fullName, domain, result, technologies, geo, tls, rdap, emailSec, scannedAt });
  await sgMail.send({
    from: { email: process.env.SENDGRID_FROM, name: 'CyberRisk Scan' },
    to,
    subject: `🛡️ ${domain} Security Score: ${result.overall_score}/100 — ${result.risk_label}`,
    html,
  });
}

module.exports = { sendReportEmail };
