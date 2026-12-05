/**
 * 現場システム 3アプリ共通マスター ＆ 共通描画エンジン（GenbaMamezuShared）
 */
(function(global) {
  'use strict';

  const STYLE_DEFS = {
    dimExtStyles: [
      { id: 'tick_short',  label: '① 建築斜線＋短補助線' },
      { id: 'tick_long',   label: '② 建築斜線＋長補助線' },
      { id: 'arrow_out',   label: '③ 外向き黒矢印＋補助線' },
      { id: 'arrow_in',    label: '④ 内向き黒矢印＋補助線' },
      { id: 'open_arrow',  label: '⑤ 白抜き矢印＋補助線' },
      { id: 'dot_ext',     label: '⑥ 黒丸点＋補助線' },
      { id: 'circle_open', label: '⑦ 白丸＋補助線' },
      { id: 'bar_ext',     label: '⑧ 垂直止線＋延長補助線' },
      { id: 'center_ext',  label: '⑨ 一点鎖線基準補助線' },
      { id: 'none_ext',    label: '⑩ 補助線なし（線のみ）' }
    ],
    textBoxStyles: [
      { id: 'none',    label: '枠線なし（白フチ文字）' },
      { id: 'solid',   label: '① 実線枠（白背景）' },
      { id: 'double',  label: '② 二重線枠' },
      { id: 'dashed',  label: '③ 破線枠' },
      { id: 'dotted',  label: '④ 点線枠' },
      { id: 'pill',    label: '⑤ 角丸カプセル枠' },
      { id: 'cloud',   label: '⑥ もこもこ雲枠' },
      { id: 'zigzag',  label: '⑦ ギザギザ集中線枠' },
      { id: 'callout', label: '⑧ 吹き出し枠' },
      { id: 'bracket', label: '⑨ 四隅カギ括弧枠' },
      { id: 'badge',   label: '⑩ ベタ塗り反転ラベル' }
    ],
    hatchPatterns: [
      { id: 'diag45',     label: '① 45°右上がり斜線' },
      { id: 'diag135',    label: '② 135°左上がり斜線' },
      { id: 'cross',      label: '③ クロス網目 (45×135)' },
      { id: 'grid',       label: '④ 正方格子メッシュ' },
      { id: 'horiz',      label: '⑤ 水平平行線（水面/盛土）' },
      { id: 'vert',       label: '⑥ 垂直平行線（壁/柱）' },
      { id: 'dots',       label: '⑦ ドット点描（砂/モルタル）' },
      { id: 'concrete',   label: '⑧ コンクリート（砕石＋点）' },
      { id: 'brick',      label: '⑨ レンガ・ブロック積み' },
      { id: 'insulation', label: '⑩ 断熱材（連続波ジグザグ）' },
      { id: 'gravel',     label: '⑪ 砕石・割栗石（三角礫）' },
      { id: 'wood',       label: '⑫ 木材・合板（木目年輪）' }
    ],
    lineStyles: [
      { id: 'solid',        label: '① 実線 ━━' },
      { id: 'double',       label: '② 二重線 ══（壁・管路）' },
      { id: 'triple',       label: '③ 三重線 ☰（複合壁）' },
      { id: 'wavy',         label: '④ 波線 〰️（省略・水面）' },
      { id: 'zigzag',       label: '⑤ ギザギザ線 ⚡（破断）' },
      { id: 'scallop',      label: '⑥ もこもこ雲線 ☁️' },
      { id: 'thick_thin',   label: '⑦ 太細複合線 ▬─' },
      { id: 'rail',         label: '⑧ 線路・目盛り線 ╪╪' },
      { id: 'dashed',       label: '⑨ 破線 ╌╌（隠れ線）' },
      { id: 'dashdot',      label: '⑩ 一点鎖線 ╍╍（通り芯）' },
      { id: 'dashdot2',     label: '⑪ 二点鎖線 ╍··╍（敷地境界）' },
      { id: 'pipe_water',   label: '⑫ 給水管線 ━W━' },
      { id: 'pipe_drain',   label: '⑬ 排水管線 ╌D╌' },
      { id: 'elec_wire',    label: '⑭ 電気配線・雷線 ━⚡━' },
      { id: 'weld_fillet',  label: '⑮ 隅肉溶接連続線 ▲▲▲' },
      { id: 'earth_ground', label: '⑯ 地盤・GL線 〒〒〒' },
      { id: 'fence_x',      label: '⑰ 仮囲い・柵線 ×━×' },
      { id: 'arrow_flow',   label: '⑱ 方向矢印連続線 ➤━➤' }
    ],
    dashPatterns: [
      { id: 'none',           label: '破線指定: 線種に従う',       mult: null },
      { id: 'dash_s',         label: '01. 細かめ破線',            mult: [1.6, 1.2] },
      { id: 'dash_m',         label: '02. 標準破線',              mult: [3.5, 2.2] },
      { id: 'dash_l',         label: '03. 長め破線',              mult: [6.5, 3.0] },
      { id: 'dash_xl',        label: '04. 超長破線',              mult: [10.5, 4.0] },
      { id: 'dot_s',          label: '05. 細密点線',              mult: [0.6, 1.4] },
      { id: 'dot_m',          label: '06. 標準点線',              mult: [0.9, 2.5] },
      { id: 'dot_l',          label: '07. 間隔広め点線',          mult: [1.0, 4.5] },
      { id: 'dashdot1',       label: '08. 一点鎖線（標準）',      mult: [5.5, 1.6, 0.8, 1.6] },
      { id: 'dashdot1_l',     label: '09. 一点鎖線（通り芯）',    mult: [9.0, 2.0, 1.0, 2.0] },
      { id: 'dashdot2',       label: '10. 二点鎖線（標準）',      mult: [5.5, 1.4, 0.8, 1.4, 0.8, 1.4] },
      { id: 'dashdot2_l',     label: '11. 二点鎖線（敷地境界）',  mult: [9.0, 1.8, 1.0, 1.8, 1.0, 1.8] },
      { id: 'dashdot3',       label: '12. 三点鎖線',              mult: [5.5, 1.3, 0.7, 1.3, 0.7, 1.3, 0.7, 1.3] },
      { id: 'long_short',     label: '13. 長短交互破線',          mult: [6.5, 1.8, 2.5, 1.8] },
      { id: 'double_dash',    label: '14. 二連破線',              mult: [3.0, 1.2, 3.0, 3.8] },
      { id: 'sparse_dash',    label: '15. まばら破線',            mult: [2.5, 5.5] },
      { id: 'axis_xl',        label: '16. 通り芯専用（極長一点）', mult: [13.0, 2.2, 1.0, 2.2] },
      { id: 'boundary_xl',    label: '17. 境界専用（極長二点）',   mult: [13.0, 2.0, 1.0, 2.0, 1.0, 2.0] },
      { id: 'demolish_eq',    label: '18. 既存撤去線（均等破線）', mult: [4.5, 4.5] },
      { id: 'hidden_dense',   label: '19. 隠れ線・埋設（密破線）', mult: [2.2, 1.8] },
      { id: 'plan_long',      label: '20. 仮設・計画線（長破線）', mult: [8.0, 1.5] }
    ],
    arrowTypes: [
      { id: 'none',         label: 'なし' },
      { id: 'filled',       label: '① ▶ 黒三角矢印' },
      { id: 'open',         label: '② ▷ 白三角矢印' },
      { id: 'sharp',        label: '③ ＞ 鋭角矢印' },
      { id: 'stealth',      label: '④ ➤ ステルス矢印' },
      { id: 'harpoon',      label: '⑤ ⇀ 片羽根矢印' },
      { id: 'double_arrow', label: '⑥ ⏩ 二重矢印' },
      { id: 'circle',       label: '⑦ ● 黒丸' },
      { id: 'open_circle',  label: '⑧ ○ 白丸' },
      { id: 'square',       label: '⑨ ■ 黒四角' },
      { id: 'diamond',      label: '⑩ ◆ ひし形' },
      { id: 'arch_tick',    label: '⑪ ／ 建築斜線' },
      { id: 'bar',          label: '⑫ ｜ 垂直止線' }
    ]
  };

  const PRESETS_120 = [
    { key: 'blank', cat: 'struct', name: '⬜ 01. 白紙クリア', desc: 'キャンバスを真っ白にリセット' },
    { key: 'plan', cat: 'struct', name: '➕ 02. 通り芯平面図', desc: 'X/Y通り芯と躯体矩形ベース' },
    { key: 'section', cat: 'struct', name: '🏗️ 03. 基礎・地中梁断面図', desc: '地中梁断面＋ハッチング＋引出線' },
    { key: 'footing', cat: 'struct', name: '🧱 04. 独立フーチング基礎断面', desc: '割栗石・捨てコン・ベース筋断面' },
    { key: 'rebar', cat: 'struct', name: '🔩 05. 鉄筋配筋断面（かぶり厚）', desc: '主筋・帯筋・かぶり厚40mm表記' },
    { key: 'opening', cat: 'finish', name: '🚧 26. 開口部・手すり養生計画', desc: '床開口部のバツ印と養生指示' },
    { key: 'sleeve', cat: 'finish', name: '⭕ 27. 貫通スリーブ納まり', desc: '梁貫通スリーブ位置と径表示' },
    { key: 'stair', cat: 'finish', name: '🪜 28. 階段・段差断面図', desc: '蹴上180・踏面260寸法の階段断面' },
    { key: 'piping', cat: 'mep', name: '🔧 51. 給水・排水管 系統ルート', desc: '給水管VP25・排水管VU75ルート図' },
    { key: 'scaffold', cat: 'civil', name: '🦺 75. 外部足場・壁つなぎ安全図', desc: '外部枠組足場・壁つなぎ・親綱' }
  ];

  function getMamezuPresetCounts() {
    const counts = { all: PRESETS_120.length, struct: 0, finish: 0, mep: 0, civil: 0 };
    PRESETS_120.forEach(item => { if (item && typeof counts[item.cat] === 'number') counts[item.cat]++; });
    return counts;
  }

  function buildPresetObjects120(key) {
    if (!key || key === 'blank') return [];
    const c = '#0f172a', r = '#dc2626', b = '#2563eb', gy = '#64748b';
    const L = (x1, y1, x2, y2, col = c, sw = 4, ls = 'solid', a1 = 'none', a2 = 'none') => ({
      type: 'line', x1, y1, x2, y2, color: col, strokeWidth: sw, lineStyle: ls, dashPattern: 'none', arrowStart: a1, arrowEnd: a2, opacity: 100
    });
    const R = (x, y, w, h, col = c, sw = 4, ls = 'solid', fillTint = false) => ({
      type: 'rect', x, y, w, h, color: col, strokeWidth: sw, lineStyle: ls, dashPattern: 'none', fillTint, opacity: 100
    });
    const C = (x, y, w, h, col = b, sw = 4, fillTint = true) => ({
      type: 'circle', x, y, w, h, color: col, strokeWidth: sw, lineStyle: 'solid', dashPattern: 'none', fillTint, opacity: 100
    });
    const H = (x, y, w, h, pat = 'diag45', col = gy) => ({
      type: 'hatch', x, y, w, h, color: col, strokeWidth: 2, lineStyle: 'solid', dashPattern: 'none', hatchPattern: pat, opacity: 100
    });
    const LD = (x1, y1, x2, y2, text, col = r, a1 = 'filled', a2 = 'none') => ({
      type: 'leader', x1, y1, x2, y2, text, color: col, textColor: '', fontSize: 21, strokeWidth: 3.5, lineStyle: 'solid', dashPattern: 'none', arrowStart: a1, arrowEnd: a2, opacity: 100
    });
    const T = (x, y, text, col = c, fontSize = 24, boxStyle = 'none') => ({
      type: 'text', x, y, text, color: col, fontSize, textBoxStyle: boxStyle, opacity: 100
    });
    const CL = (x, y, w, h, col = r) => ({
      type: 'cloud', x, y, w, h, color: col, strokeWidth: 3.5, lineStyle: 'solid', dashPattern: 'none', fillTint: false, opacity: 100
    });

    const map = {
      plan: [L(120, 280, 840, 280, b, 3, 'dashdot'), L(480, 60, 480, 500, b, 3, 'dashdot'), R(280, 150, 400, 260, c, 4), T(128, 268, 'Y1通り', b, 24), T(492, 88, 'X3通り', b, 24)],
      section: [R(220, 300, 520, 130, c, 4), R(390, 130, 180, 170, c, 4), H(224, 304, 512, 122, 'diag45', gy), LD(480, 220, 650, 120, '地中梁 450×800', r)],
      footing: [R(240, 340, 480, 90, c, 4), R(410, 140, 140, 200, c, 4), H(220, 430, 520, 45, 'concrete', gy), H(220, 475, 520, 45, 'gravel', gy), LD(320, 450, 140, 380, '捨てコン t=50', b)],
      rebar: [R(260, 100, 440, 360, c, 4), R(310, 150, 340, 260, r, 4), C(315, 155, 22, 22, r), C(623, 155, 22, 22, r), C(315, 383, 22, 22, r), C(623, 383, 22, 22, r), LD(285, 280, 150, 210, 'かぶり厚 40mm以上', b)],
      opening: [R(280, 140, 400, 280, c, 4), L(280, 140, 680, 420, r, 3.5, 'dashed'), L(680, 140, 280, 420, r, 3.5, 'dashed'), T(395, 290, '床開口養生', r, 28), CL(260, 120, 440, 320, r)],
      sleeve: [R(180, 120, 600, 320, c, 4), C(410, 210, 140, 140, b, 4, true), LD(480, 280, 650, 170, '貫通スリーブ φ100', r)],
      stair: [L(160, 440, 320, 440, c, 4), L(320, 440, 320, 350, c, 4), L(320, 350, 460, 350, c, 4), L(460, 350, 460, 260, c, 4), L(460, 260, 600, 260, c, 4), LD(460, 305, 610, 380, '蹴上180 / 踏面260', r)],
      piping: [L(140, 250, 450, 250, b, 4.5, 'pipe_water', 'circle', 'filled'), L(450, 320, 810, 320, r, 4.5, 'pipe_drain', 'none', 'filled'), T(190, 228, '給水管 VP25', b, 24), T(510, 298, '排水管 VU75', r, 24)],
      scaffold: [R(340, 100, 380, 370, c, 4), L(240, 80, 240, 470, b, 4), L(170, 80, 170, 470, b, 4), L(170, 200, 340, 200, r, 4), L(170, 340, 340, 340, r, 4), LD(240, 200, 50, 140, '壁つなぎ・親綱確認', r)]
    };
    return Array.isArray(map[key]) ? map[key] : [R(240, 140, 480, 280, c, 4), LD(480, 280, 660, 140, '施工確認箇所', r)];
  }

  function hexToRgba(hex, alpha = 0.14) {
    const clean = String(hex || '#dc2626').replace('#', '');
    if (clean.length !== 6) return `rgba(220,38,38,${alpha})`;
    return `rgba(${parseInt(clean.slice(0, 2), 16)},${parseInt(clean.slice(2, 4), 16)},${parseInt(clean.slice(4, 6), 16)},${alpha})`;
  }

  function getDashArrayForObject(obj, sw) {
    if (obj.dashPattern && obj.dashPattern !== 'none') {
      const found = (STYLE_DEFS.dashPatterns || []).find(d => d.id === obj.dashPattern);
      if (found && Array.isArray(found.mult)) return found.mult.map(m => m * sw);
    }
    if (obj.lineStyle === 'dashed') return [sw * 3.5, sw * 2.2];
    if (obj.lineStyle === 'dashdot') return [sw * 5.5, sw * 1.6, sw * 0.8, sw * 1.6];
    if (obj.lineStyle === 'dashdot2') return [sw * 5.5, sw * 1.4, sw * 0.8, sw * 1.4, sw * 0.8, sw * 1.4];
    return [];
  }

  function getArrowTrimOffset(type, sw) {
    if (!type || type === 'none' || type === 'arch_tick' || type === 'bar') return 0;
    const s = Math.max(11, sw * 3.2);
    return type === 'filled' ? s * 0.65 : (type === 'open' ? s * 0.95 : s * 0.4);
  }

  function drawArrowMarker(ctx, type, x, y, ang, col, sw) {
    if (!type || type === 'none') return;
    const s = Math.max(11, sw * 3.2);
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = Math.max(1.8, sw * 0.85); ctx.setLineDash([]);
    if (type === 'filled') { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-s, -s * 0.48); ctx.lineTo(-s, s * 0.48); ctx.closePath(); ctx.fill(); }
    else if (type === 'circle') { ctx.beginPath(); ctx.arc(0, 0, s * 0.36, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }

  function drawStyledSegment(ctx, x1, y1, x2, y2, obj) {
    const col = obj.color || '#dc2626', sw = obj.strokeWidth || 3.5, ls = obj.lineStyle || 'solid';
    const ang = Math.atan2(y2 - y1, x2 - x1), len = Math.hypot(x2 - x1, y2 - y1);
    if (len < 1) return;
    const ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux;
    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = sw;
    ctx.setLineDash(getDashArrayForObject(obj, sw));

    if (ls === 'double') {
      const g = Math.max(3, sw * 1.1); ctx.lineWidth = Math.max(1.5, sw * 0.65);
      ctx.beginPath(); ctx.moveTo(x1 + nx * g, y1 + ny * g); ctx.lineTo(x2 + nx * g, y2 + ny * g); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x1 - nx * g, y1 - ny * g); ctx.lineTo(x2 - nx * g, y2 - ny * g); ctx.stroke();
    } else if (ls === 'fence_x') {
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]);
      const r = Math.max(5, sw * 1.4);
      for (let d = 18; d < len - 14; d += 36) {
        const px = x1 + ux * d, py = y1 + uy * d;
        ctx.beginPath(); ctx.moveTo(px - r, py - r); ctx.lineTo(px + r, py + r); ctx.moveTo(px + r, py - r); ctx.lineTo(px - r, py + r); ctx.stroke();
      }
    } else if (ls === 'arrow_flow') {
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]);
      for (let d = 28; d < len - 18; d += 56) drawArrowMarker(ctx, 'filled', x1 + ux * d, y1 + uy * d, ang, col, Math.max(2.5, sw * 0.8));
    } else {
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }
    ctx.setLineDash([]);
  }

  function drawHatchArea(ctx, o) {
    const col = o.color || '#dc2626', pat = o.hatchPattern || 'diag45', x = o.x, y = o.y, w = o.w, h = o.h;
    ctx.save(); ctx.fillStyle = hexToRgba(col, 0.08); ctx.fillRect(x, y, w, h);
    ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 1.6;
    const sp = 14;
    if (pat === 'diag45' || pat === 'cross') { for (let d = -h; d < w + h; d += sp) { ctx.beginPath(); ctx.moveTo(x + d, y + h); ctx.lineTo(x + d + h, y); ctx.stroke(); } }
    if (pat === 'diag135' || pat === 'cross') { for (let d = -h; d < w + h; d += sp) { ctx.beginPath(); ctx.moveTo(x + d, y); ctx.lineTo(x + d + h, y + h); ctx.stroke(); } }
    if (pat === 'grid' || pat === 'horiz') { for (let gy = y; gy <= y + h; gy += sp) { ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke(); } }
    if (pat === 'grid' || pat === 'vert') { for (let gx = x; gx <= x + w; gx += sp) { ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke(); } }
    if (pat === 'dots' || pat === 'concrete') {
      for (let gx = x + 7; gx < x + w; gx += sp) {
        for (let gy = y + 7; gy < y + h; gy += sp) { ctx.beginPath(); ctx.arc(gx, gy, 1.6, 0, Math.PI * 2); ctx.fill(); }
      }
    }
    if (pat === 'gravel') {
      for (let gx = x + 6; gx < x + w; gx += 18) {
        for (let gy = y + 6; gy < y + h; gy += 16) { ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + 8, gy + 3); ctx.lineTo(gx + 3, gy + 9); ctx.closePath(); ctx.stroke(); }
      }
    }
    ctx.restore(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h);
  }

  global.GenbaMamezuShared = {
    VERSION: '2026.12.05-pro-v2',
    BRIDGE_STORAGE_KEY: 'genba_shared_mamezu_bridge_v1',
    STYLE_DEFS,
    PRESETS: PRESETS_120,
    getPresetCounts: getMamezuPresetCounts,
    buildPresetObjects: buildPresetObjects120,
    Renderer: { hexToRgba, getDashArrayForObject, getArrowTrimOffset, drawArrowMarker, drawStyledSegment, drawHatchArea }
  };
  global.MAMEZU_STYLE_DEFS = STYLE_DEFS;
  global.MAMEZU_PRESETS_120 = PRESETS_120;
  global.MAMEZU_PRESETS_100 = PRESETS_120;
  global.getMamezuPresetCounts = getMamezuPresetCounts;
  global.buildPresetObjects100 = buildPresetObjects120;
  global.buildPresetObjects120 = buildPresetObjects120;
})(typeof window !== 'undefined' ? window : globalThis);