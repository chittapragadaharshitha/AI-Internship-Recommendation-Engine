import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";

const app = new Hono();

// Middleware
app.use("*", cors());
app.use("*", logger(console.log));

// Send email endpoint
app.post("/send-recommendations", async (c) => {
  try {
    const body = await c.req.json();
    const { email, name, recommendations } = body;

    if (!email || !name || !recommendations || recommendations.length === 0) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    // For now, simulate email sending since RESEND_API_KEY may not be set
    // This allows the app to work without immediate Resend setup
    console.log("Email request received for:", email);
    console.log("Recommendations count:", recommendations.length);

    // Check if Resend API key is available
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    
    if (!resendApiKey) {
      console.log("RESEND_API_KEY not set - simulating email send");
      // Simulate successful response for development/testing
      return c.json({ 
        success: true, 
        message: "Email functionality is ready! To actually send emails, please add your RESEND_API_KEY to Supabase Secrets. See EMAIL_SETUP.md for instructions.",
        simulated: true,
        email: email,
        count: recommendations.length
      });
    }

    // Create email HTML content
    const emailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #2563eb; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background-color: #f9fafb; }
          .internship { background-color: white; margin: 15px 0; padding: 15px; border-left: 4px solid #2563eb; }
          .internship h3 { margin: 0 0 10px 0; color: #1f2937; }
          .detail { margin: 5px 0; font-size: 14px; }
          .label { font-weight: bold; color: #4b5563; }
          .footer { text-align: center; padding: 20px; font-size: 12px; color: #6b7280; }
          .pm-id { background-color: #dbeafe; color: #1e40af; padding: 4px 8px; border-radius: 4px; font-family: monospace; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>PM Internship Scheme</h1>
            <p>Your Personalized Recommendations</p>
          </div>
          
          <div class="content">
            <p>Dear ${name},</p>
            <p>Thank you for using the PM Internship Scheme AI-Powered Recommendation Engine. Based on your profile, we have identified the following top internship opportunities for you:</p>
            
            ${recommendations.map((intern: any, index: number) => `
              <div class="internship">
                <h3>Match #${index + 1}: ${intern.title}</h3>
                <p class="detail"><span class="label">PM Scheme ID:</span> <span class="pm-id">${intern.pmSchemeId}</span></p>
                <p class="detail"><span class="label">Company:</span> ${intern.company}</p>
                <p class="detail"><span class="label">Sector:</span> ${intern.sector}</p>
                <p class="detail"><span class="label">Location:</span> ${intern.location}, ${intern.state}</p>
                <p class="detail"><span class="label">Duration:</span> ${intern.duration}</p>
                <p class="detail"><span class="label">Stipend:</span> ${intern.stipend}</p>
                <p class="detail"><span class="label">Description:</span> ${intern.description}</p>
                <p class="detail"><span class="label">Skills Required:</span> ${intern.skills.join(", ")}</p>
                <p class="detail"><span class="label">Eligibility:</span> ${intern.eligibility}</p>
              </div>
            `).join("")}
          </div>
          
          <div class="footer">
            <p><strong>Next Steps:</strong></p>
            <p>1. Review each recommendation carefully<br>
            2. Use the PM Scheme ID when applying<br>
            3. Visit the PM Internship portal to submit your applications</p>
            <p style="margin-top: 20px;">© 2026 Prime Minister's Internship Scheme</p>
          </div>
        </div>
      </body>
      </html>
    `;

    const emailText = `
Dear ${name},

Thank you for using the PM Internship Scheme AI-Powered Recommendation Engine.

Your Top Internship Recommendations:

${recommendations.map((intern: any, index: number) => `
Match #${index + 1}: ${intern.title}
PM Scheme ID: ${intern.pmSchemeId}
Company: ${intern.company}
Sector: ${intern.sector}
Location: ${intern.location}, ${intern.state}
Duration: ${intern.duration}
Stipend: ${intern.stipend}
Description: ${intern.description}
Skills: ${intern.skills.join(", ")}
Eligibility: ${intern.eligibility}
---
`).join("\n")}

Next Steps:
1. Review each recommendation carefully
2. Use the PM Scheme ID when applying
3. Visit the PM Internship portal to submit your applications

© 2026 Prime Minister's Internship Scheme
    `;

    // Send email via Resend
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "PM Internship Scheme <onboarding@resend.dev>",
        to: [email],
        subject: `Your ${recommendations.length} Personalized Internship Recommendations`,
        html: emailHtml,
        text: emailText,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.log("Resend API Error:", data);
      return c.json(
        { error: "Failed to send email", details: data },
        response.status
      );
    }

    console.log("Email sent successfully:", data);
    return c.json({ success: true, message: "Email sent successfully", data });
  } catch (error) {
    console.log("Error sending email:", error);
    return c.json(
      { error: "Failed to send email", details: error.message },
      500
    );
  }
});

// Health check
app.get("/health", (c) => {
  return c.json({ status: "ok", service: "PM Internship Email Service" });
});

Deno.serve(app.fetch);