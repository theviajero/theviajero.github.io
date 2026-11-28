// Renders the project cards from /projects.json. Adding a project = adding an entry there.
(function () {
  const list = document.getElementById("projects");
  if (!list) return;
  const lang = document.documentElement.lang === "es" ? "es" : "en";
  const L = lang === "es"
    ? { open: "Abrir", code: "Código", error: "No se pudieron cargar los proyectos. Recarga la página para intentarlo de nuevo." }
    : { open: "Open", code: "Code", error: "The projects could not be loaded. Reload the page to try again." };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  async function load(tries) {
    try {
      const r = await fetch("/projects.json", { cache: "no-cache" });
      if (!r.ok) throw new Error(String(r.status));
      return await r.json();
    } catch (e) {
      if (tries > 0) { await new Promise((ok) => setTimeout(ok, 800)); return load(tries - 1); }
      throw e;
    }
  }

  load(2).then((projects) => {
    list.innerHTML = projects.map((p) => {
      const text = (p.description && (p.description[lang] || p.description.en)) || "";
      const alt = lang === "es" ? `Captura de ${p.name}` : `Screenshot of ${p.name}`;
      return `<article class="project">
        <a class="shot" href="${esc(p.url)}">${p.image ? `<img src="${esc(p.image)}" alt="${esc(alt)}" loading="lazy" width="1200" height="630">` : ""}</a>
        <div class="body">
          <h3><a href="${esc(p.url)}">${esc(p.name)}</a>${p.year ? `<span class="year">${esc(p.year)}</span>` : ""}</h3>
          <p>${esc(text)}</p>
          ${p.tags && p.tags.length ? `<ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
          <div class="links"><a href="${esc(p.url)}">${L.open} →</a>${p.code ? `<a href="${esc(p.code)}">${L.code}</a>` : ""}</div>
        </div>
      </article>`;
    }).join("");
  }).catch(() => {
    list.innerHTML = `<p>${L.error}</p>`;
  });
})();
