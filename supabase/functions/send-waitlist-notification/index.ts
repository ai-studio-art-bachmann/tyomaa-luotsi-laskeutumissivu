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

    // Send confirmation to user
    const userEmailResponse = await sendEmail({
      from: "Työmaa-Luotsi <onboarding@resend.dev>",
      to: [email],
      subject: "Kiitos ilmoittautumisesta - Työmaa-Luotsi",
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 32px;">
            <div style="width: 64px; height: 64px; background: rgba(34, 197, 94, 0.1); border-radius: 50%; display: inline-flex; align-items: center; justify-content: center;">
              <span style="font-size: 32px;">📅</span>
            </div>
          </div>
          
          <h1 style="color: #22c55e; text-align: center; margin-bottom: 16px;">Kiitos ilmoittautumisesta!</h1>
          
          <p style="color: #333; text-align: center; font-size: 16px; line-height: 1.6; margin-bottom: 24px;">
            Olet nyt listalla saamaan ilmoituksen, kun Työmaa-Luotsi -esittelyt aukeavat.
          </p>
          
          <div style="background: #f4f4f4; padding: 20px; border-radius: 8px; text-align: center; margin-bottom: 24px;">
            <p style="margin: 0; color: #666;">
              <strong>Odotettu aika:</strong> Maaliskuu 2025
            </p>
          </div>
          
          <p style="color: #666; font-size: 14px; text-align: center;">
            Emme jaa tietojasi kolmansille osapuolille. Lähetämme vain yhden ilmoituksen kun ajanvaraus aukeaa.
          </p>
          
          <hr style="border: none; border-top: 1px solid #eee; margin: 24px 0;" />
          
          <p style="color: #999; font-size: 12px; text-align: center;">
            Työmaa-Luotsi - Mestarin digitaalinen oikea käsi<br />
            <a href="https://tyomaa-luotsi.fi" style="color: #22c55e;">tyomaa-luotsi.fi</a>
          </p>
        </div>
      `,
    });

    console.log("User confirmation sent:", userEmailResponse);

    return new Response(
      JSON.stringify({ success: true, adminEmail: adminEmailResponse, userEmail: userEmailResponse }),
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
