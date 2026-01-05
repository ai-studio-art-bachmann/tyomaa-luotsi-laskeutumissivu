import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface WaitlistRequest {
  email: string;
  company?: string;
}

interface EmailPayload {
  from: string;
  to: string[];
  subject: string;
  html: string;
}

async function sendEmail(payload: EmailPayload) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${RESEND_API_KEY}`,
    },
    body: JSON.stringify(payload),
  });
  
  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to send email: ${error}`);
  }
  
  return response.json();
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { email, company }: WaitlistRequest = await req.json();
    
    console.log("Received waitlist signup:", { email, company });

    // Send notification to admin
    const adminEmailResponse = await sendEmail({
      from: "Työmaa-Luotsi <onboarding@resend.dev>",
      to: ["bachmann.art@gmail.com"],
      subject: "Uusi kiinnostunut: Työmaa-Luotsi esittely",
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #22c55e; margin-bottom: 24px;">🎉 Uusi kiinnostunut!</h1>
          
          <div style="background: #f4f4f4; padding: 20px; border-radius: 8px; margin-bottom: 24px;">
            <p style="margin: 0 0 12px 0;"><strong>Sähköposti:</strong> ${email}</p>
            ${company ? `<p style="margin: 0;"><strong>Yritys:</strong> ${company}</p>` : ''}
          </div>
          
          <p style="color: #666; font-size: 14px;">
            Tämä henkilö haluaa varata esittelyn Työmaa-Luotsiin.
          </p>
          
          <hr style="border: none; border-top: 1px solid #eee; margin: 24px 0;" />
          
          <p style="color: #999; font-size: 12px;">
            Tämä viesti lähetettiin automaattisesti Työmaa-Luotsi -sivustolta.
          </p>
        </div>
      `,
    });

    console.log("Admin notification sent:", adminEmailResponse);

    // Note: User confirmation email is disabled until domain is verified on Resend.com
    // Once verified, uncomment the sendEmail call below and update the "from" address
    // to use your verified domain (e.g., "Työmaa-Luotsi <noreply@tyomaa-luotsi.fi>")
    
    console.log("Waitlist signup successful for:", email);

    return new Response(
      JSON.stringify({ success: true, adminEmail: adminEmailResponse }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error in send-waitlist-notification function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
