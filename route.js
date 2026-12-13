/* ROADWISE - Tuyến đường: bản đồ thật (OpenStreetMap + Leaflet),
   tìm địa điểm (Nominatim), vẽ đường đi (OSRM), định vị GPS của trình duyệt. */

const OSRM_CAR  = "https://router.project-osrm.org/route/v1/driving/";
const OSRM_BIKE = "https://routing.openstreetmap.de/routed-bike/route/v1/driving/";
const SPEEDS = { bike: 14, ebike: 25, emoto: 35, moto: 40 };            // km/h ước tính
const VEHICLE_NAMES = { bike: "Xe đạp", ebike: "Xe đạp điện", emoto: "Xe máy điện", moto: "Xe gắn máy" };
const HAZARD_RADIUS = 80;                                                 // mét: báo khi tới gần điểm lưu ý

const pts = { start: null, end: null };       // {name, lat, lon}
let map, routeLayers = [], pinMarkers = {}, hazardMarkers = [], hazards = [];
let watchId = null, meMarker = null, meCircle = null, alerted = new Set(), lastGeoCall = 0, routeCoords = [];
const track = { on: false, follow: true, last: null, off: false };

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------- tiện ích thuần (dễ kiểm thử) ---------- */
function haversine(a, b) {
    const t = (x) => (x * Math.PI) / 180, R = 6371000;
    const h = Math.sin(t(b.lat - a.lat) / 2) ** 2 + Math.cos(t(a.lat)) * Math.cos(t(b.lat)) * Math.sin(t(b.lon - a.lon) / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
}
function fmtDist(m) { return m < 1000 ? Math.round(m) + " m" : (m / 1000).toFixed(1).replace(".", ",") + " km"; }
function shortName(s) { return String(s).split(",").slice(0, 3).join(",").trim(); }
function vehicleKind() {
    const v = (localStorage.getItem("roadwise_vehicle") || "").toLowerCase();
    if (v.includes("đạp điện")) return "ebike";
    if (v.includes("đạp")) return "bike";
    if (v.includes("máy điện")) return "emoto";
    return "moto";
}

/* Chọn 3 điểm cần lưu ý dọc tuyến thật:
   01 cổng trường (điểm cuối) · 02 giao lộ phức tạp nhất · 03 đoạn thẳng dài nhất */
function pickHazards(route, end) {
    const steps = route.legs[0].steps, n = steps.length;
    const coords = route.geometry.coordinates;
    const at = (f) => { const c = coords[Math.min(coords.length - 1, Math.floor(coords.length * f))]; return { lat: c[1], lon: c[0] }; };
    const used = [end];
    const far = (p) => used.every((u) => haversine(p, u) > 120);

    const prev = steps[n - 2] || steps[0];
    const h1 = { n: 1, color: "#ef4444", title: "Cổng trường", desc: "Mật độ phương tiện cao, nhiều học sinh qua lại", road: prev ? prev.name : "", lat: end.lat, lon: end.lon };

    let best = null, bestScore = 0;
    steps.forEach((st, i) => {
        if (i === 0 || i === n - 1) return;
        const m = st.maneuver, p = { lat: m.location[1], lon: m.location[0] };
        if (!far(p)) return;
        const b = ((st.intersections && st.intersections[0] && st.intersections[0].bearings) || []).length;
        const round = /roundabout|rotary/.test(m.type || "");
        const score = round ? 10 : b;
        if (score >= 3 && score > bestScore) { bestScore = score; best = { st, p, b, round }; }
    });
    let h2;
    if (best) {
        const t = best.round ? ["Vòng xuyến", "Giảm tốc, nhường xe đang đi trong vòng"]
            : best.b >= 4 ? ["Ngã tư", "Nhiều hướng giao cắt"] : ["Ngã ba", "Xe có thể nhập từ bên hông"];
        h2 = { n: 2, color: "#eab308", title: t[0], desc: t[1], road: best.st.name, lat: best.p.lat, lon: best.p.lon };
    } else {
        const p = at(0.5);
        h2 = { n: 2, color: "#eab308", title: "Điểm giao cắt", desc: "Quan sát hai bên trước khi đi qua", road: "", lat: p.lat, lon: p.lon };
    }
    used.push({ lat: h2.lat, lon: h2.lon });

    let h3 = null;
    [...steps].sort((a, b) => b.distance - a.distance).some((st) => {
        const g = st.geometry && st.geometry.coordinates;
        if (!g || !g.length) return false;
        const c = g[Math.floor(g.length / 2)], p = { lat: c[1], lon: c[0] };
        if (!far(p)) return false;
        h3 = { n: 3, color: "#16a34a", title: "Đường thẳng", desc: "Tầm nhìn tốt, đoạn dài khoảng " + fmtDist(st.distance) + " – giữ tốc độ an toàn", road: st.name, lat: p.lat, lon: p.lon };
        return true;
    });
    if (!h3) { const p = at(0.25); h3 = { n: 3, color: "#16a34a", title: "Đường thẳng", desc: "Tầm nhìn tốt, giữ tốc độ an toàn", road: "", lat: p.lat, lon: p.lon }; }
    return [h1, h2, h3];
}

/* ---------- khởi tạo bản đồ ---------- */
document.addEventListener("DOMContentLoaded", () => {
    map = L.map("map", { zoomControl: false }).setView([16.0, 107.8], 6);
    L.control.zoom({ position: "bottomright" }).addTo(map);

    // Nền bản đồ: nhiều nguồn miễn phí, không cần khoá API. Có nút đổi nền ở góc phải bản đồ.
    // (CARTO đã yêu cầu API key nên không dùng nữa; tile.openstreetmap.org chặn trang không gửi Referer.)
    const osmCredit = "© OpenStreetMap contributors";
    const bases = {
        "Đường phố (Esri)": L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", { maxZoom: 19, attribution: "Tiles © Esri" }),
        "OpenStreetMap Pháp": L.tileLayer("https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png", { maxZoom: 19, subdomains: "abc", attribution: osmCredit + " · OSM France" }),
        "Vệ tinh (Esri)": L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { maxZoom: 19, attribution: "Tiles © Esri" }),
        "OpenStreetMap chuẩn": L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: osmCredit })
    };
    const baseNames = Object.keys(bases);
    let activeBase = baseNames[0], tileErrors = 0;
    bases[activeBase].addTo(map);
    L.control.layers(bases, null, { position: "topright" }).addTo(map);
    map.on("baselayerchange", (e) => { activeBase = e.name; tileErrors = 0; });
    baseNames.forEach((n) => bases[n].on("tileerror", () => {   // nền đang dùng lỗi liên tục -> tự chuyển nền kế tiếp
        if (n !== activeBase || ++tileErrors < 8) return;
        const next = baseNames[(baseNames.indexOf(n) + 1) % baseNames.length];
        map.removeLayer(bases[n]); bases[next].addTo(map); activeBase = next; tileErrors = 0;
        msg(`Nền "${n}" không tải được, đã chuyển sang "${next}".`, true);
    }));

    $("routeForm").addEventListener("submit", (e) => { e.preventDefault(); buildRoute(); });
    $("gpsBtn").addEventListener("click", useMyLocation);
    $("endSearchBtn").addEventListener("click", () => showSuggest("end"));
    $("trackBtn").addEventListener("click", () => (track.on ? stopTracking() : startTracking()));
    $("locBtn").addEventListener("click", () => {            // như Google Maps: bấm 1 lần bật, lạc tâm thì bấm lại để về giữa, bấm nữa để tắt
        if (!track.on) startTracking();
        else if (!track.follow) { track.follow = true; setTrackUI(); if (track.last) map.panTo([track.last.lat, track.last.lon]); }
        else stopTracking();
    });
    $("gpsChip").addEventListener("click", (e) => { if (e.target.id === "useAsStart") useAsStart(); });
    map.on("dragstart", () => { if (track.on && track.follow) { track.follow = false; setTrackUI(); } });
    ["start", "end"].forEach((k) => {
        $(k + "Input").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); showSuggest(k); } });
        $(k + "Input").addEventListener("input", () => { pts[k] = null; });
    });
    document.addEventListener("click", (e) => { if (!e.target.closest(".rt-field")) document.querySelectorAll(".rt-list").forEach((u) => (u.hidden = true)); });

    try {   // khôi phục tuyến đã tạo lần trước
        const saved = JSON.parse(localStorage.getItem("roadwise_route") || "null");
        if (saved && saved.start && saved.end) { choose("start", saved.start, true); choose("end", saved.end, true); buildRoute(); }
    } catch (e) {}
});

/* ---------- thông báo ---------- */
function msg(text, info) {
    const el = $("msgBar");
    el.textContent = text || ""; el.className = "rt-msg" + (info ? " info" : ""); el.hidden = !text;
}

/* ---------- tìm địa điểm (Nominatim) ---------- */
async function geocode(q, near) {
    const wait = 1100 - (Date.now() - lastGeoCall);          // quy định: tối đa 1 yêu cầu / giây
    if (wait > 0) await sleep(wait);
    lastGeoCall = Date.now();
    const p = new URLSearchParams({ format: "jsonv2", q, limit: "5", "accept-language": "vi", countrycodes: "vn" });
    if (near) { const d = 0.25; p.set("viewbox", `${near.lon - d},${near.lat + d},${near.lon + d},${near.lat - d}`); }
    const r = await fetch("https://nominatim.openstreetmap.org/search?" + p);
    if (!r.ok) throw new Error("Không kết nối được dịch vụ tìm địa điểm. Hãy thử lại sau.");
    return (await r.json()).map((x) => ({ name: shortName(x.display_name), lat: +x.lat, lon: +x.lon }));
}
async function reverseGeocode(lat, lon) {
    try {
        const wait = 1100 - (Date.now() - lastGeoCall);
        if (wait > 0) await sleep(wait);
        lastGeoCall = Date.now();
        const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}&accept-language=vi`);
        const j = await r.json();
        return j.display_name ? shortName(j.display_name) : "Vị trí hiện tại";
    } catch (e) { return "Vị trí hiện tại"; }
}

async function showSuggest(kind) {
    const q = $(kind + "Input").value.trim(), ul = $(kind + "List");
    if (q.length < 3) { msg("Hãy nhập ít nhất 3 ký tự để tìm địa điểm.", true); return; }
    msg("");
    ul.innerHTML = '<li class="sg-msg">Đang tìm…</li>'; ul.hidden = false;
    try {
        const res = await geocode(q, kind === "end" ? pts.start : null);
        if (!res.length) { ul.innerHTML = '<li class="sg-msg">Không tìm thấy. Thử thêm tên phường/quận hoặc tỉnh.</li>'; return; }
        ul.innerHTML = "";
        res.forEach((item) => {
            const li = document.createElement("li");
            li.textContent = item.name;
            li.addEventListener("click", () => choose(kind, item));
            ul.appendChild(li);
        });
    } catch (e) { ul.innerHTML = `<li class="sg-msg">${esc(e.message)}</li>`; }
}

function choose(kind, item, silent) {
    pts[kind] = item;
    $(kind + "Input").value = item.name;
    $(kind + "List").hidden = true;
    setPin(kind);
    if (!silent) fitPins();
}

/* ---------- ghim điểm đi / điểm đến ---------- */
function setPin(kind) {
    if (pinMarkers[kind]) map.removeLayer(pinMarkers[kind]);
    const p = pts[kind];
    const html = kind === "start" ? '<div class="rw-end">🏠<span>NHÀ CỦA BẠN</span></div>' : '<div class="rw-end">🏫<span>TRƯỜNG HỌC</span></div>';
    pinMarkers[kind] = L.marker([p.lat, p.lon], { icon: L.divIcon({ className: "", html, iconSize: [42, 42], iconAnchor: [21, 21] }) }).addTo(map);
}
function fitPins() {
    const l = Object.values(pts).filter(Boolean).map((p) => [p.lat, p.lon]);
    if (l.length === 1) map.setView(l[0], 16); else if (l.length === 2) map.fitBounds(l, { padding: [60, 60] });
}

/* ---------- GPS: lấy vị trí hiện tại làm điểm xuất phát ---------- */
function geoError(err) {
    const m = { 1: "Bạn đã từ chối quyền vị trí. Hãy cho phép vị trí cho trang này trong trình duyệt.", 2: "Không xác định được vị trí. Hãy bật GPS/Wi‑Fi.", 3: "Lấy vị trí quá lâu. Hãy thử lại." };
    return m[err.code] || "Không lấy được vị trí.";
}
function useMyLocation() {
    if (!navigator.geolocation) { msg("Trình duyệt này không hỗ trợ định vị GPS."); return; }
    msg("Đang lấy vị trí của bạn…", true);
    navigator.geolocation.getCurrentPosition(async (pos) => {
        const { latitude: lat, longitude: lon } = pos.coords;
        const name = await reverseGeocode(lat, lon);
        choose("start", { name, lat, lon });
        msg("");
    }, (err) => msg(geoError(err) + " (GPS chỉ hoạt động trên HTTPS hoặc localhost)"), { enableHighAccuracy: true, timeout: 15000 });
}

/* ---------- tạo tuyến đường (OSRM) ---------- */
async function fetchRoute(base) {
    const url = `${base}${pts.start.lon},${pts.start.lat};${pts.end.lon},${pts.end.lat}?overview=full&geometries=geojson&steps=true`;
    const r = await fetch(url);
    const j = await r.json();
    if (j.code !== "Ok" || !j.routes || !j.routes.length) throw new Error("Không tìm thấy đường đi giữa hai điểm này.");
    return j.routes[0];
}

async function buildRoute() {
    const btn = $("goBtn");
    btn.disabled = true; btn.textContent = "ĐANG TẠO…"; msg("");
    try {
        for (const k of ["start", "end"]) {
            const q = $(k + "Input").value.trim();
            if (!q) throw new Error(k === "start" ? "Hãy nhập điểm xuất phát hoặc bấm 📍 để dùng vị trí hiện tại." : "Hãy nhập tên trường học.");
            if (!pts[k]) {
                const res = await geocode(q, k === "end" ? pts.start : null);
                if (!res.length) throw new Error(`Không tìm thấy "${q}". Hãy thử gõ rõ hơn (thêm phường/quận, tỉnh).`);
                choose(k, res[0], true);
            }
        }
        const kind = vehicleKind();
        let route;
        try { route = await fetchRoute(kind === "bike" || kind === "ebike" ? OSRM_BIKE : OSRM_CAR); }
        catch (e) { route = await fetchRoute(OSRM_CAR); }        // dự phòng nếu máy chủ xe đạp lỗi

        drawRoute(route);
        hazards = pickHazards(route, pts.end);
        renderHazards(hazards);
        const mins = Math.max(1, Math.round((route.distance / 1000 / SPEEDS[kind]) * 60));
        $("summary").innerHTML = `📏 <b>${fmtDist(route.distance)}</b> · ⏱ khoảng <b>${mins} phút</b> (${VEHICLE_NAMES[kind]})`;
        try { localStorage.setItem("roadwise_route", JSON.stringify(pts)); } catch (e) {}
        markDone("route-created");
    } catch (e) {
        msg(e.message && e.message !== "Failed to fetch" ? e.message : "Không kết nối được máy chủ bản đồ. Hãy kiểm tra Internet.");
    } finally {
        btn.disabled = false; btn.textContent = "TẠO TUYẾN ĐƯỜNG";
    }
}

function drawRoute(route) {
    routeLayers.forEach((l) => map.removeLayer(l)); routeLayers = [];
    routeCoords = route.geometry.coordinates;
    const ll = route.geometry.coordinates.map((c) => [c[1], c[0]]);
    routeLayers.push(L.polyline(ll, { color: "#93b4f8", weight: 14, opacity: 0.55, lineCap: "round" }).addTo(map));
    routeLayers.push(L.polyline(ll, { color: "#2563eb", weight: 5, lineCap: "round", lineJoin: "round" }).addTo(map));
    map.fitBounds(ll, { padding: [60, 60] });
}

function renderHazards(list) {
    hazardMarkers.forEach((m) => map.removeLayer(m)); hazardMarkers = []; alerted.clear();
    const box = $("hazardList"); box.innerHTML = "";
    list.forEach((h) => {
        const icon = L.divIcon({ className: "", html: `<div class="rw-pin" style="background:${h.color}">${String(h.n).padStart(2, "0")}</div>`, iconSize: [30, 30], iconAnchor: [15, 15] });
        hazardMarkers.push(L.marker([h.lat, h.lon], { icon }).addTo(map).on("click", () => focusHazard(h)));
        const card = document.createElement("div");
        card.className = "rt-card";
        card.innerHTML = `<div class="rt-tag" style="color:${h.color}"><i style="background:${h.color}"></i>Điểm ${String(h.n).padStart(2, "0")}</div>
            <h3>${esc(h.title)}</h3><p>${esc(h.desc)}</p>` + (h.road ? `<p class="rt-road">📍 ${esc(h.road)}</p>` : "");
        card.addEventListener("click", () => focusHazard(h));
        box.appendChild(card);
    });
}
function focusHazard(h) { map.flyTo([h.lat, h.lon], 18, { duration: 0.8 }); }

/* ---------- định vị GPS trực tiếp ("Vị trí của tôi") ---------- */
// khoảng cách (m) từ điểm p tới đường đi (danh sách [lon,lat])
function distToRoute(p, coords) {
    const m = 111320, k = Math.cos((p.lat * Math.PI) / 180), px = p.lon * k * m, py = p.lat * m;
    let best = Infinity;
    for (let i = 0; i < coords.length - 1; i++) {
        const ax = coords[i][0] * k * m, ay = coords[i][1] * m, bx = coords[i + 1][0] * k * m, by = coords[i + 1][1] * m;
        const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
        let t = l2 ? ((px - ax) * dx + (py - ay) * dy) / l2 : 0;
        t = Math.max(0, Math.min(1, t));
        best = Math.min(best, Math.hypot(px - (ax + t * dx), py - (ay + t * dy)));
    }
    return best;
}

function setTrackUI() {
    $("locBtn").className = "rt-loc" + (track.on ? (track.follow ? " follow" : " on") : "");
    $("trackBtn").classList.toggle("on", track.on);
    $("trackBtn").textContent = track.on ? "⏹ Dừng theo dõi vị trí" : "📡 Theo dõi vị trí khi đang đi";
}

function startTracking() {
    if (!navigator.geolocation) { msg("Trình duyệt này không hỗ trợ định vị GPS."); return; }
    track.on = true; track.follow = true; track.off = false; let first = true;
    setTrackUI();
    msg("Đang xác định vị trí… hãy bấm “Cho phép” khi trình duyệt hỏi quyền vị trí.", true);
    watchId = navigator.geolocation.watchPosition((pos) => {
        if (first) msg("");
        const c = pos.coords, me = { lat: c.latitude, lon: c.longitude };
        track.last = me;
        if (!meMarker) {
            meMarker = L.marker([me.lat, me.lon], { icon: L.divIcon({ className: "", html: '<div class="rw-me"><i></i></div>', iconSize: [18, 18], iconAnchor: [9, 9] }), zIndexOffset: 1000 }).addTo(map);
            meCircle = L.circle([me.lat, me.lon], { radius: c.accuracy, color: "#2563eb", weight: 1, fillOpacity: 0.1 }).addTo(map);
        } else {
            meMarker.setLatLng([me.lat, me.lon]); meCircle.setLatLng([me.lat, me.lon]).setRadius(c.accuracy);
        }
        const arrow = meMarker.getElement() && meMarker.getElement().querySelector("i");   // mũi tên hướng đi khi đang di chuyển
        if (arrow) {
            const moving = typeof c.heading === "number" && !isNaN(c.heading) && c.speed > 0.5;
            arrow.style.display = moving ? "block" : "none";
            if (moving) arrow.style.transform = `rotate(${c.heading}deg)`;
        }
        if (first) { map.setView([me.lat, me.lon], Math.max(map.getZoom(), 17)); first = false; }
        else if (track.follow) map.panTo([me.lat, me.lon], { animate: true, duration: 0.5 });
        updateChip(me, c);
        checkHazards(me);
    }, (err) => { msg(geoError(err) + " (GPS chỉ hoạt động trên HTTPS hoặc localhost)"); stopTracking(true); },
    { enableHighAccuracy: true, maximumAge: 1000, timeout: 20000 });
}

function stopTracking(keepMsg) {
    if (watchId !== null) navigator.geolocation.clearWatch(watchId);
    watchId = null; track.on = false; track.last = null; track.off = false;
    if (meMarker) { map.removeLayer(meMarker); meMarker = null; }
    if (meCircle) { map.removeLayer(meCircle); meCircle = null; }
    $("gpsChip").hidden = true; $("alertBar").hidden = true;
    if (!keepMsg) msg("");
    setTrackUI();
}

function updateChip(me, c) {
    const chip = $("gpsChip");
    let html = `<b>📡 Vị trí của bạn</b> · sai số ±${Math.round(c.accuracy)} m`;
    let warn = false;
    if (pts.end) {
        const d = haversine(me, pts.end), mins = Math.max(1, Math.round((d / 1000 / SPEEDS[vehicleKind()]) * 60));
        html += `<br>Còn <b>${fmtDist(d)}</b> tới trường (~${mins} phút)`;
    }
    if (routeCoords.length) {
        const off = distToRoute(me, routeCoords);
        if (off > 60) {
            warn = true; html += `<br>⚠️ Bạn đang lệch tuyến khoảng <b>${fmtDist(off)}</b>`;
            if (!track.off) { track.off = true; showAlert("⚠️ Bạn đang đi lệch khỏi tuyến đường đã tạo."); }
        } else if (off < 40) track.off = false;
    }
    html += '<button type="button" id="useAsStart">📍 Đặt làm điểm xuất phát</button>';
    chip.className = "rt-chip" + (warn ? " warn" : ""); chip.innerHTML = html; chip.hidden = false;
}

async function useAsStart() {
    if (!track.last) return;
    const me = track.last;
    msg("Đang lấy địa chỉ tại vị trí của bạn…", true);
    const name = await reverseGeocode(me.lat, me.lon);
    choose("start", { name, lat: me.lat, lon: me.lon }, true);
    msg("Đã đặt điểm xuất phát. Bấm “TẠO TUYẾN ĐƯỜNG” để vẽ lại tuyến từ đây.", true);
}

function showAlert(text) {
    const bar = $("alertBar");
    bar.textContent = text; bar.hidden = false;
    clearTimeout(showAlert.t); showAlert.t = setTimeout(() => (bar.hidden = true), 9000);
}

function checkHazards(me) {
    hazards.forEach((h) => {
        if (!alerted.has(h.n) && haversine(me, h) < HAZARD_RADIUS) {
            alerted.add(h.n);
            showAlert(`⚠️ Sắp tới Điểm ${String(h.n).padStart(2, "0")}: ${h.title}. ${h.desc}.`);
        }
    });
}

/* ---------- tiến độ cho Dashboard (mỗi mục chỉ tính 1 lần) ---------- */
function markDone(id) {
    try {
        const ids = JSON.parse(localStorage.getItem("roadwise_done_ids") || "[]");
        if (!ids.includes(id)) {
            ids.push(id);
            localStorage.setItem("roadwise_done_ids", JSON.stringify(ids));
            localStorage.setItem("roadwise_completed", ids.length);
        }
    } catch (e) {}
}