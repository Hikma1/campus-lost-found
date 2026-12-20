
const sendEmailViaGoogleScript = async ({ to, subject, html }) => {
  const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
  const secret = process.env.GOOGLE_SCRIPT_SECRET;

  if (!scriptUrl || !secret) {
    throw new Error(
      'Google email service environment variables are missing.'
    );
  }

  const response = await fetch(scriptUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      to,
      subject,
      html,
      secret,
    }),
    redirect: 'follow',
  });

  const responseText = await response.text();

  let result;

  try {
    result = JSON.parse(responseText);
  } catch {
    throw new Error('Invalid response from Google email service.');
  }

  if (!response.ok || !result.success) {
    throw new Error(
      result.message || 'Failed to send email through Google Apps Script.'
    );
  }

  return result;
};


// ==========================================
// EMAIL VERIFICATION
// ==========================================

export const sendVerificationEmail = async ({
  to,
  fullName,
  verificationUrl,
}) => {
  await sendEmailViaGoogleScript({
    to,
    subject: 'Verify your AAU Lost & Found account',
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1">
        </head>
        <body style="margin:0;padding:0;background:#F7F8FA;font-family:Inter,Manrope,'Plus Jakarta Sans',sans-serif;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background:#F7F8FA;padding:40px 20px;">
            <tr>
              <td align="center">
                <table width="560" cellpadding="0" cellspacing="0" style="background:#FFFFFF;border-radius:16px;border:1px solid #E6EAF0;overflow:hidden;">
                  <!-- Header -->
                  <tr>
                    <td style="background:#172B4D;padding:32px 40px;text-align:center;">
                      <h1 style="margin:0;color:#FFFFFF;font-size:22px;font-weight:700;letter-spacing:-0.3px;">
                        AAU Lost &amp; Found
                      </h1>
                      <p style="margin:4px 0 0;color:#94A3B8;font-size:13px;">
                        Addis Ababa University · 4 Kilo Campus
                      </p>
                    </td>
                  </tr>
                  <!-- Body -->
                  <tr>
                    <td style="padding:40px 40px 32px;">
                      <h2 style="margin:0 0 12px;color:#182230;font-size:20px;font-weight:600;">
                        Verify your email address
                      </h2>
                      <p style="margin:0 0 24px;color:#667085;font-size:15px;line-height:1.6;">
                        Hi ${fullName.split(' ')[0]}, thanks for joining AAU Lost &amp; Found.
                        Click the button below to verify your email and activate your account.
                      </p>
                      <table cellpadding="0" cellspacing="0">
                        <tr>
                          <td style="border-radius:10px;background:#356AE6;">
                            <a href="${verificationUrl}"
                               style="display:inline-block;padding:14px 32px;color:#FFFFFF;font-size:15px;font-weight:600;text-decoration:none;border-radius:10px;">
                              Verify Email Address
                            </a>
                          </td>
                        </tr>
                      </table>
                      <p style="margin:24px 0 0;color:#667085;font-size:13px;line-height:1.6;">
                        This link expires in <strong>24 hours</strong>. If you did not create an account, you can safely ignore this email.
                      </p>
                      <hr style="margin:28px 0;border:none;border-top:1px solid #E6EAF0;">
                      <p style="margin:0;color:#9BA5B4;font-size:12px;word-break:break-all;">
                        Or paste this URL: <a href="${verificationUrl}" style="color:#356AE6;">${verificationUrl}</a>
                      </p>
                    </td>
                  </tr>
                  <!-- Footer -->
                  <tr>
                    <td style="background:#F7F8FA;padding:20px 40px;text-align:center;border-top:1px solid #E6EAF0;">
                      <p style="margin:0;color:#9BA5B4;font-size:12px;">
                        © 2026 AAU Campus Lost &amp; Found · Addis Ababa University
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `,
  });
};


// ==========================================
// PASSWORD RESET
// ==========================================

export const sendPasswordResetEmail = async ({
  to,
  fullName,
  resetUrl,
}) => {
  await sendEmailViaGoogleScript({
    to,
    subject: 'Reset your AAU Lost & Found password',
    html: `
      <!DOCTYPE html>
      <html>
        <body style="margin:0;padding:0;background:#F7F8FA;font-family:Inter,Manrope,'Plus Jakarta Sans',sans-serif;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background:#F7F8FA;padding:40px 20px;">
            <tr>
              <td align="center">
                <table width="560" cellpadding="0" cellspacing="0" style="background:#FFFFFF;border-radius:16px;border:1px solid #E6EAF0;">
                  <tr>
                    <td style="background:#172B4D;padding:32px 40px;text-align:center;">
                      <h1 style="margin:0;color:#FFFFFF;font-size:22px;font-weight:700;">AAU Lost &amp; Found</h1>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:40px 40px 32px;">
                      <h2 style="margin:0 0 12px;color:#182230;font-size:20px;font-weight:600;">Reset your password</h2>
                      <p style="margin:0 0 24px;color:#667085;font-size:15px;line-height:1.6;">
                        Hi ${fullName.split(' ')[0]}, we received a request to reset your password. Click below to choose a new one.
                      </p>
                      <table cellpadding="0" cellspacing="0">
                        <tr>
                          <td style="border-radius:10px;background:#356AE6;">
                            <a href="${resetUrl}" style="display:inline-block;padding:14px 32px;color:#FFFFFF;font-size:15px;font-weight:600;text-decoration:none;border-radius:10px;">
                              Reset Password
                            </a>
                          </td>
                        </tr>
                      </table>
                      <p style="margin:24px 0 0;color:#667085;font-size:13px;line-height:1.6;">
                        This link expires in <strong>1 hour</strong>. If you did not request a password reset, please ignore this email.
                      </p>
                    </td>
                  </tr>
                  <tr>
                    <td style="background:#F7F8FA;padding:20px 40px;text-align:center;border-top:1px solid #E6EAF0;">
                      <p style="margin:0;color:#9BA5B4;font-size:12px;">© 2026 AAU Campus Lost &amp; Found</p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `,
  });
};
