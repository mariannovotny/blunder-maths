// Inspector Blunder's Maths Lab — 8 Procedural KS2 SATs & PMC Reasoning Generators
// Each generator supports tier: "core" (KS2 Core), "gd" (Greater Depth), "pmc" (PMC Brain-Twister)
// Every single problem is generated with exact verified answers, SVG/HTML visual diagrams,
// Trap Radar nudges, and crystal-clear step-by-step worked solutions.

(function (global) {
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  const TOPICS = [
    { id: "algebra", name: "Algebra Scales", emoji: "⚖️", badgeId: "algebra-boss" },
    { id: "angles", name: "Laser Angles", emoji: "📐", badgeId: "angle-laser" },
    { id: "coordinates", name: "4-Quadrant Grid", emoji: "🗺️", badgeId: "coord-ace" },
    { id: "geometry", name: "Area & Perimeter", emoji: "🧱", badgeId: null },
    { id: "fractions", name: "Fractions & Ratio", emoji: "🍕", badgeId: null },
    { id: "data", name: "Timetables & Mean", emoji: "🚌", badgeId: null },
    { id: "blunder", name: "Spot the Blunder", emoji: "🕵️", badgeId: "blunder-sniper" },
    { id: "pmc", name: "Brain-Twister", emoji: "🧠", badgeId: "pmc-genius" }
  ];

  // =========================================================
  // 1. ALGEBRA BALANCE SCALES (KS2 Paper 3 & PMC Simultaneous)
  // =========================================================
  function renderBalanceScaleSvg(leftLabel, rightLabel, scaleTitle) {
    return `
      <svg viewBox="0 0 320 118" class="diagram-svg scale-svg" aria-label="Balanced scale">
        <text x="160" y="16" text-anchor="middle" class="svg-caption">${scaleTitle}</text>
        <!-- Fulcrum -->
        <polygon points="160,64 143,106 177,106" fill="#f59e0b" stroke="#292524" stroke-width="3" stroke-linejoin="round"/>
        <rect x="128" y="106" width="64" height="8" rx="4" fill="#78350f"/>
        <!-- Beam -->
        <line x1="42" y1="64" x2="278" y2="64" stroke="#292524" stroke-width="6" stroke-linecap="round"/>
        <circle cx="160" cy="64" r="6" fill="#fef08a" stroke="#292524" stroke-width="3"/>
        <!-- Left Pan -->
        <rect x="20" y="28" width="118" height="34" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>
        <text x="79" y="51" text-anchor="middle" class="svg-scale-txt">${leftLabel}</text>
        <!-- Right Pan -->
        <rect x="182" y="28" width="118" height="34" rx="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5"/>
        <text x="241" y="51" text-anchor="middle" class="svg-scale-txt">${rightLabel}</text>
      </svg>
    `;
  }

  function genAlgebra(tier) {
    const items = [
      { emoji: "🐔", name: "Rubber Chicken" },
      { emoji: "🐸", name: "Disco Frog" },
      { emoji: "🦆", name: "Wizard Duck" }
    ];
    const snacks = [
      { emoji: "🍪", name: "Giant Biscuit" },
      { emoji: "🧁", name: "Turbo Cupcake" },
      { emoji: "🧀", name: "Posh Cheese" }
    ];
    const A = pick(items);
    const B = pick(snacks);

    if (tier === "core") {
      const val = randInt(4, 15);
      const mult = randInt(2, 4);
      const extra = randInt(5, 19);
      const total = mult * val + extra;
      const icons = A.emoji.repeat(mult);
      return {
        topic: "algebra",
        tier,
        inputType: "number",
        unit: "g",
        title: "⚖️ Goblin Algebra Scale",
        prompt: `The scale is perfectly balanced! Every ${A.name} (${A.emoji}) has the exact same mass. What is the mass of ONE ${A.name} in grams?`,
        visualHtml: renderBalanceScaleSvg(`${icons} + ${extra}g`, `${total}g`, "BALANCED SCALE"),
        answer: val,
        trapNudge: `First take ${extra}g off BOTH sides of the scale so only the ${A.emoji}s remain — then divide!`,
        steps: [
          `Take ${extra}g off both sides: ${total} − ${extra} = ${total - extra}g.`,
          `So ${mult} ${A.name}s weigh ${total - extra}g.`,
          `Divide by ${mult}: ${total - extra} ÷ ${mult} = ${val}g.`
        ]
      };
    }

    if (tier === "gd") {
      const aVal = randInt(6, 18);
      let bVal = randInt(5, 17);
      if (bVal === aVal) bVal += 3;
      const s1 = 2 * aVal + bVal;
      const s2 = aVal + bVal;
      const askB = Math.random() < 0.45;
      return {
        topic: "algebra",
        tier,
        inputType: "number",
        unit: "g",
        title: "⚖️ Twin-Scale Mystery",
        prompt: askB
          ? `Both scales are perfectly balanced! Find the mass of ONE ${B.name} (${B.emoji}) in grams.`
          : `Both scales are perfectly balanced! Find the mass of ONE ${A.name} (${A.emoji}) in grams.`,
        visualHtml:
          `<div class="twin-scales">` +
          renderBalanceScaleSvg(`${A.emoji} ${A.emoji} ${B.emoji}`, `${s1}g`, "SCALE 1") +
          renderBalanceScaleSvg(`${A.emoji} ${B.emoji}`, `${s2}g`, "SCALE 2") +
          `</div>`,
        answer: askB ? bVal : aVal,
        trapNudge: `Compare Scale 1 and Scale 2! Scale 1 has just ONE extra ${A.emoji} — subtract the two totals first!`,
        steps: askB
          ? [
              `Compare the scales: Scale 1 has one extra ${A.emoji} compared to Scale 2.`,
              `So 1 ${A.emoji} = ${s1} − ${s2} = ${aVal}g.`,
              `Plug into Scale 2: ${aVal} + ${B.emoji} = ${s2}, so 1 ${B.emoji} = ${s2} − ${aVal} = ${bVal}g.`
            ]
          : [
              `Compare Scale 1 (${A.emoji}${A.emoji}${B.emoji}) and Scale 2 (${A.emoji}${B.emoji}).`,
              `The ONLY difference is one extra ${A.emoji}!`,
              `Subtract the totals: ${s1} − ${s2} = ${aVal}g.`
            ]
      };
    }

    // PMC stretch: 2A + B = s1, A + 2B = s2 -> find A + B (elegant PMC shortcut!)
    const aVal = randInt(7, 21);
    let bVal = randInt(6, 20);
    if (bVal === aVal) bVal += 4;
    const s1 = 2 * aVal + bVal;
    const s2 = aVal + 2 * bVal;
    const ans = aVal + bVal;
    return {
      topic: "algebra",
      tier,
      inputType: "number",
      unit: "g",
      title: "⚖️ Twin-Scale Shortcut",
      prompt: `Both scales balance perfectly. What is the combined mass of ONE ${A.name} + ONE ${B.name} (${A.emoji} + ${B.emoji}) in grams?`,
      visualHtml:
        `<div class="twin-scales">` +
        renderBalanceScaleSvg(`${A.emoji} ${A.emoji} ${B.emoji}`, `${s1}g`, "SCALE 1") +
        renderBalanceScaleSvg(`${A.emoji} ${B.emoji} ${B.emoji}`, `${s2}g`, "SCALE 2") +
        `</div>`,
      answer: ans,
      trapNudge: `Clever Trick: What happens if you ADD Scale 1 and Scale 2 together? Count how many ${A.emoji}s and ${B.emoji}s you get!`,
      steps: [
        `Add both scales together: (${A.emoji}${A.emoji}${B.emoji}) + (${A.emoji}${B.emoji}${B.emoji}) = 3${A.emoji} + 3${B.emoji}.`,
        `Total mass on the right: ${s1} + ${s2} = ${s1 + s2}g.`,
        `Divide by 3 to get 1${A.emoji} + 1${B.emoji}: ${s1 + s2} ÷ 3 = ${ans}g!`
      ]
    };
  }

  // =========================================================
  // 2. LASER-CAT ANGLES ("NOT DRAWN TO SCALE!")
  // =========================================================
  function genAngles(tier) {
    if (tier === "core") {
      // Straight line (180 deg) with two given angles
      const a = randInt(28, 72);
      const b = randInt(34, 74);
      const x = 180 - a - b;
      const svg = `
        <svg viewBox="0 0 340 165" class="diagram-svg" aria-label="Angles on a straight line">
          <text x="170" y="18" text-anchor="middle" class="svg-warn">⚠️ NOT DRAWN TO SCALE (Blunder drew it with his elbows!)</text>
          <line x1="25" y1="138" x2="315" y2="138" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
          <!-- Rays -->
          <line x1="170" y1="138" x2="72" y2="48" stroke="#ef4444" stroke-width="3.5" stroke-dasharray="6 4"/>
          <line x1="170" y1="138" x2="255" y2="45" stroke="#ef4444" stroke-width="3.5"/>
          <circle cx="170" cy="138" r="5" fill="#1e293b"/>
          <!-- Arcs -->
          <path d="M126 138 A44 44 0 0 1 138 108" fill="none" stroke="#3b82f6" stroke-width="3"/>
          <path d="M138 108 A44 44 0 0 1 198 104" fill="none" stroke="#16a34a" stroke-width="3"/>
          <path d="M198 104 A44 44 0 0 1 214 138" fill="none" stroke="#f59e0b" stroke-width="3"/>
          <text x="98" y="124" class="svg-angle" fill="#1d4ed8">${a}°</text>
          <text x="166" y="84" text-anchor="middle" class="svg-angle-x">x°</text>
          <text x="234" y="124" class="svg-angle" fill="#b45309">${b}°</text>
          <text x="48" y="46" font-size="22">🐱</text>
          <text x="260" y="46" font-size="22">🐉</text>
        </svg>
      `;
      return {
        topic: "angles",
        tier,
        inputType: "number",
        unit: "°",
        title: "📐 Laser-Cat Straight Line",
        prompt: `Laser Cat is aiming past a sleeping dragon on a straight wall! Calculate the missing angle x (in degrees).`,
        visualHtml: svg,
        answer: x,
        trapNudge: `Remember: angles along a straight line ALWAYS add up to 180°!`,
        steps: [
          `Add the two known angles: ${a}° + ${b}° = ${a + b}°.`,
          `Angles on a straight line sum to 180°.`,
          `Subtract: 180° − ${a + b}° = ${x}°.`
        ]
      };
    }

    if (tier === "gd") {
      // Isosceles triangle (equal side tick marks!)
      const apex = randInt(16, 56) * 2; // even 32..112 so base is integer
      const base = (180 - apex) / 2;
      const askApex = Math.random() < 0.5;
      const svg = `
        <svg viewBox="0 0 340 175" class="diagram-svg" aria-label="Isosceles triangle">
          <text x="170" y="18" text-anchor="middle" class="svg-warn">⚠️ NOT DRAWN TO SCALE</text>
          <polygon points="170,34 74,154 266,154" fill="#fef9c3" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
          <!-- Equal-side tick marks -->
          <line x1="113" y1="88" x2="128" y2="98" stroke="#dc2626" stroke-width="3.5"/>
          <line x1="227" y1="88" x2="212" y2="98" stroke="#dc2626" stroke-width="3.5"/>
          <text x="170" y="68" text-anchor="middle" class="${askApex ? "svg-angle-x" : "svg-angle"}" fill="#1d4ed8">${askApex ? "x°" : apex + "°"}</text>
          <text x="108" y="145" text-anchor="middle" class="${askApex ? "svg-angle" : "svg-angle-x"}" fill="#b45309">${askApex ? base + "°" : "x°"}</text>
          <text x="234" y="145" text-anchor="middle" class="svg-angle" fill="#64748b">${askApex ? base + "°" : "?"}</text>
        </svg>
      `;
      return {
        topic: "angles",
        tier,
        inputType: "number",
        unit: "°",
        title: "📐 Isosceles Laser Triangle",
        prompt: `The red tick marks mean the two sloping sides are EQUAL length! Find angle x in degrees.`,
        visualHtml: svg,
        answer: askApex ? apex : base,
        trapNudge: `In an isosceles triangle, the two base angles opposite the equal sides are ALWAYS equal — and all 3 angles add up to 180°!`,
        steps: askApex
          ? [
              `The two base angles are equal, so both are ${base}°.`,
              `Together they make ${base}° + ${base}° = ${2 * base}°.`,
              `Triangle sum is 180°: x = 180° − ${2 * base}° = ${apex}°.`
            ]
          : [
              `Angles in a triangle add up to 180°. Subtract the top angle: 180° − ${apex}° = ${180 - apex}°.`,
              `The two bottom base angles are equal!`,
              `Split equally by 2: ${180 - apex}° ÷ 2 = ${base}°.`
            ]
      };
    }

    // PMC: Isosceles triangle sitting on a straight line with exterior angle!
    const ext = randInt(106, 142); // interior base = 38..74 -> apex = 32..104
    const base = 180 - ext;
    const apex = 180 - 2 * base;
    const svg = `
      <svg viewBox="0 0 360 175" class="diagram-svg" aria-label="Isosceles triangle on straight line">
        <text x="180" y="18" text-anchor="middle" class="svg-warn">⚠️ NOT DRAWN TO SCALE — TWO-STEP ANGLE TRAP!</text>
        <line x1="25" y1="150" x2="335" y2="150" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="155,36 72,150 238,150" fill="#e0f2fe" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <!-- Equal side ticks -->
        <line x1="106" y1="88" x2="120" y2="97" stroke="#dc2626" stroke-width="3.5"/>
        <line x1="204" y1="88" x2="190" y2="97" stroke="#dc2626" stroke-width="3.5"/>
        <!-- Exterior arc -->
        <path d="M222 128 A30 30 0 0 1 268 150" fill="none" stroke="#d97706" stroke-width="3"/>
        <text x="278" y="136" class="svg-angle" fill="#b45309">${ext}°</text>
        <text x="155" y="72" text-anchor="middle" class="svg-angle-x">x°</text>
      </svg>
    `;
    return {
      topic: "angles",
      tier,
      inputType: "number",
      unit: "°",
      title: "📐 Exterior Isosceles Trap",
      prompt: `An isosceles triangle (two equal sloping sides!) sits on a straight line. The outside angle is ${ext}°. Find the top angle x!`,
      visualHtml: svg,
      answer: apex,
      trapNudge: `Step 1: Use the straight line (180°) to find the inside bottom-right angle first. Step 2: Remember both base angles of an isosceles triangle are equal!`,
      steps: [
        `Inside bottom-right angle (straight line): 180° − ${ext}° = ${base}°.`,
        `Because it's isosceles, BOTH base angles are ${base}° (total = ${2 * base}°).`,
        `Top angle x = 180° − ${2 * base}° = ${apex}°!`
      ]
    };
  }

  // =========================================================
  // 3. PIGEON PARK 4-QUADRANT COORDINATES (Interactive Clickable Grid!)
  // =========================================================
  function genCoordinates(tier) {
    if (tier === "core") {
      // Translation across 4 quadrants
      const sx = randInt(-3, 3);
      const sy = randInt(-3, 3);
      let dx = pick([-4, -3, -2, 2, 3, 4]);
      let dy = pick([-4, -3, -2, 2, 3, 4]);
      // Keep inside [-5, 5]
      if (sx + dx > 5 || sx + dx < -5) dx = -dx;
      if (sy + dy > 5 || sy + dy < -5) dy = -dy;
      const tx = sx + dx;
      const ty = sy + dy;
      const hDir = dx > 0 ? `${dx} right` : `${-dx} left`;
      const vDir = dy > 0 ? `${dy} up` : `${-dy} down`;
      return {
        topic: "coordinates",
        tier,
        inputType: "coordinate",
        title: "🗺️ Pigeon Park Translation",
        prompt: `Sir Pigeon starts at (${sx}, ${sy}). He waddles ${hDir} and ${vDir}. Click the exact spot on the map where he lands, then tap Lock Plot!`,
        gridPoints: [{ x: sx, y: sy, label: "🐦 Start", color: "#2563eb" }],
        answerCoord: { x: tx, y: ty },
        trapNudge: `Remember: "Along the corridor (x), then up/down the stairs (y)"! Left subtracts from x, down subtracts from y.`,
        steps: [
          `Start at x = ${sx}, y = ${sy}.`,
          `Move ${hDir}: x becomes ${sx} ${dx >= 0 ? "+" : "−"} ${Math.abs(dx)} = ${tx}.`,
          `Move ${vDir}: y becomes ${sy} ${dy >= 0 ? "+" : "−"} ${Math.abs(dy)} = ${ty}. Landing spot: (${tx}, ${ty})!`
        ]
      };
    }

    if (tier === "gd") {
      // Reflection across x-axis or y-axis
      const axis = pick(["x", "y"]);
      let sx = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
      let sy = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
      const tx = axis === "y" ? -sx : sx;
      const ty = axis === "x" ? -sy : sy;
      return {
        topic: "coordinates",
        tier,
        inputType: "coordinate",
        title: `🗺️ Mirror Reflection (${axis}-axis)`,
        prompt: `A hidden custard clue sits at (${sx}, ${sy}). Reflect it across the highlighted ${axis}-axis! Click its mirror spot and tap Lock Plot!`,
        gridPoints: [{ x: sx, y: sy, label: "🍮 Clue", color: "#7c3aed" }],
        highlightAxis: axis,
        answerCoord: { x: tx, y: ty },
        trapNudge:
          axis === "y"
            ? `Reflecting across the vertical y-axis flips LEFT↔RIGHT (x flips sign, y stays the same)!`
            : `Reflecting across the horizontal x-axis flips UP↔DOWN (y flips sign, x stays the same)!`,
        steps:
          axis === "y"
            ? [
                `The y-axis is the vertical mirror line (x = 0).`,
                `Distance to the y-axis flips sign: x goes from ${sx} to ${tx}.`,
                `Height y stays ${sy}. Mirror point: (${tx}, ${ty})!`
              ]
            : [
                `The x-axis is the horizontal mirror line (y = 0).`,
                `x stays at ${sx}.`,
                `Height flips across 0: y goes from ${sy} to ${ty}. Mirror point: (${tx}, ${ty})!`
              ]
      };
    }

    // PMC: Missing 4th vertex of a parallelogram!
    let ax, ay, bx, by, cx, cy, dx, dy;
    for (let tries = 0; tries < 50; tries++) {
      ax = randInt(-4, 1);
      ay = randInt(-3, 2);
      const ux = randInt(2, 4);
      const uy = pick([-1, 0, 1]);
      const vx = pick([-2, -1, 1, 2]);
      const vy = randInt(2, 3);
      // Ensure non-collinear (cross product != 0)
      if (ux * vy - uy * vx === 0) continue;
      bx = ax + ux;
      by = ay + uy;
      cx = bx + vx;
      cy = by + vy;
      dx = ax + vx;
      dy = ay + vy;
      if ([ax, bx, cx, dx, ay, by, cy, dy].every((v) => v >= -5 && v <= 5)) break;
    }
    return {
      topic: "coordinates",
      tier,
      inputType: "coordinate",
      title: "🗺️ Missing Parallelogram Corner",
      prompt: `Points A(${ax}, ${ay}), B(${bx}, ${by}), and C(${cx}, ${cy}) are three corners of parallelogram ABCD (in order A→B→C→D). Click where corner D must be!`,
      gridPoints: [
        { x: ax, y: ay, label: "A", color: "#dc2626" },
        { x: bx, y: by, label: "B", color: "#2563eb" },
        { x: cx, y: cy, label: "C", color: "#16a34a" }
      ],
      gridEdges: [
        [ax, ay, bx, by],
        [bx, by, cx, cy]
      ],
      answerCoord: { x: dx, y: dy },
      trapNudge: `In a parallelogram, the jump from A to D is IDENTICAL to the jump from B to C! Count right/left and up/down from B to C, then do the exact same jump from A!`,
      steps: [
        `Find the jump from B(${bx}, ${by}) to C(${cx}, ${cy}): Δx = ${cx - bx}, Δy = ${cy - by}.`,
        `Apply that EXACT same jump starting from A(${ax}, ${ay}):`,
        `D = (${ax} + ${cx - bx}, ${ay} + ${cy - by}) = (${dx}, ${dy})!`
      ]
    };
  }

  // =========================================================
  // 4. WONKY ROOM AREA & PERIMETER (Compound L-Shapes!)
  // =========================================================
  function genGeometry(tier) {
    const W = randInt(9, 15);
    const H = randInt(8, 13);
    const cw = randInt(3, W - 4);
    const ch = randInt(3, H - 3);
    const topW = W - cw;
    const rightH = H - ch;
    const area = W * H - cw * ch;
    const perim = 2 * (W + H);

    // Build crisp scaled SVG L-shape (missing the two inner step labels!)
    const scale = 12;
    const ox = 65;
    const oy = 24;
    const x0 = ox;
    const y0 = oy;
    const xTop = ox + topW * scale;
    const xEnd = ox + W * scale;
    const yStep = oy + ch * scale;
    const yEnd = oy + H * scale;

    const svg = `
      <svg viewBox="0 0 340 ${yEnd + 36}" class="diagram-svg" aria-label="Compound L-shape blueprint">
        <polygon points="${x0},${y0} ${xTop},${y0} ${xTop},${yStep} ${xEnd},${yStep} ${xEnd},${yEnd} ${x0},${yEnd}"
          fill="#dcfce7" stroke="#15803d" stroke-width="3.5" stroke-linejoin="round"/>
        <!-- Labels -->
        <text x="${(x0 + xTop) / 2}" y="${y0 - 7}" text-anchor="middle" class="svg-dim">${topW} m</text>
        <text x="${x0 - 10}" y="${(y0 + yEnd) / 2 + 5}" text-anchor="end" class="svg-dim">${H} m</text>
        <text x="${(x0 + xEnd) / 2}" y="${yEnd + 20}" text-anchor="middle" class="svg-dim">${W} m</text>
        <text x="${xEnd + 10}" y="${(yStep + yEnd) / 2 + 5}" text-anchor="start" class="svg-dim">${rightH} m</text>
        <!-- Missing edges marked ? -->
        <text x="${(xTop + xEnd) / 2}" y="${yStep - 6}" text-anchor="middle" class="svg-dim-miss">? m</text>
        <text x="${xTop + 8}" y="${(y0 + yStep) / 2 + 5}" text-anchor="start" class="svg-dim-miss">? m</text>
      </svg>
    `;

    if (tier === "core") {
      return {
        topic: "geometry",
        tier,
        inputType: "number",
        unit: "m",
        title: "🧱 Llama Paddock Perimeter",
        prompt: `Lady Llama wants golden fencing around EVERY edge of this L-shaped paddock (all corners are right angles!). What is the total PERIMETER in metres?`,
        visualHtml: svg,
        answer: perim,
        trapNudge: `Don't forget the two unlabeled "?" edges! Deduce them: horizontal ? = ${W} − ${topW}, vertical ? = ${H} − ${rightH}.`,
        steps: [
          `Find the two missing edges: ${W} − ${topW} = ${cw} m and ${H} − ${rightH} = ${ch} m.`,
          `Add all 6 sides: ${topW} + ${ch} + ${cw} + ${rightH} + ${W} + ${H} = ${perim} m.`,
          `(Shortcut: pushing the inner corner out makes a ${W} × ${H} rectangle: 2 × (${W} + ${H}) = ${perim} m!)`
        ]
      };
    }

    if (tier === "gd") {
      return {
        topic: "geometry",
        tier,
        inputType: "number",
        unit: "m²",
        title: "🧱 Jelly Pool Compound Area",
        prompt: `Sir Splodge is filling this L-shaped room with giant lime jelly tiles! Calculate the exact AREA in m².`,
        visualHtml: svg,
        answer: area,
        trapNudge: `Split the L-shape into two tidy rectangles — OR take the whole ${W} × ${H} rectangle and subtract the missing bite (${cw} × ${ch})!`,
        steps: [
          `Find the missing bite dimensions: width = ${W} − ${topW} = ${cw} m, height = ${H} − ${rightH} = ${ch} m.`,
          `Full enclosing rectangle area: ${W} × ${H} = ${W * H} m².`,
          `Subtract the cutout (${cw} × ${ch} = ${cw * ch} m²): ${W * H} − ${cw * ch} = ${area} m²!`
        ]
      };
    }

    // PMC: Area + Cost per m² (with exact integer result)
    const costPerSqm = pick([4, 5, 6, 8, 9]);
    const totalCost = area * costPerSqm;
    return {
      topic: "geometry",
      tier,
      inputType: "number",
      unit: "£",
      prefix: "£",
      title: "🧱 Custard Carpet Budget",
      prompt: `Posh waterproof custard-carpet costs £${costPerSqm} per square metre (m²). How much (in £) does it cost to cover this ENTIRE L-shaped floor?`,
      visualHtml: svg,
      answer: totalCost,
      trapNudge: `Two-step mission! Step 1: Find the exact compound area (subtract the ${cw} × ${ch} cutout from ${W} × ${H}). Step 2: Multiply by £${costPerSqm}!`,
      steps: [
        `Missing cutout edges: ${W} − ${topW} = ${cw} m and ${H} − ${rightH} = ${ch} m.`,
        `Compound Area = (${W} × ${H}) − (${cw} × ${ch}) = ${W * H} − ${cw * ch} = ${area} m².`,
        `Total cost = ${area} × £${costPerSqm} = £${totalCost}!`
      ]
    };
  }

  // =========================================================
  // 5. FRACTIONS, PERCENTAGES & RATIO (Multi-Step Bakery Crises)
  // =========================================================
  function genFractions(tier) {
    if (tier === "core") {
      const den = pick([5, 6, 7, 8, 9]);
      const num = randInt(2, den - 2);
      const unit = randInt(5, 14);
      const total = den * unit;
      const jam = (den - num) * unit;
      const barCells = Array.from({ length: den }, (_, i) =>
        `<span class="bar-seg ${i < num ? "seg-a" : "seg-b"}">${i < num ? "🧀" : "🍓"}</span>`
      ).join("");
      return {
        topic: "fractions",
        tier,
        inputType: "number",
        unit: "scones",
        title: "🍕 Scone Fraction Split",
        prompt: `Chef Turnip baked ${total} scones. ${num}/${den} of them are CHEESE scones, and the REST are JAM scones. How many JAM scones are there?`,
        visualHtml: `<div class="bar-model"><div class="bar-title">Total: ${total} scones (${den} equal parts)</div><div class="bar-row">${barCells}</div></div>`,
        answer: jam,
        trapNudge: `Watch the wording! The question asks for JAM scones (the REST), not cheese scones!`,
        steps: [
          `Find 1/${den} of ${total}: ${total} ÷ ${den} = ${unit} scones per part.`,
          `Jam scones make up ${den - num}/${den} of the batch (${den} − ${num} = ${den - num} parts).`,
          `Multiply: ${den - num} × ${unit} = ${jam} jam scones!`
        ]
      };
    }

    if (tier === "gd") {
      // Classic SATs Reverse Fraction!
      const den = pick([5, 7, 8, 9]);
      const eaten = randInt(2, den - 2);
      const leftParts = den - eaten;
      const unit = randInt(5, 13);
      const leftCount = leftParts * unit;
      const startTotal = den * unit;
      const barCells = Array.from({ length: den }, (_, i) =>
        `<span class="bar-seg ${i < eaten ? "seg-gone" : "seg-b"}">${i < eaten ? "😋" : "🍪"}</span>`
      ).join("");
      return {
        topic: "fractions",
        tier,
        inputType: "number",
        unit: "biscuits",
        title: "🍕 Reverse Biscuit Mystery",
        prompt: `Baron Biscuit sneaked in and ate ${eaten}/${den} of the biscuits in the tin! There are ${leftCount} biscuits LEFT. How many biscuits were in the tin AT THE START?`,
        visualHtml: `<div class="bar-model"><div class="bar-title">${leftCount} biscuits left = ${leftParts}/${den} of the tin!</div><div class="bar-row">${barCells}</div></div>`,
        answer: startTotal,
        trapNudge: `Don't divide ${leftCount} by ${eaten}! The ${leftCount} biscuits left are the remaining ${leftParts} parts (${leftParts}/${den})!`,
        steps: [
          `If ${eaten}/${den} were eaten, then ${leftParts}/${den} of the tin is left.`,
          `So ${leftParts} parts = ${leftCount} biscuits → 1 part = ${leftCount} ÷ ${leftParts} = ${unit} biscuits.`,
          `Whole tin (${den} parts) = ${den} × ${unit} = ${startTotal} biscuits!`
        ]
      };
    }

    // PMC: Ratio Difference OR Two-Step Fraction + Percentage!
    if (Math.random() < 0.55) {
      const pairs = [
        [2, 5],
        [3, 7],
        [2, 7],
        [3, 8],
        [4, 7],
        [3, 5]
      ];
      const [a, b] = pick(pairs);
      const unit = randInt(5, 12);
      const diff = (b - a) * unit;
      const total = (a + b) * unit;
      return {
        topic: "fractions",
        tier,
        inputType: "number",
        unit: "animals",
        title: "🍕 Ratio Difference Puzzle",
        prompt: `In Pigeon Park, the ratio of Pigeons to Squirrels is ${a} : ${b}. There are ${diff} MORE squirrels than pigeons. How many pigeons and squirrels are there ALTOGETHER?`,
        visualHtml: `
          <div class="bar-model">
            <div class="ratio-line"><span>🐦 Pigeons (${a}):</span><div class="bar-row">${"<span class='bar-seg seg-a'>🐦</span>".repeat(a)}</div></div>
            <div class="ratio-line"><span>🐿️ Squirrels (${b}):</span><div class="bar-row">${"<span class='bar-seg seg-b'>🐿️</span>".repeat(b)}</div></div>
          </div>
        `,
        answer: total,
        trapNudge: `Look at the EXTRA boxes in the Squirrel row (${b} − ${a} = ${b - a} extra parts = ${diff} animals). Find 1 part first, then find ALL ${a + b} parts!`,
        steps: [
          `Squirrels have ${b} − ${a} = ${b - a} more parts than pigeons.`,
          `Those ${b - a} parts equal ${diff} animals → 1 part = ${diff} ÷ ${b - a} = ${unit}.`,
          `Total parts = ${a} + ${b} = ${a + b} parts → ${a + b} × ${unit} = ${total} animals!`
        ]
      };
    }

    // Two-step Fraction + Percentage of the REMAINDER
    const unit = randInt(3, 9);
    const total = 20 * unit; // divisible by 5 and remainder divisible by 4!
    const apple = (total * 3) / 5;
    const rem = total - apple; // 2/5 of total = 8*unit
    const custard = rem / 4; // 25% of remainder = 2*unit
    const broccoli = rem - custard; // 6*unit
    return {
      topic: "fractions",
      tier,
      inputType: "number",
      unit: "pies",
      title: "🍕 Pie Fraction + % Trap",
      prompt: `A chaotic bakery makes ${total} pies. 3/5 of them are Apple. 25% of the REMAINING pies are Custard, and the rest are Broccoli. How many BROCCOLI pies are there?`,
      visualHtml: `<div class="bar-model"><div class="bar-title">🥧 ${total} Pies → 3/5 Apple → 25% of the REST Custard → ??? Broccoli</div></div>`,
      answer: broccoli,
      trapNudge: `Big SATs trap: 25% is of the REMAINING pies, NOT 25% of all ${total} pies! Find what's left after Apple first.`,
      steps: [
        `Apple pies = 3/5 of ${total} = (${total} ÷ 5) × 3 = ${apple} pies.`,
        `Remaining pies = ${total} − ${apple} = ${rem} pies.`,
        `Custard = 25% (1/4) of ${rem} = ${custard} pies → Broccoli = ${rem} − ${custard} = ${broccoli} pies!`
      ]
    };
  }

  // =========================================================
  // 6. WONKY UK TIMETABLES & MISSING MEAN
  // =========================================================
  function fmtTime(totalMins) {
    const h = Math.floor(totalMins / 60) % 24;
    const m = totalMins % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  }

  function genData(tier) {
    if (tier === "core") {
      // Train timetable crossing hour boundary
      const depH = randInt(9, 14);
      const depM = randInt(32, 54);
      const dep = depH * 60 + depM;
      const dur = randInt(28, 57);
      const arr = dep + dur;
      const t2Dep = dep + randInt(25, 38);
      const t2Arr = t2Dep + dur + randInt(4, 12);
      return {
        topic: "data",
        tier,
        inputType: "number",
        unit: "mins",
        title: "🚌 Biscuit Express Timetable",
        prompt: `How many MINUTES does the Biscuit Express take to travel from Teacup Town to Crumpet Central?`,
        visualHtml: `
          <div class="timetable-board">
            <div class="tt-head">🇬🇧 WONKY RAIL DEPARTURES</div>
            <table>
              <thead><tr><th>Train</th><th>Teacup Town</th><th>Crumpet Central</th></tr></thead>
              <tbody>
                <tr class="tt-hi"><td>🍪 Biscuit Express</td><td>${fmtTime(dep)}</td><td>${fmtTime(arr)}</td></tr>
                <tr><td>🍮 Custard Comet</td><td>${fmtTime(t2Dep)}</td><td>${fmtTime(t2Arr)}</td></tr>
              </tbody>
            </table>
          </div>
        `,
        answer: dur,
        trapNudge: `Remember: 1 hour = 60 minutes (NOT 100!). Count up from ${fmtTime(dep)} to the next whole hour first, then add the extra minutes!`,
        steps: [
          `From ${fmtTime(dep)} to ${fmtTime((depH + 1) * 60)} is ${60 - depM} minutes.`,
          `From ${fmtTime((depH + 1) * 60)} to ${fmtTime(arr)} is ${arr - (depH + 1) * 60} minutes.`,
          `Add them: ${60 - depM} + ${arr - (depH + 1) * 60} = ${dur} minutes!`
        ]
      };
    }

    if (tier === "gd") {
      // Missed train + delayed next train wait time!
      const t1 = 10 * 60 + randInt(10, 25);
      const arrive = t1 + randInt(4, 9); // Just missed Train 1!
      const t2 = t1 + randInt(28, 42);
      const delay = randInt(9, 18);
      const actualT2 = t2 + delay;
      const wait = actualT2 - arrive;
      return {
        topic: "data",
        tier,
        inputType: "number",
        unit: "mins",
        title: "🚌 Delayed Train Wait Trap",
        prompt: `You reach the platform at ${fmtTime(arrive)} (just missing the Biscuit Express!). The Wobble Flyer is running ${delay} minutes LATE. How many minutes do you wait for it?`,
        visualHtml: `
          <div class="timetable-board">
            <div class="tt-head">🇬🇧 PLATFORM 4B — LIVE BOARD</div>
            <table>
              <thead><tr><th>Train</th><th>Scheduled</th><th>Status</th></tr></thead>
              <tbody>
                <tr><td>🍪 Biscuit Express</td><td>${fmtTime(t1)}</td><td>Departed</td></tr>
                <tr class="tt-hi"><td>🚌 Wobble Flyer</td><td>${fmtTime(t2)}</td><td>+${delay}m LATE!</td></tr>
                <tr><td>🍮 Custard Comet</td><td>${fmtTime(t2 + 35)}</td><td>On time</td></tr>
              </tbody>
            </table>
          </div>
        `,
        answer: wait,
        trapNudge: `First work out the NEW departure time of the Wobble Flyer (${fmtTime(t2)} + ${delay} mins), then count from your arrival at ${fmtTime(arrive)}!`,
        steps: [
          `Wobble Flyer's new departure time: ${fmtTime(t2)} + ${delay} mins = ${fmtTime(actualT2)}.`,
          `You arrived at ${fmtTime(arrive)}.`,
          `Waiting time from ${fmtTime(arrive)} to ${fmtTime(actualT2)} = ${wait} minutes!`
        ]
      };
    }

    // PMC: The Dog Ate My Mean!
    const mean = randInt(11, 22);
    const total = mean * 5;
    const s1 = mean + randInt(-5, 5);
    const s2 = mean + randInt(-6, 6);
    const s3 = mean + randInt(-4, 5);
    const s4 = mean + randInt(-5, 5);
    const missing = total - (s1 + s2 + s3 + s4);
    // Guarantee clean positive score
    const safeMissing = missing < 3 ? missing + 10 : missing;
    const adjS1 = missing < 3 ? s1 - 10 : s1;
    const scores = [adjS1, s2, s3, s4];
    const sum4 = scores.reduce((a, b) => a + b, 0);

    return {
      topic: "data",
      tier,
      inputType: "number",
      unit: "pts",
      title: "🚌 The Dog Ate My Mean!",
      prompt: `Five ducks competed in the Wobble Championship. Their MEAN score was ${mean} points, but a cheeky dog chewed up Duck #5's card! What was Duck #5's score?`,
      visualHtml: `
        <div class="score-cards">
          ${scores.map((s, i) => `<div class="sc-card"><div class="sc-duck">🦆 #${i + 1}</div><div class="sc-num">${s}</div></div>`).join("")}
          <div class="sc-card sc-chewed"><div class="sc-duck">🐕 #5</div><div class="sc-num">?</div></div>
        </div>
      `,
      answer: safeMissing,
      trapNudge: `Remember: Mean = Total ÷ 5. So ALL 5 scores together MUST add up to 5 × ${mean}!`,
      steps: [
        `Find the total of all 5 ducks: 5 × ${mean} = ${total} points.`,
        `Add the 4 surviving cards: ${scores.join(" + ")} = ${sum4} points.`,
        `Missing card = ${total} − ${sum4} = ${safeMissing} points!`
      ]
    };
  }

  // =========================================================
  // 7. SPOT INSPECTOR BLUNDER'S SILLY MISTAKE! (Two-Step Interactive)
  // =========================================================
  function genBlunder(tier) {
    const templates = [
      // 1. Unit mismatch m vs cm
      () => {
        const mWhole = randInt(1, 3);
        const mTenths = randInt(2, 8);
        const cmAdd = randInt(25, 75);
        const mStr = `${mWhole}.${mTenths}`;
        const realCm = mWhole * 100 + mTenths * 10 + cmAdd;
        const fakeSum = (mWhole + mTenths / 10 + cmAdd).toFixed(1);
        return {
          title: "🕵️ Blunder's Giant Scarf",
          story: `Baron Biscuit stitches a ${mStr} m scarf onto a ${cmAdd} cm scarf. How long is the scarf in CENTIMETRES?`,
          notebookSteps: [
            `Step 1: I need the total length of ${mStr} m and ${cmAdd} cm together.`,
            `Step 2: Easy! Just add the numbers directly: ${mStr} + ${cmAdd} = ${fakeSum} cm!`,
            `Step 3: Write "${fakeSum} cm" and celebrate with tea!`
          ],
          wrongStepIndex: 1,
          answer: realCm,
          unit: "cm",
          trapNudge: `Convert ${mStr} m into centimetres FIRST (1 m = 100 cm, so ${mStr} m = ${mWhole * 100 + mTenths * 10} cm)!`,
          steps: [
            `Blunder forgot to convert metres to centimetres in Step 2!`,
            `Convert: ${mStr} m × 100 = ${mWhole * 100 + mTenths * 10} cm.`,
            `Now add: ${mWhole * 100 + mTenths * 10} + ${cmAdd} = ${realCm} cm!`
          ]
        };
      },
      // 2. BIDMAS blunder
      () => {
        const a = randInt(4, 12);
        const b = randInt(3, 8);
        const c = randInt(3, 9);
        const real = a + b * c;
        const fake = (a + b) * c;
        return {
          title: "🕵️ Blunder's BIDMAS Disaster",
          story: `Work out the value of: ${a} + ${b} × ${c}`,
          notebookSteps: [
            `Step 1: Spot that there's an addition (+) and a multiplication (×).`,
            `Step 2: Always go strictly left-to-right! ${a} + ${b} = ${a + b}.`,
            `Step 3: Multiply by ${c}: ${a + b} × ${c} = ${fake}. GENIUS!`
          ],
          wrongStepIndex: 1,
          answer: real,
          unit: "",
          trapNudge: `Remember BIDMAS! Multiplication (${b} × ${c}) MUST happen BEFORE addition!`,
          steps: [
            `Blunder ignored BIDMAS in Step 2 by adding before multiplying!`,
            `Multiply first: ${b} × ${c} = ${b * c}.`,
            `Then add ${a}: ${a} + ${b * c} = ${real}!`
          ]
        };
      },
      // 3. Fraction of amount backwards
      () => {
        const den = pick([5, 6, 7, 8]);
        const num = randInt(2, den - 2);
        const unit = randInt(4, 12);
        const total = den * unit;
        const real = num * unit;
        return {
          title: "🕵️ Blunder's Upside-Down Fraction",
          story: `Find ${num}/${den} of £${total}.`,
          notebookSteps: [
            `Step 1: We need to find ${num}/${den} of £${total}.`,
            `Step 2: Divide by the top number first: ${total} ÷ ${num} = ${(total / num).toFixed(1)}... wait...`,
            `Step 3: Now multiply by the bottom number ${den}!`
          ],
          wrongStepIndex: 1,
          answer: real,
          unit: "£",
          prefix: "£",
          trapNudge: `Divide by the BOTTOM number (denominator ${den}) first, then multiply by the TOP number (${num})!`,
          steps: [
            `Blunder divided by the numerator instead of the denominator in Step 2!`,
            `Divide by bottom (${den}): ${total} ÷ ${den} = £${unit}.`,
            `Multiply by top (${num}): £${unit} × ${num} = £${real}!`
          ]
        };
      },
      // 4. Rectangle perimeter forgets 2 sides
      () => {
        const L = randInt(7, 16);
        const W = randInt(4, 11);
        const real = 2 * (L + W);
        return {
          title: "🕵️ Blunder's Half-Fence",
          story: `A rectangular guinea-pig garden is ${L} m long and ${W} m wide. What is its PERIMETER in metres?`,
          notebookSteps: [
            `Step 1: Perimeter means the total distance all the way around the outside.`,
            `Step 2: The garden has length ${L} m and width ${W} m.`,
            `Step 3: Just add them once: ${L} + ${W} = ${L + W} m! Done!`
          ],
          wrongStepIndex: 2,
          answer: real,
          unit: "m",
          trapNudge: `A rectangle has FOUR sides (two lengths and two widths), not just two!`,
          steps: [
            `Blunder only added 2 sides in Step 3 — the guinea pigs escaped out the back!`,
            `Add all 4 sides: ${L} + ${W} + ${L} + ${W}.`,
            `Or 2 × (${L} + ${W}) = ${real} m!`
          ]
        };
      },
      // 5. Time base-100 subtraction trap
      () => {
        const startM = randInt(35, 52);
        const endM = randInt(10, 26);
        const real = 60 - startM + endM;
        const fake = 100 + endM - startM;
        return {
          title: "🕵️ Blunder's 100-Minute Hour",
          story: `A silly movie starts at 14:${startM} and finishes at 15:${endM}. How many MINUTES long is the movie?`,
          notebookSteps: [
            `Step 1: Write the finish time as 15${endM} and start time as 14${startM}.`,
            `Step 2: Do normal column subtraction: 15${endM} − 14${startM} = ${fake} minutes!`,
            `Step 3: Conclude the movie is ${fake} minutes long!`
          ],
          wrongStepIndex: 1,
          answer: real,
          unit: "mins",
          trapNudge: `Hours have 60 minutes, NOT 100! Count from 14:${startM} to 15:00 first (${60 - startM} mins), then add ${endM} mins!`,
          steps: [
            `Blunder treated time like base-100 column subtraction in Step 2!`,
            `From 14:${startM} to 15:00 is ${60 - startM} minutes.`,
            `Plus ${endM} minutes past 15:00 = ${60 - startM} + ${endM} = ${real} minutes!`
          ]
        };
      }
    ];

    const pickIdx = tier === "core" ? pick([0, 1, 3]) : pick([0, 1, 2, 3, 4]);
    const t = templates[pickIdx]();
    return {
      topic: "blunder",
      tier,
      inputType: "blunder",
      unit: t.unit,
      prefix: t.prefix || "",
      title: t.title,
      prompt: `${t.story} — First TAP the step where Inspector Blunder messed up, then enter the TRUE answer!`,
      notebookSteps: t.notebookSteps,
      wrongStepIndex: t.wrongStepIndex,
      answer: t.answer,
      trapNudge: t.trapNudge,
      steps: t.steps
    };
  }

  // =========================================================
  // 8. PMC BRAIN-TWISTERS (Primary Maths Challenge Classics!)
  // =========================================================
  function genPmc(tier) {
    if (tier === "core") {
      // Working Backwards Function Machine
      const start = randInt(6, 19);
      const mult = randInt(3, 6);
      const sub = randInt(5, 17);
      const out = start * mult - sub;
      return {
        topic: "pmc",
        tier,
        inputType: "number",
        unit: "",
        title: "🧠 Working-Backwards Machine",
        prompt: `Prof. Wobble drops a secret number into his Mystery Machine. It MULTIPLIES by ${mult}, then SUBTRACTS ${sub}, and pops out ${out}! What secret number went IN?`,
        visualHtml: `
          <div class="machine-flow">
            <span class="mf-box mf-in">?</span>
            <span class="mf-arrow">→</span>
            <span class="mf-op">× ${mult}</span>
            <span class="mf-arrow">→</span>
            <span class="mf-op">− ${sub}</span>
            <span class="mf-arrow">→</span>
            <span class="mf-box mf-out">${out}</span>
          </div>
        `,
        answer: start,
        trapNudge: `Run the machine BACKWARDS from ${out}! Do the opposite operations in reverse order: first + ${sub}, then ÷ ${mult}!`,
        steps: [
          `Start at the output (${out}) and undo "− ${sub}": ${out} + ${sub} = ${out + sub}.`,
          `Next undo "× ${mult}": ${out + sub} ÷ ${mult} = ${start}.`,
          `Check forward: ${start} × ${mult} − ${sub} = ${out} ✓!`
        ]
      };
    }

    if (tier === "gd") {
      // Classic PMC Venn Club Overlap!
      const both = randInt(4, 11);
      const onlyA = randInt(5, 12);
      const onlyB = randInt(4, 11);
      const neither = randInt(2, 6);
      const total = onlyA + both + onlyB + neither;
      const likeA = onlyA + both;
      const likeB = onlyB + both;
      return {
        topic: "pmc",
        tier,
        inputType: "number",
        unit: "kids",
        title: "🧠 Venn Overlap Puzzle",
        prompt: `In a club of ${total} Year 6 kids: ${likeA} like Custard, ${likeB} like Jelly, and ${neither} like NEITHER. How many kids like BOTH Custard and Jelly?`,
        visualHtml: `
          <svg viewBox="0 0 320 145" class="diagram-svg" aria-label="Venn diagram">
            <rect x="10" y="10" width="300" height="125" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5"/>
            <circle cx="122" cy="74" r="48" fill="rgba(250,204,21,0.35)" stroke="#ca8a04" stroke-width="3"/>
            <circle cx="198" cy="74" r="48" fill="rgba(244,114,182,0.35)" stroke="#db2777" stroke-width="3"/>
            <text x="95" y="70" text-anchor="middle" class="svg-dim">Custard</text>
            <text x="95" y="88" text-anchor="middle" class="svg-caption">(${likeA} total)</text>
            <text x="225" y="70" text-anchor="middle" class="svg-dim">Jelly</text>
            <text x="225" y="88" text-anchor="middle" class="svg-caption">(${likeB} total)</text>
            <text x="160" y="80" text-anchor="middle" class="svg-angle-x">?</text>
            <text x="268" y="126" text-anchor="end" class="svg-caption">Neither: ${neither}</text>
          </svg>
        `,
        answer: both,
        trapNudge: `First take out the ${neither} kids who like neither (${total} − ${neither} = ${total - neither} kids inside the circles). Then compare that to ${likeA} + ${likeB}!`,
        steps: [
          `Kids inside at least one circle = ${total} − ${neither} = ${total - neither}.`,
          `If you add ${likeA} + ${likeB} = ${likeA + likeB}, the "BOTH" group gets counted TWICE!`,
          `Extra overlap = ${likeA + likeB} − ${total - neither} = ${both} kids like BOTH!`
        ]
      };
    }

    // PMC Stretch: Alternate between Handshake Count & Frog-Up-The-Well!
    if (Math.random() < 0.5) {
      const k = randInt(6, 11);
      const ans = (k * (k - 1)) / 2;
      return {
        topic: "pmc",
        tier,
        inputType: "number",
        unit: "high-fives",
        title: "🧠 Pigeon High-Five Party",
        prompt: `At a secret rooftop party, ${k} pigeons each high-five EVERY other pigeon exactly ONCE. How many high-fives happen altogether?`,
        visualHtml: `<div class="bar-model"><div class="bar-title">${"🐦 ".repeat(k)} (${k} pigeons — everyone high-fives everyone else once!)</div></div>`,
        answer: ans,
        trapNudge: `Careful! Each of the ${k} pigeons gives ${k - 1} high-fives — but if you just do ${k} × ${k - 1}, you've counted every pair TWICE (A→B and B→A)!`,
        steps: [
          `Each of the ${k} pigeons high-fives ${k - 1} other pigeons: ${k} × ${k - 1} = ${k * (k - 1)}.`,
          `Every high-five involves 2 pigeons, so each one was counted twice!`,
          `Divide by 2: ${k * (k - 1)} ÷ 2 = ${ans} high-fives!`
        ]
      };
    }

    // Classic PMC Frog-Up-The-Well Trap!
    const up = randInt(4, 6);
    const down = randInt(2, up - 2); // net gain >= 2
    const net = up - down;
    const preDays = randInt(4, 7);
    const depth = preDays * net + up - randInt(0, net - 1);
    // Simulate day-by-day to guarantee 100% exact day count!
    let pos = 0;
    let day = 0;
    while (pos < depth) {
      day++;
      pos += up;
      if (pos >= depth) break;
      pos -= down;
    }
    return {
      topic: "pmc",
      tier,
      inputType: "number",
      unit: "day",
      prefix: "Day ",
      title: "🧠 Slippery Well Frog Trap",
      prompt: `Disco Frog is at the bottom of a ${depth}-metre well. Every DAY he climbs ${up} m up, and every NIGHT he slips ${down} m back down. On which DAY does he finally reach the top?`,
      visualHtml: `
        <div class="bar-model">
          <div class="bar-title">🐸 Depth: ${depth} m | ☀️ Day: +${up} m | 🌙 Night: −${down} m</div>
        </div>
      `,
      answer: day,
      trapNudge: `Famous Logic Trap! Once Disco Frog reaches ${depth} m during the DAY, he escapes — he does NOT slip back down that night!`,
      steps: [
        `Each full day+night gives a net gain of ${up} − ${down} = ${net} m.`,
        `After ${day - 1} full days and nights, he is at ${(day - 1) * net} m.`,
        `On Day ${day}, he climbs +${up} m to ${(day - 1) * net + up} m (≥ ${depth} m) and ESCAPES!`
      ]
    };
  }

  const GENERATORS = {
    algebra: genAlgebra,
    angles: genAngles,
    coordinates: genCoordinates,
    geometry: genGeometry,
    fractions: genFractions,
    data: genData,
    blunder: genBlunder,
    pmc: genPmc
  };

  function generateMission(topicId, tier = "gd") {
    const fn = GENERATORS[topicId] || genAlgebra;
    return fn(tier);
  }

  // Build a balanced 5-mission Mystery Case (picking 5 distinct fun topics,
  // always including Spot the Blunder + interactive visual missions!)
  function generateCaseMissions(topicFilter = "all", tier = "gd") {
    if (topicFilter !== "all" && GENERATORS[topicFilter]) {
      return Array.from({ length: 5 }, () => generateMission(topicFilter, tier));
    }
    // Always include "blunder" and "coordinates" or "angles" for tactile variety!
    const allIds = TOPICS.map((t) => t.id);
    const shuffled = allIds.slice().sort(() => Math.random() - 0.5);
    const picked = shuffled.slice(0, 5);
    if (!picked.includes("blunder")) picked[2] = "blunder";
    return picked.map((id) => generateMission(id, tier));
  }

  global.BlunderGenerators = {
    TOPICS,
    generateMission,
    generateCaseMissions
  };
  if (typeof module !== "undefined" && module.exports) {
    module.exports = global.BlunderGenerators;
  }
})(typeof window !== "undefined" ? window : globalThis);
