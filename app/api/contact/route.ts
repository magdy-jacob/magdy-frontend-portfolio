import { NextResponse } from "next/server";
import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY || "re_jkbzrsUu_K3WdJz9sYWEvHSYt5uMz4sD8";
const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL || "magdyjacob0@gmail.com";

const resend = new Resend(resendApiKey);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, projectType, message } = body;

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required fields." },
        { status: 400 }
      );
    }

    const formattedDate = new Date().toLocaleString("en-US", {
      timeZone: "Africa/Cairo",
      dateStyle: "full",
      timeStyle: "short",
    });

    // Custom HTML email template matching the portfolio design (Obsidian & Orange theme)
    const emailHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Inquiry from ${name}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #0c0d0b; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #faf7f2;">
  <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #0c0d0b; padding: 40px 15px;">
    <tr>
      <td align="center">
        <!-- Main Email Container Card -->
        <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #161714; border: 1px solid #282a24; border-radius: 24px; overflow: hidden; box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);">
          
          <!-- Top Accent Bar -->
          <tr>
            <td style="background-color: #ff5b13; height: 6px; font-size: 0; line-height: 0;">&nbsp;</td>
          </tr>

          <!-- Header with Brand Monogram -->
          <tr>
            <td style="padding: 36px 36px 20px 36px;">
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <!-- Monogram & Badge -->
                    <table role="presentation" border="0" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="width: 38px; height: 38px; background-color: #21231e; border: 1px solid #363930; border-radius: 50%; text-align: center; font-weight: bold; font-size: 14px; color: #faf7f2;">
                          MJ<span style="color: #ff5b13; font-size: 11px;">✳</span>
                        </td>
                        <td style="padding-left: 12px;">
                          <div style="font-size: 12px; font-weight: 800; letter-spacing: 1px; color: #faf7f2; text-transform: uppercase;">MAGDY JACOB</div>
                          <div style="font-size: 10px; color: #ff5b13; font-weight: 600; letter-spacing: 0.5px;">PORTFOLIO NOTIFICATION</div>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td align="right">
                    <span style="display: inline-block; padding: 5px 12px; background-color: rgba(255, 91, 19, 0.15); border: 1px solid rgba(255, 91, 19, 0.3); border-radius: 20px; font-size: 10px; font-weight: 700; color: #ff5b13; text-transform: uppercase; letter-spacing: 0.5px;">
                      ✦ NEW INQUIRY
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Headline -->
          <tr>
            <td style="padding: 10px 36px 24px 36px;">
              <h1 style="margin: 0; font-size: 26px; font-weight: 800; color: #faf7f2; line-height: 1.2; letter-spacing: -0.5px;">
                You received a message from <span style="color: #ff5b13;">${name}</span>
              </h1>
              <p style="margin: 8px 0 0 0; font-size: 13px; color: #8a857b;">
                Received on ${formattedDate} (Cairo Time)
              </p>
            </td>
          </tr>

          <!-- Client Details Box -->
          <tr>
            <td style="padding: 0 36px 24px 36px;">
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #1e201b; border: 1px solid #2d3027; border-radius: 16px; padding: 20px;">
                <tr>
                  <td style="padding-bottom: 12px; width: 35%; font-size: 11px; font-weight: 700; color: #8a857b; text-transform: uppercase; letter-spacing: 0.5px;">Sender Name</td>
                  <td style="padding-bottom: 12px; font-size: 14px; font-weight: 700; color: #faf7f2;">${name}</td>
                </tr>
                <tr>
                  <td style="padding-bottom: 12px; font-size: 11px; font-weight: 700; color: #8a857b; text-transform: uppercase; letter-spacing: 0.5px;">Email Address</td>
                  <td style="padding-bottom: 12px; font-size: 14px; font-weight: 600; color: #ff5b13;">
                    <a href="mailto:${email}" style="color: #ff5b13; text-decoration: none;">${email}</a>
                  </td>
                </tr>
                <tr>
                  <td style="font-size: 11px; font-weight: 700; color: #8a857b; text-transform: uppercase; letter-spacing: 0.5px;">Project Type</td>
                  <td>
                    <span style="display: inline-block; background-color: #ff5b13; color: #111210; font-size: 11px; font-weight: 800; padding: 3px 10px; border-radius: 8px;">
                      ${projectType || "General Inquiry"}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Message Body Box -->
          <tr>
            <td style="padding: 0 36px 32px 36px;">
              <div style="font-size: 11px; font-weight: 700; color: #8a857b; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">
                Project Details / Message:
              </div>
              <div style="background-color: #1a1c17; border-left: 4px solid #ff5b13; border-top: 1px solid #2d3027; border-right: 1px solid #2d3027; border-bottom: 1px solid #2d3027; border-radius: 0 16px 16px 0; padding: 20px; font-size: 14px; line-height: 1.65; color: #e5dfd5; white-space: pre-wrap;">
${message}
              </div>
            </td>
          </tr>

          <!-- Quick Reply Button -->
          <tr>
            <td style="padding: 0 36px 36px 36px;">
              <table role="presentation" border="0" cellspacing="0" cellpadding="0" width="100%">
                <tr>
                  <td align="center">
                    <a href="mailto:${email}?subject=Re:%20${encodeURIComponent(projectType || "Project Discussion")}%20-%20Magdy%20Jacob" style="display: block; width: 100%; box-sizing: border-box; text-align: center; background-color: #ff5b13; color: #111210; padding: 14px 28px; border-radius: 30px; font-size: 13px; font-weight: 800; text-decoration: none; letter-spacing: 0.5px; box-shadow: 0 8px 20px rgba(255, 91, 19, 0.3);">
                      Reply to ${name} (${email}) →
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer Note -->
          <tr>
            <td style="background-color: #111210; border-top: 1px solid #242620; padding: 24px 36px; text-align: center;">
              <p style="margin: 0; font-size: 11px; color: #6e695f; line-height: 1.6;">
                This message was dispatched directly from your <strong style="color: #faf7f2;">Magdy Jacob Frontend Portfolio</strong> website.<br>
                Alexandria, Egypt · React 19 & Next.js App Router
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `;

    // Send email via Resend
    // Use onboarding@resend.dev as from address (works by default in Resend without domain verification)
    const { data, error } = await resend.emails.send({
      from: "Portfolio Inquiries <onboarding@resend.dev>",
      to: [receiverEmail],
      replyTo: email,
      subject: `New Portfolio Inquiry: ${name} [${projectType || "Project"}]`,
      html: emailHtml,
    });

    if (error) {
      console.error("Resend API Error:", error);
      return NextResponse.json(
        { error: error.message || "Failed to send email via Resend." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      id: data?.id,
      message: "Email sent successfully!",
    });
  } catch (err: unknown) {
    console.error("Server contact route error:", err);
    const errorMessage =
      err instanceof Error ? err.message : "Internal server error occurred.";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
