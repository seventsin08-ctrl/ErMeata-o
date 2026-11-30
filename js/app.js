(() => {
  "use strict";

  const MENU = window.MENU;
  const R = window.RESTAURANT;
  const IMG = (n) => `assets/img/${n}.jpg`;
  const PH_IMG = IMG("smoker");
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const peso = (n) => "₱" + Math.round(n).toLocaleString("en-PH");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FLAME = `<svg class="flame" viewBox="0 0 14 16" aria-label="Hot pick"><path d="M7 0c1 3 5 5 5 9.5A5 5 0 0 1 7 16a5 5 0 0 1-5-6.5C2.6 7 4 6 4 4c1.5 1 2 2.5 2 4 1-1.5 1.5-4 1-8z"/></svg>`;

  /* ---------- Index items ---------- */
  const ITEMS = {};
  MENU.forEach((cat) => cat.items.forEach((it, i) => {
    it.id = `${cat.id}-${i}`;
    it.cat = cat;
    ITEMS[it.id] = it;
  }));
  const minPrice = (it) => it.options ? Math.min(...it.options.map((o) => o.price)) : it.price;

  /* ---------- Time-based availability (Philippine time) ---------- */
  function manilaNow() {
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Manila", weekday: "short", hour: "numeric", hourCycle: "h23" }).formatToParts(new Date());
    const get = (t) => parts.find((p) => p.type === t).value;
    return { day: get("weekday"), hour: +get("hour") };
  }
  const now = manilaNow();
  const isWeekday = !["Sat", "Sun"].includes(now.day);
  const isHappyHour = now.hour >= 15 && now.hour < 18;
  function availability(it) {
    if (it.cat.weekdayOnly && !isWeekday) return "Available on weekdays only";
    if (/Happy Hour/.test(it.name) && !isHappyHour) return "Available 3PM–6PM only";
    return "";
  }

  /* ---------- Cart state ---------- */
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };
  let cart = store.get("erm-cart", []).filter((l) => ITEMS[l.id]);
  const params = new URLSearchParams(location.search);
  let table = (params.get("table") || store.get("erm-table", "") || "").toString().replace(/[^\w-]/g, "").slice(0, 4);
  let guest = store.get("erm-name", "");

  const lineKey = (l) => `${l.id}|${l.opt ?? ""}|${l.note ?? ""}`;
  const linePrice = (l) => {
    const it = ITEMS[l.id];
    return it.options ? it.options.find((o) => o.label === l.opt)?.price ?? minPrice(it) : it.price;
  };
  function totals() {
    const sub = cart.reduce((s, l) => s + linePrice(l) * l.qty, 0);
    const sticks = cart.filter((l) => ITEMS[l.id].cat.id === "ihaw-ihaw").reduce((s, l) => s + l.qty, 0);
    const promo = Math.floor(sticks / 3) * 20; // 3 sticks: ₱120 → ₱100
    const net = sub - promo;
    const svc = net * R.serviceCharge;
    return { sub, promo, net, svc, total: net + svc, count: cart.reduce((s, l) => s + l.qty, 0) };
  }
  function saveCart() {
    store.set("erm-cart", cart);
    renderCartUI();
  }

  /* ---------- Render: menu ---------- */
  function thumbHTML(it, cls = "thumb") {
    if (it.img) return `<div class="${cls}"><img src="${IMG(it.img)}" alt="" loading="lazy" decoding="async"></div>`;
    return `<div class="${cls} ph"><img src="${PH_IMG}" alt="" loading="lazy" decoding="async"><span class="initial">${esc(it.name[0])}</span></div>`;
  }
  function cardHTML(it, i = 0) {
    const na = availability(it);
    const priceTxt = it.options ? `<small>from</small> ${peso(minPrice(it))}` : peso(it.price);
    return `<button class="card reveal${na ? " unavailable" : ""}" data-id="${it.id}" style="--i:${i % 8}">
      ${thumbHTML(it)}
      <div class="info">
        <h4>${esc(it.name)}${it.hot ? FLAME : ""}</h4>
        ${it.tag ? `<div><span class="tag">${esc(it.tag)}</span></div>` : ""}
        ${it.desc || na ? `<p>${esc(na || it.desc)}</p>` : it.unit ? `<p>${esc(it.unit)}</p>` : ""}
        <div class="row"><span class="price">${priceTxt}</span><span class="add-btn" aria-hidden="true">+</span></div>
      </div>
    </button>`;
  }
  function renderMenu() {
    $("#menu").innerHTML = MENU.map((cat) => {
      let lastGroup = null, body = "";
      cat.items.forEach((it, i) => {
        if (it.group && it.group !== lastGroup) { body += `<div class="group-label">${esc(it.group)}</div>`; lastGroup = it.group; }
        body += cardHTML(it, i);
      });
      return `<section class="cat" id="${cat.id}" aria-labelledby="h-${cat.id}">
        <div class="section-head reveal"><h2 id="h-${cat.id}">${esc(cat.name)}${cat.hot ? FLAME : ""}</h2><span class="line"></span></div>
        ${cat.promo ? `<div class="promo-tag">${esc(cat.promo)}</div>` : ""}
        ${cat.blurb ? `<p class="section-blurb">${esc(cat.blurb)}</p>` : ""}
        <div class="grid">${body}</div>
      </section>`;
    }).join("");

    $("#catnavTrack").innerHTML = MENU.map((c) => `<a href="#${c.id}" data-cat="${c.id}">${esc(c.name)}</a>`).join("") + `<a href="#rooms" data-cat="rooms">Rooms</a>`;

    const featured = MENU.flatMap((c) => c.items).filter((it) => it.img && it.tag && !/Happy/.test(it.name));
    $("#featured").innerHTML = featured.map((it) => `<button class="feat-card" data-id="${it.id}">
      <img src="${IMG(it.img)}" alt="" loading="lazy" decoding="async">
      <span class="tag tag-top tag" style="position:absolute;top:12px;left:12px">${esc(it.tag)}</span>
      <div class="feat-info"><h4>${esc(it.name)}</h4><span class="price">${it.options ? "from " : ""}${peso(minPrice(it))}</span></div>
    </button>`).join("");

    $("#roomsGrid").innerHTML = R.rooms.map((r) => `<div class="room reveal"><h3>${esc(r.name)}</h3><ul>${r.lines.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
      <a class="btn" href="tel:${R.phone}">Call to reserve</a></div>`).join("");

    const promos = ["Ihaw-Ihaw: any 3 sticks for ₱100", "Happy Hour 3PM–6PM: buy any beer bucket, get a FREE Mango Yuzu", "Weekday Rice Meals from ₱249", "KTV room FREE with ₱6,000 spend", "Try our 1KG Smoked Beef Belly"];
    const strip = promos.map((p) => `<span>${esc(p)}</span>`).join("");
    $("#marqueeTrack").innerHTML = strip + strip;

    const chips = [];
    chips.push(`<span class="chip-live${isHappyHour ? "" : " off"}"><span class="dot"></span>${isHappyHour ? "Happy Hour is ON now" : "Happy Hour 3–6PM"}</span>`);
    chips.push(`<span class="chip-live${isWeekday ? "" : " off"}"><span class="dot"></span>${isWeekday ? "Weekday rice meals available" : "Rice meals back on weekdays"}</span>`);
    $("#liveChips").innerHTML = chips.join("");
  }

  /* ---------- Reveal + scrollspy ---------- */
  function setupObservers() {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    $$(".reveal").forEach((el) => io.observe(el));

    const links = $$("#catnavTrack a");
    let current = null;
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const id = e.target.id;
        if (id === current) return;
        current = id;
        links.forEach((a) => a.classList.toggle("active", a.dataset.cat === id));
        const active = links.find((a) => a.dataset.cat === id);
        if (active) {
          const track = $("#catnavTrack");
          track.scrollTo({ left: active.offsetLeft - track.clientWidth / 2 + active.clientWidth / 2, behavior: reduceMotion ? "auto" : "smooth" });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$(".cat, #rooms").forEach((s) => spy.observe(s));

    const topbar = $("#topbar");
    let scrolled = null;
    const onScroll = () => { const v = scrollY > 40; if (v !== scrolled) { scrolled = v; topbar.classList.toggle("scrolled", v); } };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Embers (cheap: one pre-rendered sprite, ~30fps, paused off-screen) ---------- */
  function embers() {
    const c = $("#embers");
    if (!c || reduceMotion) return;
    const ctx = c.getContext("2d");
    const lowEnd = (navigator.hardwareConcurrency || 4) <= 4 || innerWidth < 700;
    // glow sprite drawn once; replaces per-particle shadowBlur, which is very slow
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 32;
    const sg = sprite.getContext("2d"), g = sg.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, "rgba(255,220,140,1)"); g.addColorStop(.25, "rgba(255,140,40,.9)"); g.addColorStop(1, "rgba(255,80,0,0)");
    sg.fillStyle = g; sg.fillRect(0, 0, 32, 32);

    let w, h, parts = [], visible = true, raf = 0, last = 0;
    const resize = () => { w = c.width = c.clientWidth; h = c.height = c.clientHeight; }; // 1x DPR is plenty for soft dots
    const spawn = () => ({ x: Math.random() * w, y: h + 10, s: Math.random() * 7 + 4, vy: Math.random() * 40 + 25, vx: (Math.random() - .5) * 14, t: 0, max: Math.random() * 5 + 5, ph: Math.random() * 6 });
    resize();
    let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(resize, 150); }, { passive: true });
    const N = lowEnd ? 22 : 40;
    for (let i = 0; i < N; i++) { const p = spawn(); p.y = Math.random() * h; p.t = Math.random() * p.max; parts.push(p); }

    function tick(now) {
      raf = 0;
      if (!visible || document.hidden) return;
      raf = requestAnimationFrame(tick);
      const dt = (now - last) / 1000;
      if (dt < 1 / 31) return;               // cap at ~30fps
      last = now;
      const step = Math.min(dt, .1);
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        p.t += step; p.y -= p.vy * step; p.x += (p.vx + Math.sin(p.t * 2 + p.ph) * 10) * step;
        if (p.t > p.max || p.y < -10) { parts[i] = spawn(); continue; }
        ctx.globalAlpha = 1 - p.t / p.max;
        ctx.drawImage(sprite, p.x - p.s / 2, p.y - p.s / 2, p.s, p.s);
      }
      ctx.globalAlpha = 1;
    }
    const start = () => { if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); }).observe(c);
    document.addEventListener("visibilitychange", start);
    start();
  }

  /* Pause decorative CSS loops while they're off-screen */
  function pauseOffscreen() {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("paused", !e.isIntersecting)));
    $$(".hero, .marquee").forEach((el) => io.observe(el));
  }

  /* ---------- Modal helpers ---------- */
  let lastFocus = null;
  function openLayer(layer, backdrop) {
    lastFocus = document.activeElement;
    if (backdrop) backdrop.hidden = false;
    layer.hidden = false;
    document.body.classList.add("locked");
    setTimeout(() => (layer.querySelector("[data-close], input, button") || layer).focus(), 50);
  }
  function closeLayer(layer, backdrop) {
    layer.hidden = true;
    if (backdrop) backdrop.hidden = true;
    if (!$$(".sheet, .drawer, .ticket-wrap, .search-overlay").some((el) => !el.hidden)) document.body.classList.remove("locked");
    lastFocus?.focus?.({ preventScroll: true });
  }

  /* ---------- Item sheet ---------- */
  const sheet = $("#itemSheet"), sheetBd = $("#itemBackdrop");
  let active = null, qty = 1;
  function openItem(id) {
    const it = ITEMS[id]; if (!it) return;
    active = it; qty = 1;
    const media = $("#itemMedia");
    media.className = "item-media" + (it.img ? "" : " ph");
    media.innerHTML = `<img src="${it.img ? IMG(it.img) : PH_IMG}" alt="${esc(it.name)}">`;
    $("#itemCat").textContent = it.cat.name;
    $("#itemName").innerHTML = esc(it.name) + (it.hot ? FLAME : "");
    const na = availability(it);
    $("#itemDesc").innerHTML = (na ? `<span class="unavail-note">${esc(na)}</span><br>` : "") + esc(it.desc || it.cat.blurb || "Freshly prepared by the ErMeataño kitchen.");
    $("#itemOptions").innerHTML = it.options ? it.options.map((o, i) => `<label class="opt"><span><input type="radio" name="opt" value="${esc(o.label)}" ${i === 0 ? "checked" : ""}>${esc(o.label)}</span><span class="price">${peso(o.price)}</span></label>`).join("") : "";
    $("#itemNote").value = "";
    $("#addToOrder").disabled = !!na;
    updateAddPrice();
    openLayer(sheet, sheetBd);
  }
  function selectedOpt() { return $("input[name=opt]:checked", sheet)?.value ?? null; }
  function updateAddPrice() {
    if (!active) return;
    $("#qtyVal").textContent = qty;
    const p = active.options ? active.options.find((o) => o.label === selectedOpt()).price : active.price;
    $("#addPrice").textContent = peso(p * qty);
  }
  $("#itemOptions").addEventListener("change", updateAddPrice);
  $("#qtyMinus").onclick = () => { qty = Math.max(1, qty - 1); updateAddPrice(); };
  $("#qtyPlus").onclick = () => { qty = Math.min(99, qty + 1); updateAddPrice(); };
  $("#addToOrder").onclick = () => {
    const line = { id: active.id, opt: selectedOpt(), note: $("#itemNote").value.trim() || null, qty };
    const existing = cart.find((l) => lineKey(l) === lineKey(line));
    existing ? (existing.qty += qty) : cart.push(line);
    flyToCart($("#itemMedia img"));
    saveCart();
    toast(`Added ${qty} × ${active.name}`);
    closeLayer(sheet, sheetBd);
  };

  function flyToCart(srcImg) {
    const btn = $("#cartBtn");
    const bump = () => { btn.classList.remove("bump"); void btn.offsetWidth; btn.classList.add("bump"); };
    if (reduceMotion || !srcImg) return bump();
    const a = srcImg.getBoundingClientRect(), b = btn.getBoundingClientRect();
    const f = document.createElement("img");
    f.src = srcImg.src; f.className = "flyer";
    f.style.left = a.left + a.width / 2 - 27 + "px"; f.style.top = a.top + a.height / 2 - 27 + "px";
    document.body.appendChild(f);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    f.animate([
      { transform: "translate(0,0) scale(1.4)", opacity: 1 },
      { transform: `translate(${dx * .5}px, ${dy * .5 - 80}px) scale(1)`, opacity: 1, offset: .5 },
      { transform: `translate(${dx}px, ${dy}px) scale(.2)`, opacity: .4 }
    ], { duration: 750, easing: "cubic-bezier(.5,0,.5,1)" }).onfinish = () => { f.remove(); bump(); };
  }

  /* ---------- Cart UI ---------- */
  const drawer = $("#cartDrawer"), drawerBd = $("#cartBackdrop");
  function renderCartUI() {
    const t = totals();
    const badge = $("#cartCount");
    badge.textContent = t.count; badge.classList.toggle("show", t.count > 0);
    const bar = $("#orderbar");
    bar.hidden = t.count === 0;
    $("#orderbarCount").textContent = t.count;
    $("#orderbarTotal").textContent = peso(t.total);

    // quantity chips on cards
    const per = {};
    cart.forEach((l) => (per[l.id] = (per[l.id] || 0) + l.qty));
    $$(".card[data-id]").forEach((c) => {
      let chip = $(".qty-chip", c);
      const n = per[c.dataset.id];
      if (n) { if (!chip) { chip = document.createElement("span"); chip.className = "qty-chip"; c.appendChild(chip); } chip.textContent = n; }
      else chip?.remove();
    });

    const body = $("#cartBody");
    if (!cart.length) {
      body.innerHTML = `<div class="empty"><img src="${PH_IMG}" alt=""><p>Your order is empty.<br>Tap a dish to add it.</p></div>`;
      $("#cartFoot").hidden = true;
      return;
    }
    $("#cartFoot").hidden = false;
    body.innerHTML = cart.map((l, i) => {
      const it = ITEMS[l.id];
      return `<div class="line-item" style="animation-delay:${i * 30}ms">
        <img src="${it.img ? IMG(it.img) : PH_IMG}" alt="">
        <div class="li-info">
          <h5>${esc(it.name)}</h5>
          ${l.opt ? `<div class="li-opt">${esc(l.opt)}</div>` : ""}
          ${l.note ? `<div class="li-note">“${esc(l.note)}”</div>` : ""}
          <div class="li-row">
            <div class="stepper sm"><button data-dec="${i}" aria-label="Decrease">−</button><span>${l.qty}</span><button data-inc="${i}" aria-label="Increase">+</button></div>
            <span class="price">${peso(linePrice(l) * l.qty)}</span>
          </div>
        </div>
      </div>`;
    }).join("") + (t.promo ? `<div class="line-item"><div class="li-info"><h5>🔥 Ihaw-Ihaw 3 for ₱100</h5><div class="li-row"><span class="li-opt">Promo applied automatically</span><span class="price">−${peso(t.promo)}</span></div></div></div>` : "");
    $("#subTotal").textContent = peso(t.sub - t.promo);
    $("#svcTotal").textContent = peso(t.svc);
    $("#grandTotal").textContent = peso(t.total);
  }
  $("#cartBody").addEventListener("click", (e) => {
    const inc = e.target.dataset.inc, dec = e.target.dataset.dec;
    if (inc != null) cart[+inc].qty++;
    else if (dec != null) { cart[+dec].qty--; if (cart[+dec].qty <= 0) cart.splice(+dec, 1); }
    else return;
    saveCart();
  });
  const openCart = () => { renderCartUI(); $("#tableInput").value = table; $("#nameInput").value = guest; openLayer(drawer, drawerBd); };
  $("#cartBtn").onclick = openCart;
  $("#orderbar").onclick = openCart;
  $("#clearCart").onclick = () => { if (confirm("Clear your whole order?")) { cart = []; saveCart(); } };
  $("#tableInput").addEventListener("input", (e) => { table = e.target.value.replace(/[^\w-]/g, "").slice(0, 4); store.set("erm-table", table); renderTablePill(); });
  $("#nameInput").addEventListener("input", (e) => { guest = e.target.value.slice(0, 30); store.set("erm-name", guest); });
  function renderTablePill() { const p = $("#tablePill"); p.hidden = !table; p.textContent = `Table ${table}`; }

  /* ---------- Ticket ---------- */
  const ticketWrap = $("#ticketWrap");
  function orderText(t, no) {
    const lines = cart.map((l) => {
      const it = ITEMS[l.id];
      return `${l.qty} x ${it.name}${l.opt ? ` (${l.opt})` : ""}${l.note ? ` - ${l.note}` : ""} = ${peso(linePrice(l) * l.qty)}`;
    });
    return [`ErMeatano Order #${no}`, table ? `Table: ${table}` : "", guest ? `Name: ${guest}` : "", "", ...lines, "",
      t.promo ? `Ihaw promo: -${peso(t.promo)}` : "", `Service charge 8%: ${peso(t.svc)}`, `TOTAL: ${peso(t.total)}`].filter((x, i, a) => x !== "" || a[i - 1] !== "").join("\n");
  }
  $("#placeOrder").onclick = () => {
    if (!table) { $("#tableInput").focus(); toast("Please enter your table number"); return; }
    const t = totals();
    const no = String(Date.now()).slice(-4);
    const time = new Date().toLocaleTimeString("en-PH", { hour: "numeric", minute: "2-digit" });
    $("#ticketMeta").innerHTML = `<span class="tno">TABLE ${esc(table)}</span>Order #${no} · ${time}${guest ? ` · ${esc(guest)}` : ""}`;
    $("#ticketLines").innerHTML = cart.map((l) => {
      const it = ITEMS[l.id];
      return `<div><span>${l.qty} × ${esc(it.name)}${l.opt || l.note ? `<small>${esc([l.opt, l.note].filter(Boolean).join(" · "))}</small>` : ""}</span><span>${peso(linePrice(l) * l.qty)}</span></div>`;
    }).join("");
    $("#ticketTotals").innerHTML = (t.promo ? `<div><span>Ihaw 3 for ₱100</span><span>−${peso(t.promo)}</span></div>` : "") +
      `<div><span>Subtotal</span><span>${peso(t.net)}</span></div><div><span>Service charge 8%</span><span>${peso(t.svc)}</span></div><div class="grand"><span>TOTAL</span><span>${peso(t.total)}</span></div>`;
    const text = orderText(t, no);
    $("#smsOrder").href = `sms:${R.phone}?&body=${encodeURIComponent(text)}`;
    $("#copyOrder").onclick = async () => { try { await navigator.clipboard.writeText(text); toast("Order copied"); } catch { toast("Couldn't copy — please screenshot instead"); } };
    closeLayer(drawer, drawerBd);
    openLayer(ticketWrap);
  };
  $("#ticketDone").onclick = () => closeLayer(ticketWrap);

  /* ---------- Search ---------- */
  const so = $("#searchOverlay");
  const openSearch = () => { openLayer(so); $("#searchInput").value = ""; runSearch(""); setTimeout(() => $("#searchInput").focus(), 60); };
  $("#searchBtn").onclick = openSearch;
  $("#heroSearch").onclick = openSearch;
  $("#searchClose").onclick = () => closeLayer(so);
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  function runSearch(q) {
    const n = norm(q.trim());
    const res = n ? Object.values(ITEMS).filter((it) => norm(`${it.name} ${it.cat.name} ${it.desc || ""} ${it.group || ""}`).includes(n)) : [];
    $("#searchResults").innerHTML = !n ? `<p class="muted">Try “sisig”, “lechon”, “bucket” or “halo-halo”.</p>`
      : res.length ? res.map((it, i) => cardHTML(it, i).replace("card reveal", "card reveal in")).join("")
      : `<p class="muted">No dishes match “${esc(q)}”.</p>`;
  }
  $("#searchInput").addEventListener("input", (e) => runSearch(e.target.value));
  $("#searchResults").addEventListener("click", (e) => { const c = e.target.closest("[data-id]"); if (c) { closeLayer(so); openItem(c.dataset.id); } });

  /* ---------- Global events ---------- */
  document.addEventListener("click", (e) => {
    const card = e.target.closest(".card[data-id], .feat-card[data-id]");
    if (card && !card.closest("#searchResults")) openItem(card.dataset.id);
    if (e.target.closest("[data-close]")) {
      if (!sheet.hidden) closeLayer(sheet, sheetBd);
      else if (!drawer.hidden) closeLayer(drawer, drawerBd);
    }
  });
  sheetBd.onclick = () => closeLayer(sheet, sheetBd);
  drawerBd.onclick = () => closeLayer(drawer, drawerBd);
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!ticketWrap.hidden) closeLayer(ticketWrap);
    else if (!so.hidden) closeLayer(so);
    else if (!sheet.hidden) closeLayer(sheet, sheetBd);
    else if (!drawer.hidden) closeLayer(drawer, drawerBd);
  });

  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2000);
  }

  /* ---------- Boot ---------- */
  renderMenu();
  renderCartUI();
  renderTablePill();
  setupObservers();
  embers();
  pauseOffscreen();
  const finish = () => { const L = $("#loader"); if (L.classList.contains("done")) return; L.classList.add("done"); setTimeout(() => { L.hidden = true; }, 700); document.body.classList.add("ready"); };
  if (document.readyState === "complete") setTimeout(finish, 600);
  else addEventListener("load", () => setTimeout(finish, 500));
  setTimeout(finish, 3500); // never block on slow images
})();
