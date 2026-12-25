import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { CONSENT_COMERCIAL, consentLang } from "@/lib/consent-texts";
import { checkSpam } from "@/lib/antispam";

const FORM_MAP: Record<string, { oferta: string; canal: string }> = {
  "seo":                   { oferta: "seo-mensual",       canal: "web-servicio-seo" },
  "sem":                   { oferta: "google-ads",        canal: "web-servicio-sem" },
  "tienda-online-landing": { oferta: "tienda-online-490", canal: "web-landing-tienda" },
  "social-media":          { oferta: "social-media",      canal: "web-servicio-smm" },
  "email-marketing":       { oferta: "email-marketing",   canal: "web-servicio-email" },
  "diseno-web":            { oferta: "diseno-web",        canal: "web-servicio-web" },
  "auditoria":             { oferta: "auditoria-seo-geo-gratuita", canal: "web-auditoria-gratuita" },
  // Landing de visibilidad en IA (22/12/2026): misma oferta que la auditoría gratuita, canal propio para medir la landing.
  "auditoria-ia":          { oferta: "auditoria-seo-geo-gratuita", canal: "web-landing-auditoria-ia" },
  "google-business":       { oferta: "gbp",               canal: "web-servicio-gbp" },
  "oferta-seo-geo-gbp":    { oferta: "seo-geo-gbp-349",   canal: "web-oferta-seo-geo-gbp" },
  "oferta-web-corporativa": { oferta: "web-corporativa-249", canal: "web-oferta-web" },
  "consultor-seo":         { oferta: "consultoria-seo",   canal: "web-servicio-consultor-seo" },
  "precios-seo":           { oferta: "seo-presupuesto",   canal: "web-precios-seo" },
  "seo-toledo":            { oferta: "seo-mensual",       canal: "web-toledo-seo" },
  "diseno-web-toledo":     { oferta: "diseno-web",        canal: "web-toledo-diseno" },
  "marketing-toledo":      { oferta: "general",           canal: "web-toledo-marketing" },
  "landing-pintores":     { oferta: "diseno-web",        canal: "web-landing-pintores" },
  "contacto":              { oferta: "general",           canal: "web-contacto" },
};
function getMktOSMeta(formType: string) {
  return FORM_MAP[formType] ?? { oferta: formType || "general", canal: "web-contacto" };
}

const MKTOS_URL    = "https://mktos360.app/api/webhooks/web-lead";
const MKTOS_SECRET = process.env.MKTOS_WEBHOOK_SECRET!;

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 60 * 60 * 1000 });
    return true;
  }
  if (entry.count >= 5) return false;
  entry.count++;
  return true;
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") || "unknown";

  if (!checkRateLimit(ip))
    return NextResponse.json({ error: "Demasiadas solicitudes." }, { status: 429 });

  const body = await req.json();
  const { gdpr, marketing,
          form_type, page_origin,
          utm_source, utm_medium, utm_campaign, utm_content, utm_term,
          _hp } = body;
  // Escapa los datos del visitante antes de meterlos en el HTML del email (evita inyección de marcado).
  const esc = (v: unknown) =>
    typeof v === "string"
      ? v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;")
      : "";
  const name: string = typeof body.name === "string" ? body.name : "";
  const email: string = typeof body.email === "string" ? body.email.trim() : "";
  const phone: string = typeof body.phone === "string" ? body.phone : "";
  const website: string = typeof body.website === "string" ? body.website : "";
  const gbp: string = typeof body.gbp === "string" ? body.gbp : "";
  // Consentimiento opcional para comunicaciones comerciales (casilla separada, desmarcada por defecto).
  const consentComercial = marketing === "si" || marketing === true;
  // En la auditoría gratuita el mensaje es opcional (11/10/2026).
  const message: string = typeof body.message === "string" ? body.message : "";
  const messageOptional = form_type === "auditoria" || form_type === "auditoria-ia";

  // «Te llamamos» (landing GEO): solo teléfono. Por ahora avisa por email a info@; no crea oportunidad en MktOS
  // porque su webhook exige nombre y email (pendiente de OK de José para aceptar solo teléfono).
  if (typeof form_type === "string" && form_type.endsWith("-llamada")) {
    const digitos = (phone.match(/\d/g) ?? []).length;
    if (!gdpr || digitos < 9 || !/^\+?[\d\s().-]{9,20}$/.test(phone.trim()))
      return NextResponse.json({ error: "Teléfono o consentimiento no válidos" }, { status: 400 });
    const idLlamada = randomUUID();
    const spamLlamada = checkSpam({ honeypot: _hp, startedAt: body._ts, texts: [phone], domains: [] });
    if (spamLlamada.level === "bot") return NextResponse.json({ ok: true, id: idLlamada });
    const sospechosoLlamada = spamLlamada.level === "sospechoso";
    const apiKeyLlamada = process.env.RESEND_API_KEY;
    if (apiKeyLlamada) {
      const { Resend } = await import("resend");
      await new Resend(apiKeyLlamada).emails.send({
        from: "web@mktweb360.com", to: "info@mktweb360.com",
        subject: `${sospechosoLlamada ? "[Posible spam] " : ""}LLAMAR · Te llamamos (${esc(form_type)}) · ${phone.replace(/[^\d+ ()-]/g, "")}`,
        html: `<div style="font-family:-apple-system,sans-serif;max-width:560px;margin:0 auto;padding:24px">
          <h2 style="color:#0f1c2e;margin:0 0 12px">Piden que les llames</h2>
          <p style="font-size:22px;margin:0 0 12px"><strong>${esc(phone)}</strong></p>
          <p style="font-size:14px;color:#374151">Formulario: ${esc(form_type)} · Página: ${esc(page_origin) || "\u2014"} · Fuente: ${esc(utm_source) || "orgánico"} · Campaña: ${esc(utm_campaign) || "\u2014"}</p>
          <p style="font-size:14px;color:#374151">Comunicaciones comerciales: ${consentComercial ? "sí, consiente" : "no"} · Consentimiento de privacidad: sí (${new Date().toLocaleString("es-ES", { timeZone: "Europe/Madrid" })})</p>
          ${sospechosoLlamada ? `<p style="color:#b91c1c;font-size:13px">Marcado como posible spam (${esc(spamLlamada.reasons.join("; "))}).</p>` : ""}
          <p style="color:#9ca3af;font-size:11px">ID: ${idLlamada} · No está en MktOS: dalo de alta a mano si procede.</p>
        </div>`,
      }).catch((e: unknown) => console.error("[contact] Resend llamada:", e));
    } else console.warn("[contact] Llamada sin RESEND_API_KEY: no se ha avisado");
    return NextResponse.json({ ok: true, id: idLlamada });
  }

  if (!name || !email || (!message && !messageOptional) || !gdpr)
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });

  // Antispam (lib/antispam.ts): campo trampa → descarte; envío sospechoso → solo email marcado, sin oportunidad en MktOS.
  const spam = checkSpam({ honeypot: _hp, startedAt: body._ts, texts: [name, message], domains: [website, email.split("@")[1] ?? ""] });
  if (spam.level === "bot") {
    console.warn("[contact] Honeypot triggered:", { ip, email });
    return NextResponse.json({ ok: true, id: randomUUID() });
  }
  const suspicious = spam.level === "sospechoso";
  if (suspicious) console.warn("[contact] Posible spam:", { ip, email, reasons: spam.reasons });

  const id = randomUUID();
  const { oferta, canal } = getMktOSMeta(form_type);

  const apiKey = process.env.RESEND_API_KEY;
  if (apiKey) {
    const hasTracking = utm_source || utm_medium || utm_campaign || page_origin;
    const trackingHtml = hasTracking ? `
      <hr style="margin:24px 0;border:none;border-top:1px solid #e5e7eb"/>
      <table style="font-size:13px;border-collapse:collapse">
        <tr><td style="padding:3px 12px 3px 0;color:#6b7280">Formulario</td><td>${esc(form_type) || "\u2014"}</td></tr>
        <tr><td style="padding:3px 12px 3px 0;color:#6b7280">P\u00e1gina</td><td>${esc(page_origin) || "\u2014"}</td></tr>
        <tr><td style="padding:3px 12px 3px 0;color:#6b7280">Fuente</td><td>${esc(utm_source) || "org\u00e1nico"}</td></tr>
        <tr><td style="padding:3px 12px 3px 0;color:#6b7280">Medio</td><td>${esc(utm_medium) || "\u2014"}</td></tr>
        <tr><td style="padding:3px 12px 3px 0;color:#6b7280">Campa\u00f1a</td><td>${esc(utm_campaign) || "\u2014"}</td></tr>
        ${utm_content ? `<tr><td style="padding:3px 12px 3px 0;color:#6b7280">Contenido</td><td>${esc(utm_content)}</td></tr>` : ""}
        ${utm_term ? `<tr><td style="padding:3px 12px 3px 0;color:#6b7280">T\u00e9rmino</td><td>${esc(utm_term)}</td></tr>` : ""}
      </table>` : "";

    const { Resend } = await import("resend");
    await new Resend(apiKey).emails.send({
      from: "web@mktweb360.com", to: "info@mktweb360.com", replyTo: email,
      subject: `${suspicious ? "[Posible spam] " : ""}Nuevo lead [${oferta}]${utm_source ? ` \u00b7 ${utm_source}` : ""}: ${name.replace(/[\r\n]+/g, " ")}`,
      html: `<div style="font-family:-apple-system,sans-serif;max-width:600px;margin:0 auto;padding:32px 24px">
        <div style="background:#1e3a5f;padding:20px 24px;border-radius:12px 12px 0 0">
          <h2 style="color:white;margin:0">Nuevo contacto \u2014 ${oferta}</h2>
          <p style="color:#7ca3c9;margin:4px 0 0;font-size:13px">${new Date().toLocaleString("es-ES",{timeZone:"Europe/Madrid"})}</p>
        </div>
        <div style="background:#f9fafb;padding:24px;border-radius:0 0 12px 12px;border:1px solid #e5e7eb;border-top:none">
          <table style="font-size:15px;border-collapse:collapse;width:100%;margin-bottom:16px">
            <tr><td style="padding:6px 16px 6px 0;color:#6b7280">Nombre</td><td><strong>${esc(name)}</strong></td></tr>
            <tr><td style="padding:6px 16px 6px 0;color:#6b7280">Email</td><td><a href="mailto:${esc(email)}" style="color:#f97316">${esc(email)}</a></td></tr>
            <tr><td style="padding:6px 16px 6px 0;color:#6b7280">Tel\u00e9fono</td><td>${esc(phone) || "\u2014"}</td></tr>
            <tr><td style="padding:6px 16px 6px 0;color:#6b7280">Web</td><td>${esc(website) || "\u2014"}</td></tr>
            <tr><td style="padding:6px 16px 6px 0;color:#6b7280">Comunicaciones comerciales</td><td>${consentComercial ? "S\u00ed, consiente" : "No"}</td></tr>
            ${gbp ? `<tr><td style="padding:6px 16px 6px 0;color:#6b7280">Ficha de Google</td><td>${esc(gbp)}</td></tr>` : ""}
          </table>
          <div style="padding:16px;background:white;border-radius:8px;border:1px solid #e5e7eb">
            <p style="color:#6b7280;font-size:12px;text-transform:uppercase;margin:0 0 8px">Mensaje</p>
            <p style="margin:0;font-size:15px;line-height:1.6">${message ? esc(message).replace(/\n/g,"<br>") : "—"}</p>
          </div>
          ${trackingHtml}
          ${suspicious ? `<p style="color:#b91c1c;font-size:13px;margin-top:16px">Marcado como posible spam (${esc(spam.reasons.join("; "))}). No se ha creado la oportunidad en MktOS: si es un lead real, dalo de alta a mano.</p>` : ""}
          <p style="color:#9ca3af;font-size:11px;text-align:center;margin-top:20px">ID: ${id}</p>
        </div>
      </div>`,
    }).catch((e: unknown) => console.error("[contact] Resend:", e));
  }

  let opportunityId: string | null = null;
  if (!suspicious) try {
    const r = await fetch(MKTOS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-webhook-secret": MKTOS_SECRET },
      body: JSON.stringify({
        nombre: name, email, telefono: phone || "", empresa: website || "",
        sector: "", canal, oferta, opcionPago: "",
        mensaje: gbp ? `${message}${message ? "\n\n" : ""}Ficha de Google: ${gbp}` : message,
        fichaGoogle: gbp || "",
        // Primera capa RGPD: la casilla de privacidad es obligatoria (se valida arriba con !gdpr), así que aquí siempre es true.
        consentimiento: true,
        consentimientoFecha: new Date().toISOString(),
        consentimientoComercial: consentComercial,
        // Prueba del consentimiento: texto exacto que vio, idioma, página, IP y navegador (MktOS › crm.consent_events).
        ...(consentComercial
          ? {
              consentimientoComercialTexto: CONSENT_COMERCIAL[consentLang(body.lang)],
              idioma: consentLang(body.lang),
              pagina: typeof page_origin === "string" ? page_origin : "",
              clientIp: ip,
              userAgent: req.headers.get("user-agent") ?? "",
            }
          : {}),
        leadSource: page_origin || "mktweb360.com",
        utm_source: utm_source || "", utm_medium: utm_medium || "", utm_campaign: utm_campaign || "",
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (r.ok) {
      const d = await r.json() as { ok: boolean; opportunity_id?: string };
      if (d.ok && d.opportunity_id) opportunityId = d.opportunity_id;
    } else console.error("[contact] MktOS:", r.status, await r.text());
  } catch (e) { console.warn("[contact] MktOS timeout:", e); }

  return NextResponse.json({ ok: true, id, ...(opportunityId ? { opportunity_id: opportunityId } : {}) });
}
