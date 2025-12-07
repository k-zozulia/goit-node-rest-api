import nodemailer from "nodemailer";

const { EMAIL_FROM, EMAIL_PASSWORD } = process.env;

const transporter = nodemailer.createTransport({
  host: "smtp.ukr.net",
  port: 465,
  secure: true,
  auth: {
    user: EMAIL_FROM,
    pass: EMAIL_PASSWORD,
  },
});

/**
 * Sending email
 * @param {string} to - Email 
 * @param {string} subject - Letter theme
 * @param {string} html - HTML
 */
export async function sendEmail({ to, subject, html }) {
  try {
    const info = await transporter.sendMail({
      from: EMAIL_FROM,
      to,
      subject,
      html,
    });

    console.log("Email sent: %s", info.messageId);
    return true;
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
}

/**
 * Sending email with verification
 * @param {string} email - Email 
 * @param {string} verificationToken - Token
 */
export async function sendVerificationEmail(email, verificationToken) {
  const { BASE_URL } = process.env;
  const verificationLink = `${BASE_URL}/api/auth/verify/${verificationToken}`;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #333;">Verify Your Email</h2>
      <p>Thank you for registering! Please verify your email address by clicking the button below:</p>
      <div style="margin: 30px 0;">
        <a href="${verificationLink}" 
           style="background-color: #4CAF50; color: white; padding: 15px 30px; 
                  text-decoration: none; border-radius: 5px; display: inline-block;">
          Verify Email
        </a>
      </div>
      <p style="color: #666; font-size: 14px;">
        Or copy and paste this link in your browser:<br>
        <a href="${verificationLink}" style="color: #4CAF50;">${verificationLink}</a>
      </p>
      <p style="color: #999; font-size: 12px; margin-top: 30px;">
        If you didn't create an account, please ignore this email.
      </p>
    </div>
  `;

  await sendEmail({
    to: email,
    subject: "Email Verification",
    html,
  });
}