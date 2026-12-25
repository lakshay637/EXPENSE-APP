export const otpTemplate = (otp) => {
  const year = new Date().getFullYear();
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Verification Code - Expense Tracker</title>
</head>
<body style="margin:0; padding:0; background-color:#f4f6f8; font-family:Helvetica, Arial, sans-serif;">
  <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" role="presentation" style="padding:32px 16px;">
    <tr>
      <td align="center">
        <table width="460" cellpadding="0" cellspacing="0" role="presentation" style="max-width:460px; width:100%; background:#ffffff; border-radius:10px; border:1px solid #e2e8f0; overflow:hidden;">
          <tr>
            <td align="center" style="background:#FF735C; color:#ffffff; padding:20px 24px;">
              <h2 style="margin:0; font-size:20px; font-weight:700;">Expense Tracker</h2>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 24px; text-align:center; color:#1e293b;">
              <h3 style="margin:0 0 12px; font-size:18px; font-weight:700;">Verify your email address</h3>
              <p style="margin:0 0 20px; font-size:15px; line-height:1.5; color:#475569;">
                Enter the verification code below to finish creating your Expense Tracker account. This code expires in <strong>5 minutes</strong>.
              </p>
              <div style="display:inline-block; padding:12px 24px; background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px; font-size:30px; letter-spacing:8px; margin:8px 0 20px; color:#0f172a; font-weight:700; font-family:monospace;">
                ${otp}
              </div>
              <p style="margin:0; font-size:13px; line-height:1.5; color:#64748b;">
                If you did not request this code, you can safely ignore this email. Please do not share this code with anyone.
              </p>
            </td>
          </tr>
          <tr>
            <td align="center" style="background:#f8fafc; padding:14px 20px; font-size:12px; color:#94a3b8; border-top:1px solid #e2e8f0;">
              &copy; ${year} Expense Tracker. Automated verification message.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
};
