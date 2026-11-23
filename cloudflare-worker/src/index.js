const JSON_HEADERS = { "content-type": "application/json; charset=utf-8" };

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), { status, headers: { ...JSON_HEADERS, ...headers } });
}

function safeText(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function parseJson(value, fallback = {}) {
  try { return JSON.parse(value || "{}"); } catch { return fallback; }
}

function cmsView(row) {
  return {
    id: row.id,
    module: row.module_key,
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    data: parseJson(row.data_json),
    published: Boolean(row.published),
    featured: Boolean(row.featured),
    sortOrder: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function projectView(row) {
  let technologies = [];
  try {
    technologies = Array.isArray(JSON.parse(row.technologies)) ? JSON.parse(row.technologies) : [];
  } catch {
    technologies = String(row.technologies || "").split(",").map(x => x.trim()).filter(Boolean);
  }
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    summary: row.summary,
    category: row.category || "Project",
    technologies,
    githubUrl: row.github_url || "",
    liveUrl: row.live_url || "",
    featured: Boolean(row.featured)
  };
}

async function constantTimeEqual(a, b) {
  const enc = new TextEncoder();
  const [ha, hb] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(a)),
    crypto.subtle.digest("SHA-256", enc.encode(b))
  ]);
  const aa = new Uint8Array(ha), bb = new Uint8Array(hb);
  let diff = 0;
  for (let i = 0; i < aa.length; i++) diff |= aa[i] ^ bb[i];
  return diff === 0;
}

async function isOwner(request, env) {
  if (!env.OWNER_USERNAME || !env.OWNER_PASSWORD) return false;
  const header = request.headers.get("Authorization") || "";
  if (!header.startsWith("Basic ")) return false;
  let decoded;
  try { decoded = atob(header.slice(6)); } catch { return false; }
  const split = decoded.indexOf(":");
  if (split < 0) return false;
  const username = decoded.slice(0, split);
  const password = decoded.slice(split + 1);
  return await constantTimeEqual(username, env.OWNER_USERNAME) &&
         await constantTimeEqual(password, env.OWNER_PASSWORD);
}

function corsHeaders(request, env) {
  const origin = request.headers.get("Origin");
  const allowed = env.ALLOWED_ORIGIN || "";
  const headers = {
    "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Authorization,Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
  if (origin && allowed && origin === allowed) headers["Access-Control-Allow-Origin"] = origin;
  return headers;
}

function securityHeaders() {
  return {
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "X-Frame-Options": "DENY",
    "Cache-Control": "no-store"
  };
}

async function readBody(request) {
  const length = Number(request.headers.get("Content-Length") || 0);
  if (length > 32_000) throw new Error("Request body is too large.");
  return await request.json();
}

async function handle(request, env) {
  if (!env.DB) return json({ message: "D1 database binding is missing." }, 500);
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "");
  const method = request.method.toUpperCase();

  if (method === "GET" && path === "/api/v1/profile/photo") {
    if (!env.PROFILE_BUCKET) return json({ message: "Profile photo storage is not configured." }, 503);
    const object = await env.PROFILE_BUCKET.get("profile/hemanta-profile");
    if (!object) return json({ message: "No uploaded profile photo." }, 404);
    const headers = new Headers();
    object.writeHttpMetadata(headers);
    headers.set("etag", object.httpEtag);
    headers.set("Cache-Control", "public, max-age=300");
    headers.set("X-Content-Type-Options", "nosniff");
    return new Response(object.body, { headers });
  }

  if (method === "GET" && path === "/api/v1/health") {
    await env.DB.prepare("SELECT 1").first();
    return json({ status: "ok", service: "hemanta-portfolio-api", database: "connected" });
  }

  if (method === "GET" && path === "/api/v1/projects") {
    const [projects, cms] = await Promise.all([
      env.DB.prepare("SELECT * FROM projects WHERE published = 1 ORDER BY featured DESC, id DESC").all(),
      env.DB.prepare("SELECT * FROM cms_entries WHERE module_key = 'projects' AND published = 1 ORDER BY sort_order ASC, created_at DESC").all()
    ]);
    const fromCms = (cms.results || []).map(row => {
      const item = cmsView(row);
      return {
        id: item.id, title: item.title, slug: item.slug, summary: item.summary,
        category: item.data.category || "Project",
        technologies: Array.isArray(item.data.technologies) ? item.data.technologies : [],
        githubUrl: item.data.githubUrl || "", liveUrl: item.data.liveUrl || "",
        featured: item.featured
      };
    });
    return json([...(projects.results || []).map(projectView), ...fromCms]);
  }

  const contentMatch = path.match(/^\/api\/v1\/content\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?$/i);
  if (method === "GET" && contentMatch) {
    const module = contentMatch[1].toLowerCase();
    const slug = contentMatch[2];
    if (slug) {
      const row = await env.DB.prepare(
        "SELECT * FROM cms_entries WHERE module_key = ? AND slug = ? AND published = 1"
      ).bind(module, slug).first();
      return row ? json(cmsView(row)) : json({ message: "Not found" }, 404);
    }
    const result = await env.DB.prepare(
      "SELECT * FROM cms_entries WHERE module_key = ? AND published = 1 ORDER BY sort_order ASC, created_at DESC"
    ).bind(module).all();
    return json((result.results || []).map(cmsView));
  }

  if (method === "POST" && path === "/api/v1/contact") {
    let body;
    try { body = await readBody(request); } catch (e) { return json({ message: e.message || "Invalid JSON" }, 400); }
    const name = safeText(body.name, 100);
    const email = safeText(body.email, 180);
    const subject = safeText(body.subject, 180);
    const message = safeText(body.message, 4000);
    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !subject || !message ||
        [name, subject, message].some(v => v.includes("<") || v.includes(">"))) {
      return json({ message: "Please provide valid contact details." }, 400);
    }
    await env.DB.prepare(
      "INSERT INTO contact_messages(name,email,subject,message) VALUES(?,?,?,?)"
    ).bind(name, email, subject, message).run();
    return json({ status: "received", message: "Thank you. Your message has been saved." }, 201);
  }

  if (method === "POST" && path === "/api/v1/analytics/events") {
    let body;
    try { body = await readBody(request); } catch { return json({ message: "Invalid JSON" }, 400); }
    const eventType = safeText(body.eventType, 80) || "page_view";
    const pagePath = safeText(body.path, 500);
    const referrer = safeText(body.referrer, 500);
    const visitorKey = safeText(body.visitorKey, 100);
    await env.DB.prepare(
      "INSERT INTO visitor_events(event_type,path,referrer,visitor_key) VALUES(?,?,?,?)"
    ).bind(eventType, pagePath, referrer, visitorKey).run();
    return json({ status: "recorded" }, 201);
  }

  if (path.startsWith("/api/v1/admin/")) {
    if (!(await isOwner(request, env))) return json({ message: "Owner authentication required." }, 401, { "WWW-Authenticate": 'Basic realm="Hemanta Owner"' });

    if (path === "/api/v1/admin/profile/photo" && method === "POST") {
      if (!env.PROFILE_BUCKET) return json({ message: "Create the hemanta-profile-media R2 bucket and configure PROFILE_BUCKET first." }, 503);
      const length = Number(request.headers.get("Content-Length") || 0);
      if (length > 5_300_000) return json({ message: "Image must be 5 MB or smaller." }, 413);
      let form;
      try { form = await request.formData(); } catch { return json({ message: "Invalid image upload." }, 400); }
      const file = form.get("photo");
      if (!file || typeof file.arrayBuffer !== "function") return json({ message: "Choose a profile photo." }, 400);
      if (file.size > 5 * 1024 * 1024) return json({ message: "Image must be 5 MB or smaller." }, 413);
      const types = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
      const extension = types[file.type];
      if (!extension) return json({ message: "Only JPG, PNG and WebP images are allowed." }, 415);
      const bytes = await file.arrayBuffer();
      const signature = new Uint8Array(bytes.slice(0, 12));
      const valid = (file.type === "image/jpeg" && signature[0] === 0xff && signature[1] === 0xd8 && signature[2] === 0xff) ||
        (file.type === "image/png" && signature[0] === 0x89 && signature[1] === 0x50 && signature[2] === 0x4e && signature[3] === 0x47 && signature[4] === 0x0d && signature[5] === 0x0a && signature[6] === 0x1a && signature[7] === 0x0a) ||
        (file.type === "image/webp" && String.fromCharCode(...signature.slice(0, 4)) === "RIFF" && String.fromCharCode(...signature.slice(8, 12)) === "WEBP");
      if (!valid) return json({ message: "The file content does not match its image type." }, 415);
      await env.PROFILE_BUCKET.put("profile/hemanta-profile", bytes, { httpMetadata: { contentType: file.type, cacheControl: "public, max-age=300" } });
      const photoUrl = `${url.origin}/api/v1/profile/photo?v=${Date.now()}`;
      const row = await env.DB.prepare("SELECT id,data_json FROM cms_entries WHERE module_key='profile' AND slug='hemanta-malik'").first();
      if (row) {
        const data = parseJson(row.data_json); data.photoUrl = photoUrl;
        await env.DB.prepare("UPDATE cms_entries SET data_json=?,updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(JSON.stringify(data), row.id).run();
      }
      return json({ url: photoUrl, message: "Profile photo uploaded." }, 201);
    }

    if (path === "/api/v1/admin/profile/photo" && method === "DELETE") {
      if (!env.PROFILE_BUCKET) return json({ message: "Profile photo storage is not configured." }, 503);
      await env.PROFILE_BUCKET.delete("profile/hemanta-profile");
      const row = await env.DB.prepare("SELECT id,data_json FROM cms_entries WHERE module_key='profile' AND slug='hemanta-malik'").first();
      if (row) {
        const data = parseJson(row.data_json); data.photoUrl = "/hemanta-portrait.webp";
        await env.DB.prepare("UPDATE cms_entries SET data_json=?,updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(JSON.stringify(data), row.id).run();
      }
      return json({ message: "Uploaded profile photo removed." });
    }

    if (method === "GET" && path === "/api/v1/admin/me") {
      return json({ username: env.OWNER_USERNAME, role: "OWNER" });
    }

    if (method === "GET" && path === "/api/v1/admin/contact") {
      const result = await env.DB.prepare("SELECT * FROM contact_messages ORDER BY created_at DESC LIMIT 500").all();
      return json(result.results || []);
    }

    if (method === "GET" && path === "/api/v1/admin/analytics/summary") {
      const [events, messages] = await Promise.all([
        env.DB.prepare("SELECT event_type, COUNT(*) AS total FROM visitor_events GROUP BY event_type ORDER BY total DESC").all(),
        env.DB.prepare("SELECT COUNT(*) AS total FROM contact_messages").first()
      ]);
      return json({ events: events.results || [], totalMessages: messages?.total || 0 });
    }

    const adminMatch = path.match(/^\/api\/v1\/admin\/content\/([a-z0-9-]+)(?:\/(\d+))?$/i);
    if (adminMatch) {
      const module = adminMatch[1].toLowerCase();
      const id = adminMatch[2] ? Number(adminMatch[2]) : null;
      if (method === "GET" && id === null) {
        const result = await env.DB.prepare(
          "SELECT * FROM cms_entries WHERE module_key = ? ORDER BY sort_order ASC, created_at DESC"
        ).bind(module).all();
        return json((result.results || []).map(cmsView));
      }

      if (method === "POST" && id === null) {
        let body;
        try { body = await readBody(request); } catch { return json({ message: "Invalid JSON" }, 400); }
        const bodyModule = safeText(body.module, 60).toLowerCase();
        const slug = safeText(body.slug, 180).toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "");
        const title = safeText(body.title, 180);
        const summary = safeText(body.summary, 1200);
        const dataJson = typeof body.dataJson === "string" ? body.dataJson : JSON.stringify(body.data || {});
        try { JSON.parse(dataJson); } catch { return json({ message: "dataJson must be valid JSON." }, 400); }
        if (bodyModule !== module || !slug || !title) return json({ message: "Module, slug and title are required." }, 400);
        const result = await env.DB.prepare(
          "INSERT INTO cms_entries(module_key,slug,title,summary,data_json,published,featured,sort_order) VALUES(?,?,?,?,?,?,?,?)"
        ).bind(module, slug, title, summary, dataJson, body.published === false ? 0 : 1, body.featured ? 1 : 0, Number(body.sortOrder) || 0).run();
        const row = await env.DB.prepare("SELECT * FROM cms_entries WHERE id = ?").bind(result.meta.last_row_id).first();
        return json(cmsView(row), 201);
      }

      if (method === "PUT" && id !== null) {
        let body;
        try { body = await readBody(request); } catch { return json({ message: "Invalid JSON" }, 400); }
        const exists = await env.DB.prepare("SELECT id FROM cms_entries WHERE id = ? AND module_key = ?").bind(id, module).first();
        if (!exists) return json({ message: "Not found" }, 404);
        const slug = safeText(body.slug, 180).toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "");
        const title = safeText(body.title, 180);
        const summary = safeText(body.summary, 1200);
        const dataJson = typeof body.dataJson === "string" ? body.dataJson : JSON.stringify(body.data || {});
        try { JSON.parse(dataJson); } catch { return json({ message: "dataJson must be valid JSON." }, 400); }
        if (!slug || !title) return json({ message: "Slug and title are required." }, 400);
        await env.DB.prepare(
          "UPDATE cms_entries SET slug=?,title=?,summary=?,data_json=?,published=?,featured=?,sort_order=?,updated_at=CURRENT_TIMESTAMP WHERE id=? AND module_key=?"
        ).bind(slug, title, summary, dataJson, body.published === false ? 0 : 1, body.featured ? 1 : 0, Number(body.sortOrder) || 0, id, module).run();
        const row = await env.DB.prepare("SELECT * FROM cms_entries WHERE id = ?").bind(id).first();
        return json(cmsView(row));
      }

      if (method === "DELETE" && id !== null) {
        const result = await env.DB.prepare("DELETE FROM cms_entries WHERE id = ? AND module_key = ?").bind(id, module).run();
        if (!result.meta.changes) return json({ message: "Not found" }, 404);
        return new Response(null, { status: 204 });
      }
    }
    return json({ message: "Admin route not found." }, 404);
  }

  if (method === "POST" && path === "/api/v1/assistant/ask") {
    return json({ message: "AI assistant is not enabled. Configure a trusted server-side AI provider before enabling this feature." }, 503);
  }

  return json({ message: "Route not found." }, 404);
}

export default {
  async fetch(request, env) {
    const cors = corsHeaders(request, env);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    try {
      const response = await handle(request, env);
      const headers = new Headers(response.headers);
      for (const [key, value] of Object.entries(cors)) headers.set(key, value);
      for (const [key, value] of Object.entries(securityHeaders())) headers.set(key, value);
      return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
    } catch (error) {
      return json({ message: "Internal server error." }, 500, { ...cors, ...securityHeaders() });
    }
  }
};
