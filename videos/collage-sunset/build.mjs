#!/usr/bin/env node
/**
 * «Почему закат оранжевый» (16:9, 15 s, no voice, Russian text). Built from examples/dabbawalas.
 *   S1  0-3.3    Collage: 1878 star chart, red sun, sunset engravings, 3D title, the question card.
 *   E   3.3-6.7  Eye dive: Lord Rayleigh in halftone, a pasted eye, dive into the pupil, the pupil is the Sun.
 *   S3  6.7-10.7 Object + callouts: white light, blue scatters more, 1/λ⁴.
 *   S4  10.7-15  Diagram: short path at noon, long path at sunset; blue is lost, orange is left.
 * Facts: en.wikipedia.org «Sunset» and «Rayleigh scattering» (see FACTS.md). Photos: CREDITS.txt.
 *   node build.mjs && hyperframes lint .
 */
import { writeFileSync, existsSync } from "node:fs";
import { CSS, DEFS, HELPERS, FONTS, torn } from "./collage-kit.mjs";

const DUR = 15;
const W = 1920, H = 1080;
const IMG = (n) => `assets/img/${n}`;
const f2 = (x) => (+x).toFixed(3);
const HAS = (n) => existsSync(new URL(`./assets/img/${n}`, import.meta.url));
const STARS = HAS("stars.jpg"), PRISM = HAS("prism.jpg");

// a taped photo: cream border, two strips of tape, B&W print
const photo = (id, src, x, y, w, h, rot, pos = "50% 50%", cap = "") => `
  <div id="${id}" style="position:absolute; left:${x}px; top:${y}px; width:${w}px; padding:16px 16px ${cap ? 54 : 16}px; background:#F4EFE6; transform: rotate(${rot}deg); opacity:0; box-shadow: 0 18px 32px rgba(0,0,0,0.32);">
    <div style="width:${w - 32}px; height:${h}px; background:url(${src}) ${pos} / cover; filter: grayscale(1) contrast(1.15) sepia(0.2);"></div>
    ${cap ? `<div style="position:absolute; left:18px; bottom:10px; font-family:'Caveat',cursive; font-weight:700; font-size:32px; color:#3A3530;">${cap}</div>` : ""}
    <i style="position:absolute; left:-26px; top:-12px; width:130px; height:40px; background:rgba(235,225,190,0.85); transform: rotate(-28deg);"></i>
    <i style="position:absolute; right:-28px; top:-8px; width:130px; height:40px; background:rgba(235,225,190,0.85); transform: rotate(24deg);"></i>
  </div>`;
// a painted sun disk (no photo needed)
const SUNBG = (a, b) => `radial-gradient(circle at 45% 42%, ${a} 0%, ${b} 62%, #8E2A12 100%)`;

// newspaper strips: lines from the Wikipedia article «Sunset», translated
const NEWS = [
  ["Короткие волны, такие как синий и зелёный, рассеиваются сильнее и почти полностью уходят из луча.", 1330, 610, 470, 4],
  ["На закате путь света через атмосферу длиннее, чем днём.", 340, 300, 420, -5],
  ["Закат случается примерно раз в 24 часа — везде, кроме районов у полюсов.", 1010, 34, 450, 3],
];
const XS = [[700, 250], [1440, 600], [380, 980], [1660, 960], [610, 640]];

// eye dive: portrait 1280x1599 shown 1000 px tall; his eye is at (680, 410) in the source
const FS = 1000 / 1599, FX = 900, FY = 40;
const EYE = [Math.round(FX + 680 * FS), Math.round(FY + 410 * FS)];
const EW = 240, EH = 160, ES = 0.12, PUP = [967 * ES, 967 * ES], PR = 260 * ES, ZS = 60;

// S4 geometry: Earth, atmosphere, observer, two suns
const EC = [1180, 1950], ER = 1150, AR = 1310, OBS = [1180, 800];
const SUN_D = [1180, 200], SUN_S = [1760, 786];
const ray = (id, d, color) => `<defs><mask id="${id}m" maskUnits="userSpaceOnUse"><path id="${id}" d="${d}" stroke="#fff" stroke-width="22" fill="none" /></mask></defs><path d="${d}" stroke="${color}" stroke-width="9" stroke-linecap="round" stroke-dasharray="3 16" fill="none" mask="url(#${id}m)" />`;

const SFX = [];
const sfx = (t, f, g) => { SFX.push([+(+t).toFixed(3), f, g]); return ""; };

const html = `<!doctype html>
<html lang="ru" data-resolution="landscape">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=${W}, height=${H}" />
  ${FONTS.replace("https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js", "assets/js/gsap.min.js")}
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@600&family=Caveat:wght@700&family=Playfair+Display:wght@700;900&display=swap" />
  <style>${CSS}
    html, body { width: ${W}px; height: ${H}px; overflow: hidden; background: #1F1D1B; }
    .tag, .sign, .stamp b { font-family: "Oswald", "Archivo Narrow", sans-serif; font-weight: 600; letter-spacing: 0.01em; }
    .tag { font-size: 30px; } .tag.sm { font-size: 23px; }
    .paint { font-family: "Caveat", cursive; font-weight: 700; }
    .xm { position: absolute; opacity: 0; }
  </style>
</head>
<body>
  ${DEFS}
  <div id="root" data-composition-id="main" data-start="0" data-duration="${DUR}" data-width="${W}" data-height="${H}">
    <div id="stage" class="clip" data-start="0" data-duration="${DUR}" data-track-index="0" data-layout-allow-overflow data-layout-allow-overlap data-layout-allow-occlusion>
      <div id="cam" style="position:absolute; inset:0;">

        <!-- ============ S1: sunset collage ============ -->
        <div class="scene" id="s1" style="background:#ECE4D4;">
          ${STARS ? `<img id="s1map" src="${IMG("stars.jpg")}" style="position:absolute; left:-120px; top:-40px; width:2200px; opacity:0.38; mix-blend-mode:multiply; filter: sepia(0.4) contrast(1.1);" alt="" />` : `<div id="s1map"></div>`}
          <div id="s1in" style="position:absolute; inset:0;">
            <div id="grid" style="position:absolute; left:20px; top:60px; width:560px; height:420px; background:#F1ECE0; opacity:0; transform: rotate(-4deg);
                 background-image: linear-gradient(rgba(60,90,140,0.28) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(60,90,140,0.28) 1.5px, transparent 1.5px); background-size: 34px 34px; clip-path:${torn(560, 420, "ltrb", 10, 18)};"></div>
            <div id="sun" style="position:absolute; left:720px; top:230px; width:480px; height:480px; border-radius:50%; background:#D9352B; opacity:0;"></div>
            ${NEWS.map(([txt, x, y, w, r], i) => `<div class="news" id="nw${i}" style="left:${x}px; top:${y}px; width:${w}px; transform: rotate(${r}deg); clip-path:${torn(w, 120, "lr", 8, 14)};">${txt}</div>`).join("")}
            ${XS.map(([x, y], i) => `<svg class="xm" id="xm${i}" style="left:${x}px; top:${y}px;" width="40" height="40"><path d="M6 6 L34 34 M34 6 L6 34" stroke="#D9352B" stroke-width="5" stroke-linecap="round"/></svg>`).join("")}
            ${photo("p_sea", IMG("sunsea.jpg"), 40, 110, 620, 400, -5, "50% 50%", "Закат на море, гравюра")}
            <div class="stamp" id="st1" style="left:560px; top:40px;"><div style="background-image:url(${IMG("claude.jpg")}); background-position: 70% 40%;"></div><b>ЗАКАТ</b></div>
            <div class="stamp" id="st2" style="left:1190px; top:60px;"><div style="background-image:url(${IMG("lighthouse.jpg")}); background-position: 50% 45%;"></div><b>МОРЕ</b></div>
            ${photo("p_fl", IMG("flammarion.jpg"), 1430, 40, 440, 400, 5, "50% 45%")}
            <div id="ttl" class="serif" style="position:absolute; left:0; right:0; top:340px; text-align:center; font-size:190px; line-height:1.1; opacity:0; color:#F4EFE6; -webkit-text-stroke: 9px #141210; paint-order: stroke fill; text-shadow: ${Array.from({ length: 14 }, (_, i) => `${i + 1}px ${i + 1}px 0 #141210`).join(", ")}, 22px 26px 26px rgba(0,0,0,0.38);">Закат</div>
            <div class="tag y" id="ttlT" style="left:822px; top:600px; transform: rotate(-2deg);">примерно раз в 24 часа</div>
            ${photo("p_cl", IMG("claude.jpg"), 80, 560, 520, 330, 4)}
            ${photo("p_lh", IMG("lighthouse.jpg"), 1250, 600, 600, 360, -4, "50% 50%")}
            <div class="sign" id="sign" style="left:760px; top:860px; transform: rotate(-4deg);">НА ЗАПАДЕ</div>
            <div class="sheetw" id="card1w" style="left:470px; top:640px; width:980px; height:250px; opacity:0;">
              <div class="sheet" style="background:#F4EFE6; clip-path:${torn(980, 250, "ltrb", 10, 18)};"></div>
              <div class="serif" style="position:absolute; left:0; right:0; top:40px; text-align:center; font-size:76px; white-space:nowrap;">Почему он оранжевый?</div>
              <div class="tag y sm" id="c1t" style="left:340px; top:170px;">ответ — в самом воздухе</div>
            </div>
          </div>
        </div>

        <!-- ============ E: the eye ============ -->
        <div class="sheetw" id="sEw" style="left:-70px; top:0; width:${W + 70}px; height:${H}px;">
          <div class="sheet" style="clip-path:${torn(W + 70, H, "l", 26, 26)}; overflow:hidden; background: radial-gradient(60% 75% at 62% 40%, #EDE5D3 0%, #CFC5B0 45%, #1A1816 100%);">
            <div id="zE" style="position:absolute; left:70px; top:0; width:${W}px; height:${H}px;">
              <div class="ht" id="faceP" style="left:${FX}px; top:${FY}px; width:${Math.round(1280 * FS)}px; height:${Math.round(1599 * FS)}px; --ht-b:1.05; clip-path:${torn(Math.round(1280 * FS), Math.round(1599 * FS), "ltrb", 14, 20)};"><img src="${IMG("rayleigh.jpg")}" alt="" /></div>
              <div id="eyeW" style="position:absolute; left:${EYE[0] - EW / 2}px; top:${EYE[1] - EH / 2}px; width:${EW}px; height:${EH}px; opacity:0;">
                <div style="position:absolute; inset:-9px; border-radius:50%; background:#D9352B;"></div>
                <div style="position:absolute; inset:-5px; border-radius:50%; background:#F4EFE6;"></div>
                <div style="position:absolute; inset:0; border-radius:50%; overflow:hidden; background:#000;">
                  <img src="${IMG("eye.jpg")}" style="position:absolute; width:${2000 * ES}px; left:${EW / 2 - PUP[0]}px; top:${EH / 2 - PUP[1]}px; filter: grayscale(1) contrast(1.35) brightness(1.05);" alt="" />
                  <div id="psun" style="position:absolute; left:${EW / 2 - PR}px; top:${EH / 2 - PR}px; width:${PR * 2}px; height:${PR * 2}px; border-radius:50%; overflow:hidden; opacity:0; background:${SUNBG("#FFE9A6", "#F08A24")};"></div>
                </div>
              </div>
              <svg width="${W}" height="${H}" style="position:absolute; inset:0; overflow:visible;"><path class="mk" id="eyeMk" d="M ${EYE[0] - 170} ${EYE[1] + 10} C ${EYE[0] - 175} ${EYE[1] - 130}, ${EYE[0] + 175} ${EYE[1] - 135}, ${EYE[0] + 172} ${EYE[1]} C ${EYE[0] + 170} ${EYE[1] + 130}, ${EYE[0] - 150} ${EYE[1] + 135}, ${EYE[0] - 176} ${EYE[1] - 20}" /></svg>
            </div>
            <div class="serif" id="eName" style="position:absolute; left:180px; top:470px; font-size:120px; line-height:0.95; color:#F4EFE6; opacity:0; -webkit-text-stroke: 3px #141210; paint-order: stroke fill;">Лорд<br/>Рэлей.</div>
            <div class="tag y" id="tE1" style="left:186px; top:740px;">1871 · две статьи о цвете неба</div>
            <div class="tag" id="tE2" style="left:186px; top:800px;">John William Strutt</div>
          </div>
        </div>

        <!-- ============ S3: white light ============ -->
        <div class="sheetw" id="s3w" style="left:0; top:-40px; width:${W}px; height:${H + 40}px;">
          <div class="sheet" style="clip-path:${torn(W, H + 40, "t", 24, 26)}; background:#1F1D1B; overflow:hidden;">
            <div class="serif" id="h3a" style="position:absolute; left:80px; top:300px; font-size:88px; color:#F4EFE6; opacity:0; white-space:nowrap;">Свет Солнца —</div>
            <div id="h3bw" style="position:absolute; left:80px; top:440px; opacity:0;">
              <div id="h3hl" style="position:absolute; left:-10px; top:34px; height:80px; width:300px; background:#F2C230; transform-origin:0 50%;"></div>
              <div class="serif" style="position:relative; font-size:88px; color:#141210; padding:0 6px;">белый.</div>
            </div>
            <div class="tag w sm" id="t30" style="left:86px; top:610px;">в нём смешаны все цвета</div>
            <div class="sheetw" id="paperw" style="left:760px; top:110px; width:1100px; height:880px; transform: rotate(-1.5deg);">
              <div class="sheet" style="background:#EFE7D6; clip-path:${torn(1100, 880, "ltrb", 12, 20)}; overflow:hidden;"><div id="rings" style="position:absolute; left:-520px; top:-360px; width:1600px; height:1600px; border-radius:50%; background: repeating-radial-gradient(circle at 50% 50%, #D9352B 0 34px, #EFE7D6 34px 68px); opacity:0.9;"></div></div>
            </div>
            <div id="sunB" style="position:absolute; left:860px; top:330px; width:360px; height:360px; border-radius:50%; opacity:0; background:${SUNBG("#FFF6D8", "#F2C230")}; box-shadow: 0 0 0 10px #F4EFE6, 0 0 0 16px #141210, 0 24px 40px rgba(0,0,0,0.35);"></div>
            <div class="paint" id="pc1" style="left:960px; top:445px; font-size:96px; color:#141210;">λ</div>
            <svg width="${W}" height="${H + 40}" style="position:absolute; inset:0; overflow:visible;">
              <path class="mk" style="stroke:#2F5BB7; stroke-width:12;" id="b1" d="M 1215 470 C 1300 430, 1350 350, 1380 290" />
              <path class="mk" style="stroke:#2F5BB7; stroke-width:12;" id="b2" d="M 1220 520 C 1320 520, 1360 470, 1385 430" />
              <path class="mk" style="stroke:#E8731E; stroke-width:12;" id="o1" d="M 1225 560 C 1300 600, 1350 690, 1390 760" />
              <path class="mk" style="stroke:#F2C230; stroke-width:9;" id="a1" d="M 1390 290 C 1420 270, 1440 262, 1460 258" />
              <path class="mk" style="stroke:#F2C230; stroke-width:9;" id="a2" d="M 1392 430 C 1420 440, 1440 446, 1460 450" />
              <path class="mk" style="stroke:#F2C230; stroke-width:9;" id="a3" d="M 1396 762 C 1420 770, 1440 774, 1460 776" />
            </svg>
            <div class="tag r" id="t31" style="left:1462px; top:230px;">синий — сильнее</div>
            <div class="tag" id="t32" style="left:1462px; top:420px;">зелёный — тоже</div>
            <div class="tag y" id="t33" style="left:1462px; top:745px;">красный — слабее</div>
            <div class="sheetw" id="card3w" style="left:830px; top:830px; width:560px; height:130px; opacity:0;">
              <div class="sheet" style="background:#F4EFE6; clip-path:${torn(560, 130, "ltrb", 8, 16)};"></div>
              <div class="serif" style="position:absolute; left:0; right:0; top:22px; text-align:center; font-size:62px; white-space:nowrap;">рассеяние ∝ 1/λ⁴</div>
            </div>
          </div>
        </div>

        <!-- ============ S4: the long path ============ -->
        <div class="sheetw" id="s4w" style="left:-60px; top:0; width:${W + 180}px; height:${H}px;">
          <div class="sheet" style="clip-path:${torn(W + 180, H, "r", 24, 26)}; background:#E6DCC6; overflow:hidden;">
            ${STARS ? `<img src="${IMG("stars.jpg")}" style="position:absolute; left:200px; top:-200px; width:2000px; opacity:0.14; mix-blend-mode:multiply; filter:grayscale(1);" alt="" />` : ""}
            <div id="dia" style="position:absolute; left:60px; top:0; width:${W}px; height:${H}px;">
              <svg width="${W}" height="${H}" style="position:absolute; inset:0; overflow:visible;">
                <circle id="atm" cx="${EC[0]}" cy="${EC[1]}" r="${AR}" fill="#9FC3E6" opacity="0.75" />
                <circle id="earth" cx="${EC[0]}" cy="${EC[1]}" r="${ER}" fill="#2F5BB7" stroke="#141210" stroke-width="6" />
                <path class="mk" id="chord" style="stroke:#D9352B; stroke-width:7;" d="M ${EC[0] + Math.round(Math.sqrt(AR * AR - (EC[1] - 792) ** 2))} 770 L ${OBS[0]} 770" />
                ${ray("rD", `M ${SUN_D[0]} ${SUN_D[1] + 70} L ${OBS[0]} ${OBS[1] - 16}`, "#C9A100")}
                ${ray("rS", `M ${SUN_S[0] - 80} ${SUN_S[1] + 2} L ${OBS[0] + 16} ${OBS[1] - 4}`, "#E8731E")}
              </svg>
              <div id="sunD" style="position:absolute; left:${SUN_D[0] - 60}px; top:${SUN_D[1] - 60}px; width:120px; height:120px; border-radius:50%; opacity:0; background:${SUNBG("#FFFBEA", "#F6E27A")}; box-shadow: 0 0 0 7px #F4EFE6, 0 0 0 11px #141210;"></div>
              <div id="sunS" style="position:absolute; left:${SUN_S[0] - 70}px; top:${SUN_S[1] - 70}px; width:140px; height:140px; border-radius:50%; opacity:0; background:${SUNBG("#FFFBEA", "#F6E27A")}; box-shadow: 0 0 0 7px #F4EFE6, 0 0 0 11px #141210;"></div>
              <div id="sunS2" style="position:absolute; left:${SUN_S[0] - 70}px; top:${SUN_S[1] - 70}px; width:140px; height:140px; border-radius:50%; opacity:0; background:${SUNBG("#FFD08A", "#E8731E")};"></div>
              <div class="pin" id="pObs" style="left:${OBS[0] - 15}px; top:${OBS[1] - 15}px; background:#F2C230;"></div>
              <div class="tag sm w" id="tObs" style="left:${OBS[0] - 70}px; top:${OBS[1] + 30}px;">ты здесь</div>
              <div class="tag" id="tD" style="left:${OBS[0] + 40}px; top:400px;">днём: путь короткий</div>
              <div class="tag r" id="tS" style="left:1290px; top:670px;">на закате: путь длинный</div>
              <div class="tag w sm" id="tA" style="left:${OBS[0] - 470}px; top:690px;">атмосфера</div>
            </div>
            <div class="sheetw" id="card4w" style="left:150px; top:100px; width:800px; height:300px; opacity:0;">
              <div class="sheet" style="background:#F4EFE6; clip-path:${torn(800, 300, "ltrb", 9, 18)};"></div>
              <div class="serif" style="position:absolute; left:44px; top:40px; font-size:64px; line-height:1.15; white-space:nowrap;">Синий теряется<br/>по дороге.</div>
              <svg width="800" height="300" style="position:absolute; inset:0; overflow:visible;"><path class="mk" id="m4" d="M 40 250 C 230 240, 470 246, 700 236" /></svg>
            </div>
            <div id="h4w" style="position:absolute; left:170px; top:440px; opacity:0;">
              <div id="h4hl" style="position:absolute; left:-12px; top:22px; height:84px; width:970px; background:#E8731E; transform-origin:0 50%;"></div>
              <div class="serif" style="position:relative; font-size:84px; color:#141210; padding:0 6px; white-space:nowrap;">Остаётся оранжевый.</div>
            </div>
            <div class="tag sm" id="t44" style="left:176px; top:580px;">рассеивают частицы мельче 50 нм</div>
          </div>
        </div>

      </div>
      <div id="grain"></div>
      <div id="vig"></div>
    </div>
  </div>
  <script>
    window.__timelines = window.__timelines || {};
    const tl = gsap.timeline({ paused: true });
    ${HELPERS}
    boil(${DUR});

    /* ===== S1 (0 - 3.3) ===== */
    tl.fromTo("#cam", { scale: 1.07 }, { scale: 1, transformOrigin: "960px 540px", duration: 2.6, ease: "power2.out", immediateRender: true }, 0);
    tl.fromTo("#s1map", { x: 0 }, { x: -40, duration: 4.4, ease: "none", immediateRender: true }, 0);
    tl.fromTo("#p_sea", { opacity: 1, x: -900, rotation: -14 }, { opacity: 1, x: 0, rotation: -5, duration: 0.5, ease: sm("back.out(1.4)", 0.5), immediateRender: false }, 0.05); ${sfx(0.05, "paper-slide", 0.9)}
    tl.fromTo("#sun", { opacity: 1, scale: 0 }, { opacity: 1, scale: 1, duration: 0.4, ease: sm("back.out(1.6)", 0.4), immediateRender: false }, 0.18); ${sfx(0.18, "paper-flick", 0.5)}
    tl.fromTo("#sun", { rotation: 0 }, { rotation: 0, scale: 1.08, duration: 3.6, ease: "sine.inOut", immediateRender: false }, 0.6);
    enter("#grid", 0.12, { x: -500, rotation: -14, end: -4 }, 0.4);
    ${[0, 1, 2].map(i => `enter("#nw${i}", ${f2(0.55 + i * 0.22)}, { y: ${i % 2 ? 300 : -300}, rotation: ${i % 2 ? 14 : -14}, end: ${[4, -5, 3][i]} }, 0.36);`).join(" ")}
    ${[0, 1, 2].map(i => sfx(0.55 + i * 0.22, "paper-flick", 0.55)).join("")}
    ${[0, 1, 2, 3, 4].map(i => `pop(".xm#xm${i}", ${f2(1.75 + i * 0.07)}, 45);`).join(" ")}${sfx(1.75, "paper-tap", 0.5)}
    pop("#ttl", 0.3, -3); ${sfx(0.3, "paper-tap", 0.9)}
    tl.fromTo("#p_fl", { opacity: 1, y: -760, rotation: 30 }, { opacity: 1, y: 0, rotation: 5, duration: 0.42, ease: sm("back.out(1.4)", 0.42), immediateRender: false }, 0.45); ${sfx(0.72, "paper-tap", 0.9)}
    pop("#ttlT", 0.62); ${sfx(0.62, "paper-flick", 0.6)}
    tl.fromTo("#p_cl", { opacity: 1, y: 760, rotation: 14 }, { opacity: 1, y: 0, rotation: 4, duration: 0.45, ease: sm("back.out(1.4)", 0.45), immediateRender: false }, 0.75); ${sfx(0.75, "paper-slide", 0.8)}
    tl.fromTo("#p_lh", { opacity: 1, x: 1000, rotation: 6 }, { opacity: 1, x: 0, rotation: -4, duration: 0.45, ease: sm("back.out(1.4)", 0.45), immediateRender: false }, 1.0); ${sfx(1.0, "paper-slide", 0.8)}
    pop("#st1", 1.3, -18); ${sfx(1.3, "paper-flick", 0.7)}
    pop("#st2", 1.45, 16); ${sfx(1.45, "paper-flick", 0.7)}
    tl.fromTo("#sign", { opacity: 0, y: 260, rotation: -4 }, { opacity: 1, y: 0, rotation: -4, duration: 0.35, ease: sm("back.out(1.8)", 0.35), immediateRender: false }, 1.65); ${sfx(1.65, "paper-tap", 0.9)}
    tl.to("#p_cl", { x: -70, rotation: 1, duration: 0.4, ease: sm("power2.inOut", 0.4) }, 2.2);
    tl.to("#p_lh", { x: 70, rotation: -1, duration: 0.4, ease: sm("power2.inOut", 0.4) }, 2.2);
    tl.to("#sign", { y: 260, opacity: 0, rotation: -4, duration: 0.3, ease: sm("power2.in", 0.3) }, 2.2);
    tl.to(["#ttl", "#ttlT"], { y: -40, duration: 0.4, ease: sm("power2.inOut", 0.4) }, 2.2);
    tl.fromTo("#card1w", { opacity: 1, y: 420, rotation: 6 }, { opacity: 1, y: 0, rotation: -1.5, duration: 0.45, ease: sm("back.out(1.3)", 0.45), immediateRender: false }, 2.35); ${sfx(2.35, "paper-slide", 1)}
    pop("#c1t", 2.9, 4); ${sfx(2.9, "paper-flick", 0.6)}
    tl.fromTo("#cam", { scale: 1 }, { scale: 1.03, transformOrigin: "960px 760px", duration: 0.65, ease: "power1.in", immediateRender: false }, 2.6);
    tl.to("#cam", { scale: 1, duration: 0.42, ease: "power3.inOut" }, 3.25);

    /* ===== E (3.25 - 6.7): Rayleigh, the eye, the pupil becomes the Sun ===== */
    tl.fromTo("#sEw", { x: ${W + 120} }, { x: 0, immediateRender: true, duration: 0.42, ease: "power3.inOut" }, 3.25); ${sfx(3.2, "paper-slide", 1)}${sfx(3.2, "whoosh", 0.22)}
    tl.fromTo("#faceP", { y: 760, rotation: 8 }, { y: 0, rotation: 0, duration: 0.45, ease: sm("back.out(1.3)", 0.45), immediateRender: true }, 3.5); ${sfx(3.65, "paper-tap", 0.9)}
    tl.fromTo("#eName", { opacity: 0, x: -80 }, { opacity: 1, x: 0, duration: 0.3, ease: sm("power3.out", 0.3), immediateRender: false }, 3.8); ${sfx(3.8, "paper-slide", 0.7)}
    pop("#tE1", 4.05, -2); ${sfx(4.05, "paper-flick", 0.6)}
    pop("#tE2", 4.3, 2); ${sfx(4.3, "paper-flick", 0.5)}
    tl.fromTo("#zE", { scale: 1 }, { scale: 1.08, transformOrigin: "${EYE[0]}px ${EYE[1]}px", duration: 1.2, ease: "power1.inOut", immediateRender: true }, 3.95);
    tl.fromTo("#eyeW", { opacity: 1, scale: 0, rotation: -25 }, { opacity: 1, scale: 1, rotation: -4, duration: 0.3, ease: sm("back.out(2.2)", 0.3), immediateRender: false }, 4.55); ${sfx(4.55, "paper-tap", 1)}
    draw("#eyeMk", 4.75, 0.32); ${sfx(4.75, "marker", 0.6)}
    tl.to(["#eName", "#tE1", "#tE2"], { opacity: 0, x: -200, duration: 0.3, ease: "power2.in" }, 5.1);
    tl.to("#eyeMk", { opacity: 0, duration: 0.15 }, 5.15);
    tl.fromTo("#zE", { scale: 1.08, x: 0, y: 0 }, { scale: ${ZS}, x: ${960 - EYE[0]}, y: ${540 - EYE[1]}, transformOrigin: "${EYE[0]}px ${EYE[1]}px", duration: 1.6, ease: "expo.in", immediateRender: false }, 5.15); ${sfx(5.1, "riser", 0.9)}
    tl.to("#eyeW", { rotation: 0, duration: 1.2, ease: "power2.in" }, 5.2);
    tl.fromTo("#psun", { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power1.in", immediateRender: false }, 5.85);
    tl.set("#s1", { opacity: 0 }, 3.75);
    tl.set("#sEw", { opacity: 0 }, 7.2);

    /* ===== S3 (6.65 - 10.7): white light, blue scatters ===== */
    tl.fromTo("#s3w", { y: ${H + 100} }, { y: 0, immediateRender: true, duration: 0.42, ease: "power3.inOut" }, 6.65); ${sfx(6.6, "paper-slide", 1.1)}${sfx(6.6, "whoosh", 0.22)}
    tl.fromTo("#paperw", { y: 900, rotation: 6 }, { y: 0, rotation: -1.5, duration: 0.45, ease: sm("back.out(1.2)", 0.45), immediateRender: true }, 6.85);
    tl.fromTo("#rings", { scale: 0.2 }, { scale: 1, duration: 0.6, ease: sm("power3.out", 0.6), immediateRender: true }, 6.95);
    tl.fromTo("#rings", { rotation: 0 }, { rotation: 0, scale: 1.25, duration: 3.2, ease: "none", immediateRender: false }, 7.55);
    tl.fromTo("#sunB", { opacity: 1, y: -900, rotation: -25 }, { opacity: 1, y: 0, rotation: 0, duration: 0.45, ease: sm("back.out(1.4)", 0.45), immediateRender: false }, 7.05); ${sfx(7.35, "paper-tap", 1)}
    pop("#h3a", 7.4, -3); ${sfx(7.4, "paper-tap", 0.8)}
    tl.set("#h3bw", { opacity: 1 }, 7.75);
    tl.fromTo("#h3hl", { scaleX: 0 }, { scaleX: 1, duration: 0.25, ease: "power2.out", immediateRender: true }, 7.75); ${sfx(7.75, "marker", 0.5)}
    pop("#t30", 8.0, -2); ${sfx(8.0, "paper-flick", 0.6)}
    tl.fromTo("#pc1", { opacity: 0, scale: 1.6 }, { opacity: 1, scale: 1, duration: 0.18, ease: "power2.out", immediateRender: false }, 8.15); ${sfx(8.15, "paper-tap", 0.5)}
    ${[["b1", "a1", "t31", 8.35], ["b2", "a2", "t32", 8.95], ["o1", "a3", "t33", 9.55]].map(([b, a, t, at]) => `
    draw("#${b}", ${f2(at)}, 0.3); draw("#${a}", ${f2(at + 0.3)}, 0.16);
    pop("#${t}", ${f2(at + 0.42)}, -2);`).join("")}
    ${[8.35, 8.95, 9.55].map(at => sfx(at, "marker", 0.5) + sfx(at + 0.42, "paper-flick", 0.6)).join("")}
    tl.fromTo("#card3w", { opacity: 1, y: 300, rotation: 6 }, { opacity: 1, y: 0, rotation: -2, duration: 0.4, ease: sm("back.out(1.3)", 0.4), immediateRender: false }, 10.0); ${sfx(10.0, "paper-slide", 0.9)}
    tl.fromTo("#s3w", { scale: 1 }, { scale: 1.035, transformOrigin: "1000px 600px", duration: 3.6, ease: "power1.inOut", immediateRender: false }, 7.1);

    /* ===== S4 (10.65 - 15): the long path ===== */
    tl.fromTo("#s4w", { x: -${W + 260} }, { x: 0, immediateRender: true, duration: 0.42, ease: "power3.inOut" }, 10.65); ${sfx(10.6, "paper-slide", 1.1)}${sfx(10.6, "whoosh", 0.25)}
    tl.set("#s3w", { opacity: 0 }, 11.1);
    tl.fromTo("#dia", { y: 300 }, { y: 0, duration: 0.5, ease: sm("back.out(1.2)", 0.5), immediateRender: true }, 10.85); ${sfx(10.95, "paper-tap", 0.9)}
    pop("#pObs", 11.2); ${sfx(11.2, "pop", 0.8)}
    pop("#tObs", 11.3, -3); ${sfx(11.3, "paper-flick", 0.5)}
    pop("#tA", 11.45, 3); ${sfx(11.45, "paper-flick", 0.5)}
    pop("#sunD", 11.55); ${sfx(11.55, "pop", 0.8)}
    drawRoute("rD", 11.7, 0.45); ${sfx(11.7, "marker", 0.55)}
    pop("#tD", 12.05, -2); ${sfx(12.05, "paper-flick", 0.6)}
    pop("#sunS", 12.3); ${sfx(12.3, "pop", 0.8)}
    drawRoute("rS", 12.45, 0.8); ${sfx(12.45, "marker", 0.6)}
    draw("#chord", 12.6, 0.6);
    tl.fromTo("#sunS2", { opacity: 0 }, { opacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, 12.55);
    pop("#tS", 13.0, 2); ${sfx(13.0, "paper-flick", 0.7)}
    tl.fromTo("#card4w", { opacity: 1, y: -500, rotation: -7 }, { opacity: 1, y: 0, rotation: -2, duration: 0.45, ease: sm("back.out(1.3)", 0.45), immediateRender: false }, 11.0); ${sfx(11.25, "paper-slide", 1)}
    draw("#m4", 13.3, 0.35); ${sfx(13.3, "marker", 0.55)}
    tl.set("#h4w", { opacity: 1 }, 13.55);
    tl.fromTo("#h4hl", { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: "power2.out", immediateRender: true }, 13.55); ${sfx(13.55, "marker", 0.5)}
    pop("#t44", 14.0, -2); ${sfx(14.0, "paper-flick", 0.6)}
    tl.fromTo("#cam", { scale: 1 }, { scale: 1.05, transformOrigin: "900px 600px", duration: 4.2, ease: "power1.inOut", immediateRender: false }, 10.8);

    window.__timelines["main"] = tl;
  </script>
</body>
</html>`;
writeFileSync(new URL("./index.html", import.meta.url), html);
writeFileSync(new URL("./sfx.json", import.meta.url), JSON.stringify(SFX));
console.log("ok", SFX.length, "sound cues", { STARS, PRISM });
