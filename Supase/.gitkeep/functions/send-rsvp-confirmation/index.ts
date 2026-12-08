import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' };
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  try {
    const { rsvpId } = await req.json();
    const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const { data, error } = await supabase.from('rsvps').select('full_name,email,attendance,guest_count').eq('id', rsvpId).single();
    if (error || !data) throw new Error('RSVP not found');
    const apiKey = Deno.env.get('RESEND_API_KEY');
    const from = Deno.env.get('EMAIL_FROM');
    if (!apiKey || !from) throw new Error('Email service is not configured');
    const accepted = data.attendance === 'yes';
    const html = `<div style="font-family:Georgia,serif;color:#29251f;max-width:600px;margin:auto;padding:35px"><p style="letter-spacing:3px;color:#a78b5d">KONDWANI &amp; FORTUNE</p><h1 style="font-weight:normal">Thank you, ${escapeHtml(data.full_name)}.</h1><p>Your RSVP has been received for our wedding on <strong>26 December 2026</strong>.</p><p>${accepted ? `We are delighted that you will celebrate with us. Guests recorded: ${data.guest_count}.` : 'Thank you for letting us know. You will be missed.'}</p><p>Officiation: Christ Embassy Church, Area 49, at 08:00 AM.<br>Reception: Kumbali Country Lodge, Area 44, Lilongwe.</p><p>With love,<br><em>Kondwani &amp; Fortune</em></p></div>`;
    const response = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ from, to: [data.email], subject: 'Your wedding RSVP — Kondwani & Fortune', html }) });
    if (!response.ok) throw new Error('Email provider rejected the request');
    return new Response(JSON.stringify({ ok: true }), { headers: { ...cors, 'Content-Type': 'application/json' } });
  } catch (err) { return new Response(JSON.stringify({ error: String(err) }), { status: 500, headers: { ...cors, 'Content-Type': 'application/json' } }); }
});
function escapeHtml(s: string) { return s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!)); }
