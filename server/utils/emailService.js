const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

const mailUser = process.env.MAIL_USER || 'vikram.rowthtech@gmail.com';
const mailPass = process.env.MAIL_PASS || 'hiqd potr yzam mfcp';
const mailFrom = process.env.MAIL_FROM || mailUser;

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: mailUser, pass: mailPass },
});

// Embed logo as base64 so it renders in all email clients
const logoPath = path.join(__dirname, 'logo.webp');
const logoBase64 = fs.existsSync(logoPath)
  ? `data:image/webp;base64,${fs.readFileSync(logoPath).toString('base64')}`
  : 'https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png';

// ─── Helpers ──────────────────────────────────────────────────────────────────
const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount || 0);

const formatDate = () =>
  new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

// ─── Theme constants (mirrors Cost.tsx / web app) ─────────────────────────────
// #0A1744 — primary dark navy
// #192392 — primary // ─── Build breakdown rows ──────────────────────────────────────────────────────
const buildRows = (selections, itemCosts) => {
  let rows = '';

  selections.forEach((sel) => {
    (sel.labels || []).forEach((lbl, li) => {
      const hasFeatures = Array.isArray(lbl.features) && lbl.features.length > 0;
      const rawCost = itemCosts && itemCosts[String(lbl.labelId)] != null ? itemCosts[String(lbl.labelId)] : null;
      const labelCostFormatted = (rawCost !== null && rawCost > 0) ? formatCurrency(rawCost) : '—';

      const categoryCell = li === 0
        ? `<td style="padding:12px 16px;font-size:13px;font-weight:700;color:#111827;vertical-align:top;border-bottom:1px solid #F3F4F6;font-family:Arial,sans-serif;">${sel.headingName}</td>`
        : `<td style="padding:12px 16px;border-bottom:1px solid #F3F4F6;"></td>`;

      rows += `
        <tr>
          ${categoryCell}
          <td style="padding:12px 16px;font-size:13px;color:#4B5563;vertical-align:top;border-bottom:1px solid #F3F4F6;font-family:Arial,sans-serif;">
            ${lbl.labelName || ''}
          </td>
          <td style="padding:12px 16px;font-size:13px;font-weight:700;color:#111827;text-align:right;white-space:nowrap;vertical-align:top;border-bottom:1px solid #F3F4F6;font-family:Arial,sans-serif;">
            ${hasFeatures ? '—' : labelCostFormatted}
          </td>
        </tr>`;

      if (hasFeatures) {
        const featureNames = lbl.featureNames || [];
        lbl.features.forEach((featureId, fi) => {
          const featureName = featureNames[fi] || `Feature ${fi + 1}`;
          const fRawCost = itemCosts && itemCosts[String(featureId)] != null ? itemCosts[String(featureId)] : null;
          const featureCostFormatted = (fRawCost !== null && fRawCost > 0) ? formatCurrency(fRawCost) : '—';

          rows += `
            <tr>
              <td style="padding:10px 16px;border-bottom:1px solid #F3F4F6;"></td>
              <td style="padding:10px 16px 10px 24px;font-size:12px;color:#4B5563;vertical-align:top;border-bottom:1px solid #F3F4F6;font-family:Arial,sans-serif;">
                <span style="color:#374151;margin-right:6px;font-weight:700;">&#8627;</span>${featureName}
              </td>
              <td style="padding:10px 16px;font-size:12px;font-weight:700;color:#111827;text-align:right;white-space:nowrap;vertical-align:top;border-bottom:1px solid #F3F4F6;font-family:Arial,sans-serif;">
                ${featureCostFormatted}
              </td>
            </tr>`;
        });
      }
    });
  });
  return rows;
};

// ─── Email HTML ────────────────────────────────────────────────────────────────
const getEmailTemplate = (userData, selections, totalCost, totalHours, itemCosts) => {
  const rows = buildRows(selections, itemCosts);
  const weeks = Math.ceil((totalHours || 0) / 40);
  const year = new Date().getFullYear();
  const clientName = userData.userName || userData.name || (userData.userEmail || userData.email || '').split('@')[0] || 'Client';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <title>Your RowthTech Cost Estimate</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f6fb;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4f6fb;padding:30px 0;">
    <tr>
      <td align="center">
        <!-- Main Email Container -->
        <table width="600" cellpadding="0" cellspacing="0" border="0" style="background-color:#ffffff;max-width:600px;width:100%;border-radius:12px;overflow:hidden;box-shadow:0 4px 15px rgba(0,0,0,0.05);">

          <!-- HEADER -->
          <tr>
            <td style="background-color:#081138;padding:36px 30px 28px 30px;text-align:center;">
              <img src="https://rowthtech.s3.amazonaws.com/rowthtechBlog/1785137123133-f2a230-Group_1000005495.png" alt="RowthTech" width="180" style="display:block;margin:0 auto 20px;border:0;outline:none;" />
              <h1 style="color:#ffffff;font-size:26px;font-weight:800;margin:0 0 8px 0;font-family:Arial,sans-serif;letter-spacing:-0.2px;">Your Project Cost Estimate</h1>
              <p style="color:#a5b2d6;font-size:13px;margin:0 0 10px 0;font-family:Arial,sans-serif;">${formatDate()}</p>
              <table align="center" cellpadding="0" cellspacing="0" border="0" style="margin:0 auto;">
                <tr>
                  <td style="width:40px;height:3px;background-color:#E5A823;border-radius:2px;"></td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- GREETING -->
          <tr>
            <td style="padding:32px 35px 20px 35px;">
              <p style="color:#111827;font-size:16px;font-weight:700;margin:0 0 10px 0;font-family:Arial,sans-serif;">
                Hi ${clientName},
              </p>
              <p style="color:#6B7280;font-size:13px;line-height:1.6;margin:0;font-family:Arial,sans-serif;">
                Thank you for using the RowthTech cost estimator! Below is a personalized summary of your project scope and estimated breakdown.
              </p>
            </td>
          </tr>

          <!-- SUMMARY CARDS ROW -->
          <tr>
            <td style="padding:0 35px 25px 35px;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <!-- Total Estimated Cost Card -->
                  <td width="48%" style="background-color:#F2F0F9;border-radius:10px;padding:16px 18px;vertical-align:middle;">
                    <table width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td width="44" style="vertical-align:middle;">
                          <div style="width:40px;height:40px;border-radius:50%;background-color:#DCD6EE;text-align:center;line-height:40px;font-size:18px;font-weight:bold;color:#111827;margin:0 auto;">
                            $
                          </div>
                        </td>
                        <td style="padding-left:12px;vertical-align:middle;">
                          <div style="color:#6B7280;font-size:10px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;font-family:Arial,sans-serif;">TOTAL ESTIMATED COST</div>
                          <div style="color:#111827;font-size:20px;font-weight:800;margin-top:2px;font-family:Arial,sans-serif;">${formatCurrency(totalCost)}</div>
                        </td>
                      </tr>
                    </table>
                  </td>

                  <td width="4%">&nbsp;</td>

                  <!-- Estimated Timeline Card -->
                  <td width="48%" style="background-color:#EDF7FC;border-radius:10px;padding:16px 18px;vertical-align:middle;">
                    <table width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                       <td width="44" align="center" valign="middle">
  <table
    role="presentation"
    cellpadding="0"
    cellspacing="0"
    border="0"
    width="40"
    height="40"
    style="width:40px;height:40px;background:#D1EAF7;border-radius:20px;"
  >
    <tr>
      <td align="center" valign="middle">
        <img
          src="https://rowthtech.s3.amazonaws.com/rowthtechBlog/1785155359154-3dc869-svgviewer-png-output.png"
          alt="clock"
          width="15"
          height="15"
          style="display:block;border:0;"
        />
      </td>
    </tr>
  </table>
</td>
                        <td style="padding-left:12px;vertical-align:middle;">
                          <div style="color:#6B7280;font-size:10px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;font-family:Arial,sans-serif;">ESTIMATED TIMELINE</div>
                          <div style="color:#111827;font-size:20px;font-weight:800;margin-top:2px;font-family:Arial,sans-serif;">${totalHours}h <span style="font-size:12px;font-weight:400;color:#6B7280;">(~${weeks} weeks)</span></div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- PROJECT BREAKDOWN TITLE -->
          <tr>
            <td style="padding:0 35px 12px 35px;">
              <table cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="width:4px;height:18px;background-color:#192392;border-radius:2px;"></td>
                  <td style="padding-left:10px;font-size:14px;font-weight:800;color:#111827;font-family:Arial,sans-serif;letter-spacing:0.5px;">
                    <img width='16' height='16' src='https://rowthtech.s3.amazonaws.com/rowthtechBlog/1785219812082-c06c32-svgviewer-png-output__6_.png' alt='clipbooard'/> &nbsp;PROJECT BREAKDOWN
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- BREAKDOWN TABLE -->
          <tr>
            <td style="padding:0 35px 30px 35px;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;border:1px solid #E5E7EB;border-radius:8px;overflow:hidden;">
                <!-- Table Header -->
                <tr style="background-color:#EBEAEA;">
                  <th style="padding:12px 16px;text-align:left;color:#374151;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;font-family:Arial,sans-serif;width:35%;">CATEGORY</th>
                  <th style="padding:12px 16px;text-align:left;color:#374151;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;font-family:Arial,sans-serif;width:45%;">SELECTION</th>
                  <th style="padding:12px 16px;text-align:right;color:#374151;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;font-family:Arial,sans-serif;width:20%;">COST</th>
                </tr>
                <!-- Data Rows -->
                ${rows}
                <!-- Total Estimate Row -->
                <tr>
                  <td colspan="2" style="background-color:#EEF2FF;padding:16px;color:#111827;font-size:13px;font-weight:800;letter-spacing:0.5px;text-transform:uppercase;font-family:Arial,sans-serif;">
                    TOTAL ESTIMATE
                  </td>
                  <td style="background-color:#081138;padding:16px;color:#ffffff;font-size:18px;font-weight:800;text-align:right;white-space:nowrap;font-family:Arial,sans-serif;">
                    ${formatCurrency(totalCost)}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- READY TO TAKE NEXT STEP SECTION -->
          <tr>
            <td style="padding:0 35px 25px 35px;text-align:center;">
              <p style="color:#111827;font-size:15px;font-weight:700;margin:0 0 6px 0;font-family:Arial,sans-serif;">
                Ready to take the next step?
              </p>
              <p style="color:#6B7280;font-size:12px;line-height:1.5;margin:0 auto;font-family:Arial,sans-serif;max-width:440px;">
                Simply reply to this email with "YES", and our team will prepare and share a detailed Statement of Work (SOW) & Proposal with you.
              </p>
            </td>
          </tr>

          <!-- CONTACT CARDS ROW -->
          <tr>
            <td style="padding:0 35px 35px 35px;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <!-- Phone Card -->
                  <td width="48%" style="background-color:#F9FAFB;border:1px solid #F3F4F6;border-radius:10px;padding:14px 16px;">
                    <table width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                      <td width="36" align="center" valign="middle">
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="36" height="36" style="background:#192392;border-radius:8px;">
    <tr>
      <td align="center" valign="middle">
        <img
          src="https://rowthtech.s3.amazonaws.com/rowthtechBlog/1785156238650-4becc2-svgviewer-png-output__2_.png"
          alt="Phone"
          width="16"
          height="16"
          style="display:block;border:0;"
        />
      </td>
    </tr>
  </table>
</td>
                        <td style="padding-left:12px;vertical-align:middle;">
                          <div style="color:#9CA3AF;font-size:9px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;font-family:Arial,sans-serif;">TALK TO US</div>
                          <div style="color:#111827;font-size:13px;font-weight:700;margin-top:2px;font-family:Arial,sans-serif;">+91 95922 26666</div>
                        </td>
                      </tr>
                    </table>
                  </td>

                  <td width="4%">&nbsp;</td>

                  <!-- Email Card -->
                  <td width="48%" style="background-color:#F9FAFB;border:1px solid #F3F4F6;border-radius:10px;padding:14px 16px;">
                    <table width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                      <td width="36" align="center" valign="middle">
  <div
    style="width:36px;height:36px;border-radius:8px;background:#192392;text-align:center;line-height:36px;margin:0 auto;"
  >
    <img
      src="https://rowthtech.s3.amazonaws.com/rowthtechBlog/1785156434016-b16e8f-svgviewer-png-output__3_.png"
      alt="Email"
      width="16"
      height="16"
      style="display:inline-block;vertical-align:middle;border:0;"
    />
  </div>
</td>
                        <td style="padding-left:12px;vertical-align:middle;">
                          <div style="color:#9CA3AF;font-size:9px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;font-family:Arial,sans-serif;">WRITE US AT</div>
                          <div style="color:#111827;font-size:13px;font-weight:700;margin-top:2px;font-family:Arial,sans-serif;">hello@rowthtech.com</div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- FOOTER BAR -->
          <tr>
            <td style="background-color:#DCE4FB;padding:14px 35px;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="color:#55699C;font-size:11px;font-family:Arial,sans-serif;">
                    © ${year} RowthTech. All rights reserved.
                  </td>
                  <td style="color:#55699C;font-size:11px;font-family:Arial,sans-serif;text-align:right;">
                     <img
      src="https://rowthtech.s3.amazonaws.com/rowthtechBlog/1785219795773-f349a3-svgviewer-png-output__5_.png"
      alt="Globe"
      width="16"
      height="16"
      style="display:inline-block;vertical-align:middle;border:0;"
    /> <a href="https://www.rowthtech.com" style="color:#55699C;text-decoration:none;">www.rowthtech.com</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
};

// ─── Send notification ─────────────────────────────────────────────────────────
// itemCosts: optional map of labelId -> cost for per-row pricing in the table
const sendSelectionNotification = async (userData, selections, totalCost, totalHours, itemCosts = {}) => {
  try {
    const emailHtml = getEmailTemplate(userData, selections, totalCost, totalHours, itemCosts);

    const userMailOptions = {
      from: { name: 'RowthTech Support', address: mailFrom },
      to: userData.email,
      cc: ['mukeshbhandari@rowthtech.com', 'vikram@rowthtech.com', 'ravishdahuja@rowthtech.com'],
      subject: 'Your RowthTech Project Cost Estimate',
      html: emailHtml,
      priority: 'high',
    };

    const supportMailOptions = {
      from: { name: 'RowthTech Support', address: mailFrom },
      to: process.env.COST_ESTIMATION_MAIL_TO || 'mukeshbhandari@rowthtech.com',
      cc: ['support@rowthtech.com', 'deepak@rowthtech.com'],
      subject: 'New Cost-Estimation Request',
      html: emailHtml,
      priority: 'high',
    };

    const [userMail, supportMail] = await Promise.all([
      transporter.sendMail(userMailOptions),
      transporter.sendMail(supportMailOptions),
    ]);

    return { success: true, supportMail, userMail };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error };
  }
};

// ─── Lead notification (internal only — no email sent to the user) ────────────
const sendLeadNotification = async (userData, selections, totalCost, totalHours, itemCosts = {}) => {
  try {
    const year = new Date().getFullYear();
    const clientName = userData.userName || userData.name || (userData.userEmail || userData.email || '').split('@')[0] || 'Lead';
    const clientEmail = userData.userEmail || userData.email || '';

    // Build a compact "selections at time of reveal" table (no costs shown)
    let selectionRows = '';
    (selections || []).forEach((sel) => {
      (sel.labels || []).forEach((lbl, li) => {
        const categoryCell = li === 0
          ? `<td style="padding:9px 14px;font-size:12px;font-weight:700;color:#111827;vertical-align:top;border-bottom:1px solid #F3F4F6;font-family:Arial,sans-serif;">${sel.headingName}</td>`
          : `<td style="padding:9px 14px;border-bottom:1px solid #F3F4F6;"></td>`;
        selectionRows += `<tr>${categoryCell}<td style="padding:9px 14px;font-size:12px;color:#4B5563;vertical-align:top;border-bottom:1px solid #F3F4F6;font-family:Arial,sans-serif;">${lbl.labelName || ''}</td></tr>`;
        (lbl.featureNames || []).forEach((fn) => {
          selectionRows += `<tr><td style="padding:7px 14px;border-bottom:1px solid #F3F4F6;"></td><td style="padding:7px 14px 7px 24px;font-size:11px;color:#6B7280;border-bottom:1px solid #F3F4F6;font-family:Arial,sans-serif;"><span style="color:#374151;font-weight:700;margin-right:5px;">&#8627;</span>${fn}</td></tr>`;
        });
      });
    });

    const selectionsSection = selectionRows ? `
          <!-- PARTIAL SELECTIONS -->
          <tr>
            <td style="padding:0 35px 8px 35px;">
              <table cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="width:4px;height:16px;background-color:#192392;border-radius:2px;"></td>
                  <td style="padding-left:10px;font-size:13px;font-weight:800;color:#111827;font-family:Arial,sans-serif;letter-spacing:0.4px;text-transform:uppercase;">Selections So Far</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:0 35px 28px 35px;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;border:1px solid #E5E7EB;border-radius:8px;overflow:hidden;">
                <tr style="background-color:#EBEAEA;">
                  <th style="padding:10px 14px;text-align:left;color:#374151;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;font-family:Arial,sans-serif;width:40%;">CATEGORY</th>
                  <th style="padding:10px 14px;text-align:left;color:#374151;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;font-family:Arial,sans-serif;">SELECTION</th>
                </tr>
                ${selectionRows}
              </table>
            </td>
          </tr>` : '';

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <title>New Lead — Partial Cost Estimate</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f6fb;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4f6fb;padding:30px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" border="0" style="background-color:#ffffff;max-width:600px;width:100%;border-radius:12px;overflow:hidden;box-shadow:0 4px 15px rgba(0,0,0,0.05);">

          <!-- HEADER -->
          <tr>
            <td style="background-color:#081138;padding:30px 30px 22px 30px;text-align:center;">
              <img src="https://rowthtech.s3.amazonaws.com/rowthtechBlog/1785137123133-f2a230-Group_1000005495.png" alt="RowthTech" width="180" style="display:block;margin:0 auto 20px;border:0;outline:none;" />
              <h1 style="color:#ffffff;font-size:22px;font-weight:800;margin:0 0 6px 0;font-family:Arial,sans-serif;">New Lead Captured</h1>
              <p style="color:#a5b2d6;font-size:12px;margin:0 0 10px 0;font-family:Arial,sans-serif;">${formatDate()}</p>
              <table align="center" cellpadding="0" cellspacing="0" border="0" style="margin:0 auto;">
                <tr><td style="width:40px;height:3px;background-color:#E5A823;border-radius:2px;"></td></tr>
              </table>
            </td>
          </tr>

          <!-- LEAD INFO -->
          <tr>
            <td style="padding:26px 35px 20px 35px;">
              <p style="color:#111827;font-size:14px;font-weight:700;margin:0 0 10px 0;font-family:Arial,sans-serif;text-transform:uppercase;letter-spacing:0.4px;">Lead Details</p>
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #E5E7EB;border-radius:8px;overflow:hidden;">
                <tr style="background:#F9FAFB;">
                  <td style="padding:11px 16px;font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;letter-spacing:0.5px;font-family:Arial,sans-serif;width:28%;">Name</td>
                  <td style="padding:11px 16px;font-size:13px;color:#111827;font-weight:600;font-family:Arial,sans-serif;">${clientName}</td>
                </tr>
                <tr style="border-top:1px solid #F3F4F6;">
                  <td style="padding:11px 16px;font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;letter-spacing:0.5px;font-family:Arial,sans-serif;">Email</td>
                  <td style="padding:11px 16px;font-size:13px;color:#192392;font-weight:700;font-family:Arial,sans-serif;">${clientEmail}</td>
                </tr>
                <tr style="background:#F9FAFB;border-top:1px solid #F3F4F6;">
                  <td style="padding:11px 16px;font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;letter-spacing:0.5px;font-family:Arial,sans-serif;">Date</td>
                  <td style="padding:11px 16px;font-size:13px;color:#111827;font-family:Arial,sans-serif;">${formatDate()}</td>
                </tr>
              </table>
            </td>
          </tr>

          ${selectionsSection}

          <!-- FOOTER -->
          <tr>
            <td style="background-color:#DCE4FB;padding:12px 35px;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="color:#55699C;font-size:11px;font-family:Arial,sans-serif;">© ${year} RowthTech. All rights reserved.</td>
                  <td style="color:#55699C;font-size:11px;font-family:Arial,sans-serif;text-align:right;">
                    <img src="https://rowthtech.s3.amazonaws.com/rowthtechBlog/1785219795773-f349a3-svgviewer-png-output__5_.png" alt="Globe" width="12" height="12" style="display:inline-block;vertical-align:middle;border:0;" />
                    <a href="https://www.rowthtech.com" style="color:#55699C;text-decoration:none;margin-left:4px;">www.rowthtech.com</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

    const mailOptions = {
      from: { name: 'RowthTech Cost Estimator', address: mailFrom },
      to: ['vikram@rowthtech.com', 'ravishdahuja@rowthtech.com', 'mukeshbhandari@rowthtech.com'],
      subject: `New Lead: ${clientEmail} — Partial Estimate`,
      html,
      priority: 'high',
    };

    const result = await transporter.sendMail(mailOptions);
    return { success: true, result };
  } catch (error) {
    console.error('Error sending lead email:', error);
    return { success: false, error };
  }
};

module.exports = { sendSelectionNotification, sendLeadNotification };
