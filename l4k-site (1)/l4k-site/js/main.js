/* L4K — comportamento da página. Dados vêm de js/config.js */
(function () {
  "use strict";
  const C = window.L4K;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- WhatsApp ---------- */
  const waLink = (msg) => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(msg)}`;
  const waLabel = () => {
    const n = C.whatsapp.replace(/^55/, "");
    return `+55 (${n.slice(0, 2)}) ${n.slice(2, -4)}-${n.slice(-4)}`;
  };
  function bindWhatsApp(root = document) {
    $$("[data-wa]", root).forEach((a) => {
      const service = a.dataset.service;
      a.href = waLink(service ? C.messages.service(service) : C.messages.general);
    });
  }

  /* ---------- Imagens (com reserva visual quando o arquivo não existe) ---------- */
  function hydrateMedia(el) {
    const img = new Image();
    img.alt = el.dataset.alt || "";
    img.decoding = "async";
    img.onload = () => el.replaceChildren(img);
    img.onerror = () => el.classList.add("is-empty");
    img.src = el.dataset.src;
    if (el.dataset.src && !el.classList.contains("is-empty")) el.setAttribute("role", "img"), el.setAttribute("aria-label", img.alt);
  }

  /* ---------- Serviços ---------- */
  $("#cards").innerHTML = C.services.map((s) => `
    <article class="card">
      <div class="media card__media" data-media data-src="${esc(s.img)}" data-alt="${esc(s.nome)} (imagem ilustrativa)"></div>
      <div class="card__body">
        <h3>${esc(s.nome)}</h3>
        <p>${esc(s.texto)}</p>
        <a class="btn btn--ghost btn--block" data-wa data-service="${esc(s.nome)}" href="#contato" target="_blank" rel="noopener" aria-label="Solicitar orçamento: ${esc(s.nome)}">Solicitar orçamento</a>
      </div>
    </article>`).join("");

  /* ---------- Galeria ---------- */
  $("#gallery").innerHTML = C.gallery.map((g, i) => `
    <button class="gallery__item ${esc(g.size)}" data-i="${i}" aria-label="Ampliar: ${esc(g.alt)}">
      <span class="media" data-media data-src="${esc(g.img)}" data-alt="${esc(g.alt)}" style="--pos:${esc(g.pos || "50% 50%")}"></span>
    </button>`).join("");

  /* ---------- Contato ---------- */
  $("#info-wa").textContent = waLabel() + " (número demonstrativo)";
  $("#info-address").textContent = C.contact.address || "A confirmar com o proprietário";
  $("#info-hours").textContent = C.contact.hours || "A confirmar com o proprietário";
  $("#footer-wa").textContent = waLabel();
  const map = $("#map");
  if (C.contact.mapEmbedUrl) {
    map.innerHTML = `<iframe src="${esc(C.contact.mapEmbedUrl)}" title="Localização da L4K" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
  } else {
    map.innerHTML = `<p>O mapa será incorporado após a confirmação do endereço da empresa.</p>`;
  }

  $$("[data-media]").forEach(hydrateMedia);
  bindWhatsApp();

  /* ---------- Cabeçalho e menu mobile ---------- */
  const header = $(".header");
  const onScroll = () => header.classList.toggle("is-solid", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const burger = $(".burger"), nav = $("#menu");
  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    document.body.classList.toggle("no-scroll", open);
  };
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  /* ---------- Lightbox ---------- */
  const dlg = $("#lightbox"), lbMedia = $("#lb-media"), lbCap = $("#lb-cap");
  let cur = 0;
  function show(i) {
    cur = (i + C.gallery.length) % C.gallery.length;
    const g = C.gallery[cur];
    lbMedia.className = "media lb__media";
    lbMedia.dataset.src = g.img; lbMedia.dataset.alt = g.alt;
    lbMedia.replaceChildren();
    hydrateMedia(lbMedia);
    lbCap.textContent = g.alt;
  }
  $("#gallery").addEventListener("click", (e) => {
    const b = e.target.closest(".gallery__item");
    if (!b) return;
    show(+b.dataset.i);
    dlg.showModal();
  });
  dlg.addEventListener("click", (e) => {
    const act = e.target.dataset.lb;
    if (act === "close" || e.target === dlg) dlg.close();
    if (act === "prev") show(cur - 1);
    if (act === "next") show(cur + 1);
  });
  dlg.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "ArrowRight") show(cur + 1);
  });
})();
