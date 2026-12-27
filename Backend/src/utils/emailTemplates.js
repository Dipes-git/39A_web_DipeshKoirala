export function resetPasswordEmail(link, minutes) {
  const text = [
    "Hello,",
    "",
    "We received a request to reset your CampusHub password.",
    `Open this link within ${minutes} minutes to choose a new password:`,
    "",
    link,
    "",
    "If you did not ask for this, you can ignore this email. Your password stays the same.",
  ].join("\n");
  const html = `
<div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto;">
<h2 style="color: #0f766e;">Reset your password</h2>
<p>We received a request to reset your CampusHub password.</p>
<p>
<a href="${link}"
style="display: inline-block; background: #0d9488; color: #ffffff;
padding: 12px 20px; border-radius: 8px; text-decoration: none;">
Choose a new password
</a>
</p>
<p>This link works for ${minutes} minutes and can be used once.</p>
<p style="color: #64748b; font-size: 14px;">
If you did not ask for this, you can ignore this email.
</p>
</div>
`;
  return { text, html };
}
