/**
 * 現場システム 3アプリ共通マスター ＆ 共通描画エンジン（GenbaMamezuShared）
 */
(function(global) {
  'use strict';

  const STYLE_DEFS = {
    dimExtStyles: [
      { id: 'arrow_in',       label: '① ▶◀ 内向き黒三角' },
      { id: 'arrow_out',      label: '② ◀▶ 外向き黒三角' },
      { id: 'open_in',        label: '③ ▷◁ 内向き白抜き' },
      { id: 'open_out',       label: '④ ◁▷ 外向き白抜き' },
      { id: 'sharp_in',       label: '⑤ ＞＜ 内向き鋭角' },
      { id: 'sharp_out',      label: '⑥ ＜＞ 外向き鋭角' },
      { id: 'stealth_in',     label: '⑦ ➤◀ ステルス内向' },
      { id: 'double_in',      label: '⑧ ⏩⏪ 二重進行' },
      { id: 'tick_45',        label: '⑨ ／ 建築斜線45°' },
      { id: 'tick_135',       label: '⑩ ＼ 逆建築斜線' },
      { id: 'cross_x',        label: '⑪ × 交差バツ印' },
      { id: 'dot_filled',     label: '⑫ ● 黒丸点' },
      { id: 'circle_open',    label: '⑬ ○ 白丸点' },
      { id: 'bullseye',       label: '⑭ ◉ 二重丸' },
      { id: 'square_filled',  label: '⑮ ■ 黒四角' },
      { id: 'square_open',    label: '⑯ □ 白四角' },
      { id: 'diamond_filled', label: '⑰ ◆ 黒ひし形' },
      { id: 'diamond_open',   label: '⑱ ◇ 白ひし形' },
      { id: 'wall_stop',      label: '⑲ ｜ 垂直太止線' },
      { id: 'pierce_ext',     label: '⑳ ⇸ 境界突き抜け' }
    ],
    dimGuideStyles: [
      { id: 'short',  label: '補助線:短' },
      { id: 'long',   label: '補助線:長' },
      { id: 'center', label: '一点鎖線' },
      { id: 'dashed', label: '破線補助' },
      { id: 'none',   label: '補助線なし' }
    ],
    textBoxStyles: [
      { id: 'none',       label: '枠線なし（白フチ文字）' },
      { id: 'solid',      label: '① 実線枠（白背景）' },
      { id: 'double',     label: '② 二重線枠' },
      { id: 'dashed',     label: '③ 破線枠' },
      { id: 'dotted',     label: '④ 点線枠' },
      { id: 'pill',       label: '⑤ 角丸カプセル枠' },
      { id: 'cloud',      label: '⑥ もこもこ雲枠' },
      { id: 'zigzag',     label: '⑦ ギザギザ集中線枠' },
      { id: 'callout',    label: '⑧ 吹き出し枠' },
      { id: 'bracket',    label: '⑨ 四隅カギ括弧枠' },
      { id: 'badge',      label: '⑩ ベタ塗り反転帯' },
      { id: 'arrow_head', label: '⑪ ↦ 矢印見出し枠 ⇥' },
      { id: 'sumi_box',   label: '⑫ 【 隅付き括弧枠 】' },
      { id: 'stop_band',  label: '⑬ 🛑 STOP警告帯' }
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

  // ==================== 1.5. 共通表（テーブル）テンプレート8種 ====================
  const TABLE_TEMPLATES = {
    basic_3x3: {
      name: '01. 標準 3×3 確認表',
      rows: 3, cols: 3, w: 300, h: 120,
      headerBgColor: '#e2e8f0', headerColBgColor: '', tableBgColor: '#ffffff', tableTextColor: '#0f172a', tableBorderColor: '#0f172a',
      cells: [['項目', '基準値', '実測・確認'], ['かぶり厚', '40mm以上', ''], ['配筋ピッチ', '@200', '']]
    },
    rebar_list: {
      name: '02. 配筋・鉄筋リスト (合計=SUM付)',
      rows: 5, cols: 4, w: 360, h: 185,
      headerBgColor: '#dbeafe', headerColBgColor: '', tableBgColor: '#ffffff', tableTextColor: '#0f172a', tableBorderColor: '#1e3a8a',
      cells: [
        ['部位・符号', '鉄筋径', '本数', '長さ(m)'],
        ['上端主筋', 'D16', '4', '4.5'],
        ['下端主筋', 'D16', '4', '4.5'],
        ['あばら筋', 'D10', '22', '1.8'],
        ['合計', '-', '=SUM(C2:C4)', '=SUM(D2:D4)']
      ]
    },
    dekigata: {
      name: '03. 出来形管理・実測比較 (差計算付)',
      rows: 5, cols: 4, w: 380, h: 185,
      headerBgColor: '#dcfce7', headerColBgColor: '', tableBgColor: '#ffffff', tableTextColor: '#0f172a', tableBorderColor: '#14532d',
      cells: [
        ['測定項目', '設計値(mm)', '実測値(mm)', '差(実-設)'],
        ['基礎幅 B', '1200', '1204', '=C2-B2'],
        ['基礎高 H', '600', '598', '=C3-B3'],
        ['天端レベル', '0', '+2', '=C4-B4'],
        ['平均差', '-', '-', '=AVERAGE(D2:D4)']
      ]
    },
    material_calc: {
      name: '04. 資材数量・金額拾い出し表',
      rows: 5, cols: 4, w: 380, h: 185,
      headerBgColor: '#fef3c7', headerColBgColor: '', tableBgColor: '#ffffff', tableTextColor: '#0f172a', tableBorderColor: '#78350f',
      cells: [
        ['資材・部材名', '数量', '単価', '金額'],
        ['単管パイプ 3m', '12', '1500', '=B2*C2'],
        ['直交クランプ', '24', '250', '=B3*C3'],
        ['足場板 4m', '6', '2800', '=B4*C4'],
        ['合計金額', '=SUM(B2:B4)', '-', '=SUM(D2:D4)']
      ]
    },
    ky_check: {
      name: '05. KY危険予知・安全点検表',
      rows: 4, cols: 3, w: 420, h: 165,
      headerBgColor: '#fee2e2', headerColBgColor: '', tableBgColor: '#ffffff', tableTextColor: '#0f172a', tableBorderColor: '#991b1b',
      cells: [
        ['作業内容', '予想される危険', '安全対策・確認'],
        ['開口部周辺作業', '踏み抜き・墜落', '手すり・養生フタ固定'],
        ['重機旋回作業', '接触・挟まれ', '誘導員配置・立入禁止'],
        ['資材揚重・運搬', '荷崩れ・腰痛', '介錯ロープ・2人運搬']
      ]
    },
    schedule: {
      name: '06. 工程・作業手順タイムテーブル',
      rows: 4, cols: 3, w: 390, h: 160,
      headerBgColor: '#e0e7ff', headerColBgColor: '', tableBgColor: '#ffffff', tableTextColor: '#0f172a', tableBorderColor: '#312e81',
      cells: [
        ['時間帯', '作業工程', '使用重機・確認'],
        ['08:00〜10:00', '墨出し・資材搬入', 'ラフタークレーン'],
        ['10:00〜15:00', '配筋・型枠組立', 'かぶり厚・スペーサー'],
        ['15:00〜17:00', '自主検査・片付け', 'チェックリスト確認']
      ]
    },
    spec_2col: {
      name: '07. 2列 仕様・諸元スペック表 (左見出し)',
      rows: 5, cols: 2, w: 320, h: 180,
      headerBgColor: '#334155', headerColBgColor: '#f1f5f9', tableBgColor: '#ffffff', tableTextColor: '#0f172a', tableBorderColor: '#334155',
      cellStyles: { '0_0': { text: '#ffffff' }, '0_1': { text: '#ffffff' } },
      cells: [
        ['仕様項目', '設計条件・規格'],
        ['コンクリート強度', 'Fc24 (呼び強度27)'],
        ['スランプ / 骨材', '18cm / 20mm'],
        ['使用鉄筋種別', 'SD295A / SD345'],
        ['最小かぶり厚', '土に接する部分 60mm']
      ]
    },
    blackboard: {
      name: '08. 工事写真黒板・管理ラベル',
      rows: 4, cols: 2, w: 300, h: 155,
      headerBgColor: '#065f46', headerColBgColor: '#ecfdf5', tableBgColor: '#ffffff', tableTextColor: '#0f172a', tableBorderColor: '#064e3b',
      cellStyles: { '0_0': { text: '#ffffff' }, '0_1': { text: '#ffffff' } },
      cells: [
        ['工事名', '〇〇新築工事'],
        ['工種', '基礎配筋・型枠工'],
        ['測点・部位', 'X1-Y2 独立基礎 F1'],
        ['確認事項', '主筋径・ピッチ・かぶり厚']
      ]
    }
  };

  const VARIATION_TAGS = [
    '（標準仕様）', '（改修・リニューアル仕様）', '（狭小・制約部納まり）', '（耐震・補強仕様）',
    '（寒冷地・断熱強化仕様）', '（防火区画対応仕様）', '（バリアフリー対応）', '（高耐久・重防食仕様）',
    '（施工前確認チェック図）', '（自主検査・写真管理用）', '（是正・手直し指示用）', '（KY危険予知・安全確認用）',
    '（断面詳細・寸法確認）'
  ];

  // 1,000種類の略図カタログを自動構築（blank 1種 + 8カテゴリ×125種 = 1,001種 → ちょうど1,000種に調整）
  const PRESETS_1000 = [
    { key: 'blank', cat: 'foundation', name: '⬜ 0000. 白紙クリア（リセット）', desc: 'キャンバスを真っ白にリセットします', shape: 'blank', note: '' }
  ];

  let seqNo = 1;
  PRESET_CATEGORIES_8.forEach(catObj => {
    const seeds = BASE_PRESET_SEEDS[catObj.id] || [];
    for (let i = 0; i < 125; i++) {
      if (PRESETS_1000.length >= 1000) break;
      const seed = seeds[i % seeds.length];
      const vIdx = Math.floor(i / seeds.length);
      const vTag = vIdx === 0 ? '' : VARIATION_TAGS[vIdx % VARIATION_TAGS.length];
      const numStr = String(seqNo++).padStart(4, '0');
      PRESETS_1000.push({
        key: `p1000_${numStr}`,
        cat: catObj.id,
        name: `${numStr}. ${seed.t}${vTag}`,
        desc: `${catObj.label}｜${seed.d}`,
        shape: seed.shape,
        note: `${seed.t}${vTag}\n${seed.note}`
      });
    }
  });

  function getMamezuPresetCounts() {
    const counts = { all: PRESETS_1000.length };
    PRESET_CATEGORIES_8.forEach(c => { counts[c.id] = 0; });
    PRESETS_1000.forEach(item => {
      if (item && typeof counts[item.cat] === 'number') counts[item.cat]++;
    });
    return counts;
  }

  function buildPresetObjects1000(key) {
    if (!key || key === 'blank') return [];
    const meta = PRESETS_1000.find(p => p.key === key);
    const shape = meta ? meta.shape : 'section';
    const labelMain = meta ? meta.name.replace(/^\d+\.\s*/, '') : '施工確認箇所';
    const subNote = meta && meta.note ? meta.note.split('\n')[1] || '寸法・納まり確認' : '寸法・納まり確認';

    const c = '#0f172a', r = '#dc2626', b = '#2563eb', g = '#059669', gy = '#64748b';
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
    const LD = (x1, y1, x2, y2, text, col = r) => ({
      type: 'leader', x1, y1, x2, y2, text, color: col, textColor: '', fontSize: 20, strokeWidth: 3.5, lineStyle: 'solid', dashPattern: 'none', arrowStart: 'filled', arrowEnd: 'none', opacity: 100
    });
    const T = (x, y, text, col = c, fontSize = 22, boxStyle = 'solid') => ({
      type: 'text', x, y, text, color: col, fontSize, textBoxStyle: boxStyle, opacity: 100
    });
    const CL = (x, y, w, h, col = r) => ({
      type: 'cloud', x, y, w, h, color: col, strokeWidth: 3.5, lineStyle: 'solid', dashPattern: 'none', fillTint: false, opacity: 100
    });

    if (shape === 'plan') {
      return [
        L(120, 280, 840, 280, b, 3, 'dashdot'),
        L(480, 60, 480, 500, b, 3, 'dashdot'),
        R(280, 150, 400, 260, c, 4),
        T(40, 42, labelMain, c, 20, 'solid'),
        LD(560, 240, 690, 120, subNote, r)
      ];
    }
    if (shape === 'footing') {
      return [
        R(240, 320, 480, 95, c, 4),
        R(410, 130, 140, 190, c, 4),
        H(220, 415, 520, 42, 'concrete', gy),
        H(220, 457, 520, 45, 'gravel', gy),
        T(40, 42, labelMain, c, 20, 'solid'),
        LD(550, 250, 680, 150, subNote, r)
      ];
    }
    if (shape === 'mat') {
      return [
        R(180, 320, 600, 110, c, 4),
        R(410, 170, 140, 150, c, 4),
        L(200, 345, 760, 345, r, 3.5),
        L(200, 405, 760, 405, b, 3.5),
        T(40, 42, labelMain, c, 20, 'solid'),
        LD(600, 345, 700, 210, subNote, r)
      ];
    }
    if (shape === 'pile') {
      return [
        R(240, 130, 480, 170, c, 4),
        R(380, 300, 200, 190, gy, 4, 'solid', true),
        L(415, 165, 415, 360, r, 4.5),
        L(545, 165, 545, 360, r, 4.5),
        T(40, 42, labelMain, c, 20, 'solid'),
        LD(545, 240, 680, 150, subNote, r)
      ];
    }
    if (shape === 'rebar') {
      return [
        R(260, 110, 440, 350, c, 4),
        R(310, 160, 340, 250, r, 4),
        C(315, 165, 22, 22, r), C(623, 165, 22, 22, r),
        C(315, 383, 22, 22, r), C(623, 383, 22, 22, r),
        T(40, 42, labelMain, c, 20, 'solid'),
        LD(285, 280, 130, 210, subNote, b)
      ];
    }
    if (shape === 'opening') {
      return [
        R(280, 140, 400, 280, c, 4),
        L(280, 140, 680, 420, r, 3.5, 'dashed'),
        L(680, 140, 280, 420, r, 3.5, 'dashed'),
        CL(260, 120, 440, 320, r),
        T(40, 42, labelMain, c, 20, 'solid'),
        LD(620, 200, 710, 120, subNote, r)
      ];
    }
    if (shape === 'sleeve') {
      return [
        R(180, 130, 600, 310, c, 4),
        C(410, 215, 140, 140, b, 4, true),
        T(40, 42, labelMain, c, 20, 'solid'),
        LD(535, 255, 670, 160, subNote, r)
      ];
    }
    if (shape === 'stair') {
      return [
        L(160, 440, 320, 440, c, 4), L(320, 440, 320, 350, c, 4),
        L(320, 350, 460, 350, c, 4), L(460, 350, 460, 260, c, 4),
        L(460, 260, 600, 260, c, 4),
        T(40, 42, labelMain, c, 20, 'solid'),
        LD(460, 305, 620, 380, subNote, r)
      ];
    }
    if (shape === 'piping') {
      return [
        L(140, 240, 460, 240, b, 4.5, 'pipe_water', 'circle', 'filled'),
        L(460, 320, 810, 320, r, 4.5, 'pipe_drain', 'none', 'filled'),
        T(40, 42, labelMain, c, 20, 'solid'),
        LD(540, 320, 660, 210, subNote, r)
      ];
    }
    if (shape === 'scaffold') {
      return [
        R(340, 110, 380, 360, c, 4),
        L(240, 90, 240, 470, b, 4), L(170, 90, 170, 470, b, 4),
        L(170, 200, 340, 200, r, 4), L(170, 340, 340, 340, r, 4),
        T(40, 42, labelMain, c, 20, 'solid'),
        LD(240, 200, 60, 140, subNote, r)
      ];
    }
    return [
      R(220, 290, 520, 130, c, 4),
      R(390, 130, 180, 160, c, 4),
      H(224, 294, 512, 122, 'diag45', gy),
      T(40, 42, labelMain, c, 20, 'solid'),
      LD(480, 220, 660, 130, subNote, r)
    ];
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
    VERSION: '2026.12.05-pro-1000-v2',
    BRIDGE_STORAGE_KEY: 'genba_shared_mamezu_bridge_v1',
    MY_PRESETS_STORAGE_KEY: 'mamezu_studio_my_presets_v1',
    CUSTOM_TABLE_TPL_KEY: 'mamezu_studio_custom_table_tpl_v1',
    STYLE_DEFS,
    TABLE_TEMPLATES,
    PRESET_CATEGORIES: PRESET_CATEGORIES_8,
    PRESETS: PRESETS_1000,
    getPresetCounts: getMamezuPresetCounts,
    buildPresetObjects: buildPresetObjects1000,
    Renderer: { hexToRgba, getDashArrayForObject, getArrowTrimOffset, drawArrowMarker, drawStyledSegment, drawHatchArea }
  };
  global.MAMEZU_STYLE_DEFS = STYLE_DEFS;
  global.MAMEZU_TABLE_TEMPLATES = TABLE_TEMPLATES;
  global.MAMEZU_PRESETS_1000 = PRESETS_1000;
  global.MAMEZU_PRESETS_120 = PRESETS_1000;
  global.MAMEZU_PRESETS_100 = PRESETS_1000;
  global.getMamezuPresetCounts = getMamezuPresetCounts;
  global.buildPresetObjects1000 = buildPresetObjects1000;
  global.buildPresetObjects100 = buildPresetObjects1000;
  global.buildPresetObjects120 = buildPresetObjects1000;
})(typeof window !== 'undefined' ? window : globalThis);