const REFLEX_DURATION = 5;
const TOTAL_ROADWISE_TARGET = 100;

/* scene: 0..4 khớp 5 nhóm <g id="rxSc0..4"> trong reflex.html
   hx: toạ độ x (viewBox) nơi xe va vào vật cản / bắt đầu trơn trượt */
const reflexScenarios = [
    { id: "rx_01", scene: 0, hx: 405, alertText: "⚠️ PHƯƠNG TIỆN PHÍA TRƯỚC PHANH GẤP", situation: "TRƯỜNG HỌC", safeChoice: "SLOW", unsafeSafetyScore: 28,
      safeText: "Bạn đã xử lý tốt tình huống bất ngờ.",
      unsafeText: "Phanh gấp phía trước cần giữ khoảng cách và giảm tốc, không vượt vội." },
    { id: "rx_02", scene: 1, hx: 420, alertText: "⚠️ XE ĐỖ BÊN ĐƯỜNG BẬT ĐÈN BÁO", situation: "CỔNG TRƯỜNG", safeChoice: "SLOW", unsafeSafetyScore: 32,
      safeText: "Giảm tốc giúp bạn kịp tránh nếu cửa xe mở bất ngờ.",
      unsafeText: "Đi sát hoặc vượt nhanh qua xe đang dừng đỗ dễ va chạm mở cửa." },
    { id: "rx_03", scene: 2, hx: 506, alertText: "⚠️ NGƯỜI ĐI BỘ BƯỚC GẦN VẠCH ĐƯỜNG", situation: "GIAO LỘ", safeChoice: "SLOW", unsafeSafetyScore: 25,
      safeText: "Chủ động giảm tốc và nhường đường giúp đảm bảo an toàn.",
      unsafeText: "Không nên cố lách hoặc vượt nhanh khi có người gần vạch sang đường." },
    { id: "rx_04", scene: 3, hx: 436, alertText: "⚠️ MẶT ĐƯỜNG CÓ VŨNG NƯỚC TRƠN", situation: "ĐƯỜNG PHỐ", safeChoice: "SLOW", unsafeSafetyScore: 30,
      safeText: "Giảm tốc từ sớm giữ tay lái ổn định trên mặt đường trơn.",
      unsafeText: "Phanh gấp hoặc tăng ga đột ngột trên mặt ướt dễ trượt bánh." },
    { id: "rx_05", scene: 4, hx: 395, alertText: "⚠️ XE CHẬM PHÍA TRƯỚC TRONG LÀN", situation: "ĐƯỜNG ĐÔNG", safeChoice: "LANE", unsafeSafetyScore: 35,
      safeText: "Quan sát và chuyển làn hợp lý khi đủ khoảng trống an toàn.",
      unsafeText: "Vượt sát ngay khi tầm nhìn phía trước chưa thật sự thông thoáng." }
];

/* ===== Hằng số hoạt ảnh (đơn vị = toạ độ viewBox 808x400) ===== */
const START_X = 236, LANE_Y = 248, LANE_DY = 90, HALF = 35, CRUISE = 22;

let currentIdx = 0, score = 0, correctCount = 0;
let startTimestamp = 0, isResolved = false;
let raf = null, lastT = 0, pendingPanel = null;
// trạng thái cảnh
let mode, mx, my, rot, v, t, laneT, skidT, pedDy, pedTarget, pedSpeed, sideX, sideHit, laneSafe, animDone;

const $ = (id) => document.getElementById(id);
const show = (el, on) => el && el.classList.toggle("rx-hidden", !on);

document.addEventListener("DOMContentLoaded", function () {
    bindChoiceButtons();
    loadScenario(0);
});

function bindChoiceButtons() {
    document.querySelectorAll(".rx-choice-btn").forEach((btn) => {
        btn.addEventListener("click", function () {
            if (isResolved) return;
            resolveDecision(this.getAttribute("data-choice"), this);
        });
    });
}

function loadScenario(index) {
    cancelAnimationFrame(raf);
    currentIdx = index;
    isResolved = false;
    pendingPanel = null;
    const item = reflexScenarios[index];

    $("rxStepCounter").innerText = `${String(index + 1).padStart(2, "0")} / ${String(reflexScenarios.length).padStart(2, "0")}`;
    $("rxAlertBadge").innerText = item.alertText;
    $("rxSituationLabel").innerText = item.situation;
    document.querySelector(".rx-stage-card").classList.remove("state-safe", "state-lane", "state-crash");

    // chỉ hiện đúng 1 cảnh + các phần phụ của cảnh đó
    reflexScenarios.forEach((s) => show($("rxSc" + s.scene), s.scene === item.scene));
    show($("rxZebraL"), item.scene !== 2);          // cảnh người đi bộ có vạch riêng phía trước
    show($("rxPedHint"), true);
    show($("rxSide"), item.scene === 4);            // xe làn bên chỉ có sẵn ở cảnh xe chậm
    show($("rxBoom"), false);

    mode = "run"; mx = START_X; my = LANE_Y; rot = 0; v = CRUISE; t = 0;
    laneT = 0; skidT = 0; pedDy = 0; pedTarget = 0; pedSpeed = 0; sideX = 560; sideHit = 0; laneSafe = false; animDone = false;

    document.querySelectorAll(".rx-choice-btn").forEach((btn) => {
        btn.disabled = false;
        btn.classList.remove("is-correct", "is-wrong");
    });
    show($("rxIdlePanel"), true);
    const out = $("rxOutcomePanel");
    show(out, false);
    out.innerHTML = "";
    $("rxHelperNote").innerText = "Quan sát nhanh. Bình tĩnh. Chọn phương án an toàn.";

    startTimestamp = performance.now();
    lastT = startTimestamp;
    raf = requestAnimationFrame(tick);
}

/* ===== VÒNG LẶP: đồng hồ 5 giây + chuyển động xe ===== */
function tick(now) {
    const dt = Math.min((now - lastT) / 1000, 0.05);
    lastT = now;
    t += dt;

    if (!isResolved) {
        const left = Math.max(0, REFLEX_DURATION - (now - startTimestamp) / 1000);
        $("rxTimerText").innerText = "0" + Math.ceil(left);
        const pct = (left / REFLEX_DURATION) * 100;
        $("rxTimerRing").style.background = `conic-gradient(#3b82f6 0% ${pct}%, #1e293b ${pct}% 100%)`;
        if (left <= 0) { resolveDecision(null, null); }
    }
    stepScene(dt);
    drawScene();
    raf = requestAnimationFrame(tick);
}

function stepScene(dt) {
    const item = reflexScenarios[currentIdx];
    const puddle = item.scene === 3;

    // người đi bộ (cảnh 3): đứng nhấp nhô trước khi chọn, sau đó băng qua / bước ra giữa làn
    if (item.scene === 2) {
        pedDy = mode === "run" ? 3 * Math.sin(t * 5)
              : pedDy + Math.sign(pedTarget - pedDy) * Math.min(Math.abs(pedTarget - pedDy), pedSpeed * dt);
    }
    // xe làn bên (cảnh 5) chạy xa dần sau khi chọn
    if (item.scene === 4 && isResolved) sideX += 45 * dt;

    if (mode === "run") {
        mx += CRUISE * dt;
    } else if (mode === "brake") {
        v *= Math.exp(-3 * dt); mx += v * dt;
        if (v < 1) endAnim(450);
    } else if (mode === "go") {
        v = Math.min(v + 45 * dt, 95); mx += v * dt;
        if (item.scene === 1) my = Math.max(LANE_Y - 12, my - 24 * dt);   // vượt sát xe đỗ
        if (mx + HALF >= item.hx) { puddle ? startSkid() : crash(item.hx - 24); }
    } else if (mode === "lane") {
        laneT += dt;
        const p = Math.min(1, laneT / 0.7), e = p * p * (3 - 2 * p);
        my = LANE_Y + LANE_DY * e;
        rot = 8 * Math.sin(Math.PI * p);
        if (laneSafe) {                                     // chuyển làn an toàn: vượt qua xe chậm
            mx += 100 * dt;
            if (laneT >= 2.2) { mode = "coast"; v = 100; endAnim(500); }
        } else {                                            // chuyển làn vội: xe phía sau lao tới
            mx += 40 * dt;
            if (!sideHit) sideHit = mx + 40 * (1 - laneT) - HALF - 118;
            sideX = sideHit - 330 * Math.max(0, 1 - laneT);
            if (laneT >= 1) crash(mx - HALF - 10);
        }
    } else if (mode === "coast") {
        v *= Math.exp(-2.5 * dt); mx += v * dt;
    } else if (mode === "skid") {
        skidT += dt;
        v *= Math.exp(-1.8 * dt); mx += v * dt;
        const k = Math.min(1, skidT / 0.8);
        rot = 55 * k; my = LANE_Y + 26 * k;
        if (skidT >= 1.2) endAnim(200);
    }
}

function startSkid() {
    mode = "skid"; skidT = 0;
    const b = $("rxBoom");
    b.textContent = "💦"; b.setAttribute("x", mx + 10); b.setAttribute("y", LANE_Y + 52);
    show(b, true);
}

function crash(bx) {
    if (mode === "crashed") return;
    mode = "crashed";
    const b = $("rxBoom");
    b.textContent = "💥"; b.setAttribute("x", bx); b.setAttribute("y", my + 14);
    show(b, true);
    document.querySelector(".rx-stage-card").classList.add("state-crash");
    endAnim(700);
}

function endAnim(delay) {
    if (animDone) return;
    animDone = true;
    if (mode === "brake") mode = "stopped";
    setTimeout(() => { if (pendingPanel) pendingPanel(); }, delay);
}

function drawScene() {
    $("rxMoto").setAttribute("transform", `translate(${mx.toFixed(1)} ${my.toFixed(1)}) rotate(${rot.toFixed(1)})`);
    $("rxPed").setAttribute("transform", `translate(0 ${pedDy.toFixed(1)})`);
    $("rxSide").setAttribute("transform", `translate(${sideX.toFixed(1)} 0)`);
    const moving = mode === "run" || mode === "go" || mode === "lane" || ((mode === "brake" || mode === "coast") && v >= 4) || (mode === "skid" && v > 6);
    $("rxSceneSvg").classList.toggle("rx-paused", !moving);
}

/* ===== Đồng hồ điểm phản xạ (giữ nguyên logic cũ) ===== */
function calculateReactionPoints(isCorrect, elapsedSec) {
    if (!isCorrect) {
        return {
            totalEarned: 0,
            basePoints: 0,
            speedBonus: 0,
            dynamicSafety: 25
        };
    }

    const basePoints = 10;
    let speedBonus = 0;

    if (elapsedSec <= 1.5) {
        speedBonus = 10;
    } else if (elapsedSec <= 2.5) {
        speedBonus = 7;
    } else if (elapsedSec <= 3.8) {
        speedBonus = 5;
    } else {
        speedBonus = 2;
    }

    const clampedSec = Math.min(REFLEX_DURATION, Math.max(0.2, elapsedSec));
    const speedRatio = (REFLEX_DURATION - clampedSec) / REFLEX_DURATION;
    const dynamicSafety = Math.min(100, Math.max(72, Math.round(72 + speedRatio * 28)));

    return {
        totalEarned: basePoints + speedBonus,
        basePoints,
        speedBonus,
        dynamicSafety
    };
}


function resolveDecision(selectedChoice, clickedBtn) {
    if (isResolved) return;
    isResolved = true;

    const rawElapsed = (performance.now() - startTimestamp) / 1000;
    const elapsedSec = selectedChoice === null
        ? REFLEX_DURATION
        : Number(Math.min(REFLEX_DURATION, Math.max(0.2, rawElapsed)).toFixed(1));

    const item = reflexScenarios[currentIdx];
    const isCorrect = selectedChoice === item.safeChoice;
    const stageCard = document.querySelector(".rx-stage-card");
    const alertElem = $("rxAlertBadge");

    document.querySelectorAll(".rx-choice-btn").forEach((btn) => {
        btn.disabled = true;
        if (btn.getAttribute("data-choice") === item.safeChoice) btn.classList.add("is-correct");
    });

    // ----- chọn chuyển động cho xe máy theo lựa chọn -----
    v = CRUISE;
    if (selectedChoice === "SLOW") {
        mode = "brake";
        stageCard.classList.add("state-safe");
        alertElem.innerText = "✓ XE ĐANG GIẢM TỐC";
    } else if (selectedChoice === "LANE") {
        stageCard.classList.add("state-lane");
        alertElem.innerText = "↔ XE ĐANG CHUYỂN LÀN";
        laneSafe = isCorrect;
        if (item.scene === 3) { startSkid(); }              // bẻ lái gấp trên mặt ướt -> trượt
        else { mode = "lane"; laneT = 0; if (!laneSafe) show($("rxSide"), true); }
    } else {
        mode = "go";
        alertElem.innerText = selectedChoice === "OVERTAKE" ? "⚡ XE ĐANG VƯỢT NGAY" : "⏱ HẾT 5 GIÂY PHẢN XẠ";
    }
    // người đi bộ: xe dừng -> băng qua hết đường; xe lao tới -> đứng giữa làn
    pedTarget = selectedChoice === "SLOW" ? 142 : 45;
    pedSpeed = selectedChoice === "SLOW" ? 40 : 70;
    show($("rxPedHint"), false);

    const calc = calculateReactionPoints(isCorrect, elapsedSec);
    let safetyVal = calc.dynamicSafety;

    if (isCorrect) {
        if (clickedBtn) clickedBtn.classList.add("is-correct");
        score += calc.totalEarned;
        correctCount += 1;
        $("rxScore").innerText = score;
        syncProgress(item.id);
    } else {
        if (clickedBtn) clickedBtn.classList.add("is-wrong");
        safetyVal = typeof item.unsafeSafetyScore === "number" ? item.unsafeSafetyScore : 25;
    }

    // bảng kết quả hiện sau khi xe chạy xong hoạt ảnh
    pendingPanel = () => renderOutcomePanel(isCorrect, selectedChoice === null, elapsedSec, calc.totalEarned, calc.speedBonus, safetyVal, item);
}

function renderOutcomePanel(isCorrect, isTimeout, elapsedSec, earnedPoints, speedBonus, safetyVal, item) {
    const idlePanel = document.getElementById("rxIdlePanel");
    if (idlePanel) idlePanel.classList.add("rx-hidden");

    const outcomePanel = document.getElementById("rxOutcomePanel");
    if (!outcomePanel) return;
    outcomePanel.classList.remove("rx-hidden");

    const statusText = isCorrect ? "An toàn" : (isTimeout ? "Hết giờ" : "Rủi ro cao");
    const stateClass = isCorrect ? "" : "danger";
    const headline = isCorrect
        ? `+${earnedPoints} điểm (gồm +${speedBonus} điểm thưởng tốc độ)`
        : (isTimeout ? "Quá thời gian 5 giây • +0 điểm" : "Phản ứng chưa an toàn • +0 điểm");

    const hasNext = currentIdx < reflexScenarios.length - 1;
    const nextAction = hasNext ? `loadScenario(${currentIdx + 1})` : `showReflexSummary()`;
    const nextLabel = hasNext ? "TIẾP TỤC →" : "XEM KẾT QUẢ →";

    outcomePanel.innerHTML = `
        <div class="rx-time-readout">⚡ Phản xạ: ${elapsedSec} giây</div>
        <div class="rx-time-sub">${headline}</div>

        <div class="rx-safety-row">
            <span class="rx-safety-label ${stateClass}">${statusText}: ${safetyVal}/100</span>
        </div>
        <div class="rx-safety-track">
            <div class="rx-safety-fill ${stateClass}" style="width: ${safetyVal}%;"></div>
        </div>

        <p class="rx-outcome-desc">${item.safeText} ${isCorrect ? "" : item.unsafeText}</p>

        <button type="button" class="rx-next-btn" onclick="${nextAction}">${nextLabel}</button>
        <button type="button" class="rx-secondary-btn" onclick="loadScenario(${currentIdx})">Thử lại tình huống này</button>
    `;
}

function showReflexSummary() {
    cancelAnimationFrame(raf);
    const total = reflexScenarios.length;
    const accuracy = Math.round((correctCount / total) * 100);

    const idlePanel = document.getElementById("rxIdlePanel");
    if (idlePanel) idlePanel.classList.add("rx-hidden");

    const outcomePanel = document.getElementById("rxOutcomePanel");
    if (!outcomePanel) return;
    outcomePanel.classList.remove("rx-hidden");

    outcomePanel.innerHTML = `
        <div class="rx-time-readout">🏆 Hoàn thành lượt phản xạ</div>
        <div class="rx-time-sub">Tổng kết ${total} tình huống 5 giây</div>

        <p class="rx-outcome-desc">
            • Số câu đúng: <strong>${correctCount} / ${total}</strong><br>
            • Tỷ lệ chính xác: <strong>${accuracy}%</strong><br>
            • Tổng điểm: <strong>${score} điểm</strong>
        </p>

        <button type="button" class="rx-next-btn" onclick="restartReflex()">Luyện lại từ đầu</button>
        <button type="button" class="rx-secondary-btn" onclick="window.location.href='dashboard.html'">Về Dashboard</button>
    `;
}

function restartReflex() {
    score = 0;
    correctCount = 0;
    const scoreElem = document.getElementById("rxScore");
    if (scoreElem) scoreElem.innerText = "0";
    loadScenario(0);
}

function syncProgress(itemId) {
    let doneIds = [];
    try {
        doneIds = JSON.parse(localStorage.getItem("roadwise_done_ids") || "[]");
        if (!Array.isArray(doneIds)) doneIds = [];
    } catch (e) {
        doneIds = [];
    }

    if (!doneIds.includes(itemId) && doneIds.length < TOTAL_ROADWISE_TARGET) {
        doneIds.push(itemId);
        localStorage.setItem("roadwise_done_ids", JSON.stringify(doneIds));
        localStorage.setItem("roadwise_completed", doneIds.length);
    }
}