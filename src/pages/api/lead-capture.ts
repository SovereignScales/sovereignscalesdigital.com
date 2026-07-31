import type { APIRoute } from "astro";

export const prerender = false;

const GHL_LOCATION_ID = "p7yk71HnibGra7CKNifZ";
const GHL_BASE_URL = "https://services.leadconnectorhq.com";
const MARKETING_PIPELINE_ID = "4K2aTrxe2i0QqNZrqe6V";
const NEW_LEAD_STAGE_ID = "d8592d5a-5fa8-48ad-bfc5-693802b3c6ff";

const TEAM_ALERT_RECIPIENTS = [
  { name: "Andrew Taxis", phone: "+18564499300" },
  { name: "Xander Soboleski", phone: "+16109086475" },
  { name: "Kai Lepore", phone: "+12159062970" },
];

export const POST: APIRoute = async ({ request }) => {
  const token = process.env.GHL_API_TOKEN;

  if (!token) {
    console.error("lead-capture: GHL_API_TOKEN is not set in this environment");
    return json({ ok: false, error: "Form is temporarily unavailable, please call us instead." }, 500);
  }

  let body: Record<string, string>;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid submission." }, 400);
  }

  const { name, phone, email, business, message } = body;

  if (!name || !phone || !email || !business) {
    return json({ ok: false, error: "Name, phone, email, and business name are required." }, 400);
  }

  const ghlHeaders = {
    Authorization: `Bearer ${token}`,
    Version: "2021-07-28",
    "Content-Type": "application/json",
  };

  const upsertRes = await fetch(`${GHL_BASE_URL}/contacts/upsert`, {
    method: "POST",
    headers: ghlHeaders,
    body: JSON.stringify({
      locationId: GHL_LOCATION_ID,
      name,
      phone,
      email,
      companyName: business,
      tags: ["Website Lead"],
      source: "Sovereign Scales Website",
    }),
  });

  if (!upsertRes.ok) {
    const errText = await upsertRes.text();
    console.error("lead-capture: GHL contact upsert failed", upsertRes.status, errText);
    return json({ ok: false, error: "We couldn't submit that, please call or text us instead." }, 502);
  }

  const upsertData = await upsertRes.json();
  const contactId = upsertData?.contact?.id;

  if (contactId && message) {
    try {
      await fetch(`${GHL_BASE_URL}/contacts/${contactId}/notes`, {
        method: "POST",
        headers: ghlHeaders,
        body: JSON.stringify({ body: message }),
      });
    } catch (err) {
      console.error("lead-capture: failed to attach note", err);
    }
  }

  if (contactId) {
    try {
      await fetch(`${GHL_BASE_URL}/opportunities/`, {
        method: "POST",
        headers: ghlHeaders,
        body: JSON.stringify({
          pipelineId: MARKETING_PIPELINE_ID,
          locationId: GHL_LOCATION_ID,
          name: `${business} — Website Lead`,
          pipelineStageId: NEW_LEAD_STAGE_ID,
          status: "open",
          contactId,
        }),
      });
    } catch (err) {
      console.error("lead-capture: failed to create opportunity", err);
    }

    try {
      const firstName = name.trim().split(/\s+/)[0];
      await fetch(`${GHL_BASE_URL}/conversations/messages`, {
        method: "POST",
        headers: ghlHeaders,
        body: JSON.stringify({
          type: "SMS",
          contactId,
          message: `Hey ${firstName}, this is the team at Roof Star Leads. We got your request for ${business} and we're almost finished with your free preview. You'll see it, and hear from a real person, within one business day, usually a lot sooner. Talk soon!`,
        }),
      });
    } catch (err) {
      console.error("lead-capture: failed to send instant SMS", err);
    }

    for (const member of TEAM_ALERT_RECIPIENTS) {
      try {
        const teamUpsertRes = await fetch(`${GHL_BASE_URL}/contacts/upsert`, {
          method: "POST",
          headers: ghlHeaders,
          body: JSON.stringify({
            locationId: GHL_LOCATION_ID,
            name: member.name,
            phone: member.phone,
            tags: ["Internal Team Alert"],
          }),
        });
        const teamUpsertData = await teamUpsertRes.json();
        const teamContactId = teamUpsertData?.contact?.id;

        if (teamContactId) {
          await fetch(`${GHL_BASE_URL}/conversations/messages`, {
            method: "POST",
            headers: ghlHeaders,
            body: JSON.stringify({
              type: "SMS",
              contactId: teamContactId,
              message: `New website lead: ${name}, ${business}. ${phone} / ${email}. Sitting in Marketing Pipeline > New Lead, follow up today.`,
            }),
          });
        }
      } catch (err) {
        console.error(`lead-capture: failed to alert ${member.name}`, err);
      }
    }
  }

  return json({ ok: true });
};

function json(data: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
