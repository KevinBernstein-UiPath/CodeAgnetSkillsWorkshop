"use strict";

const fs = require("fs");
const path = require("path");
const PptxGenJS = require("pptxgenjs");
const {
  warnIfSlideHasOverlaps,
  warnIfSlideElementsOutOfBounds,
} = require("../assets/pptxgenjs_helpers/layout");
const { svgToDataUri } = require("../assets/pptxgenjs_helpers/svg");

const pptx = new PptxGenJS();
const PAGE_W = 13.333;
const PAGE_H = 7.5;

const COLORS = {
  orange: "FA4616",
  orangeDark: "CE340B",
  teal: "0BA2B3",
  tealDark: "15839A",
  deepBlue: "182126",
  darkBlue: "1E6482",
  gold: "DA9100",
  magenta: "CC1956",
  purple: "8B288A",
  green: "99C257",
  slate: "435D6B",
  darkSlate: "3C464B",
  white: "FFFFFF",
  lightGrey: "F6F6F6",
  midGrey: "D9D9D9",
  grey: "B7B7B7",
  darkGrey: "616161",
  black: "000000",
};

const ROOT = path.resolve(__dirname, "..");
const DEMO1_INPUT = path.join(ROOT, "demo_assets", "demo1_input_packaging_notes.md");
const DEMO1_SKILL = path.join(ROOT, "demo_assets", "demo1_skill", "SKILL.md");
const DEMO1_OUTPUT = path.join(ROOT, "demo_assets", "demo1_skill_output.md");
const DEMO2_LEFT = path.join(ROOT, "demo_assets", "demo2", "construct_a.json");
const DEMO2_RIGHT = path.join(ROOT, "demo_assets", "demo2", "construct_b.json");
const DEMO2_OUTPUT = path.join(ROOT, "demo_assets", "demo2", "expected_output.md");
const TEMPLATE_FILE = path.join(ROOT, "exercise", "first_skill_template.md");
const WORKSHEET_FILE = path.join(ROOT, "exercise", "prompt_to_skill_worksheet.md");

pptx.layout = "LAYOUT_WIDE";
pptx.author = "OpenAI Codex";
pptx.company = "UiPath";
pptx.subject =
  "Coding agents training for pricing and licensing business users";
pptx.title =
  "Coding Agents for Business Power Users: Skills, Mental Models, and Vibe Coding for Pricing & Licensing Teams";
pptx.lang = "en-US";
pptx.theme = {
  headFontFace: "Arial",
  bodyFontFace: "Arial",
  lang: "en-US",
};

function readFile(relPath) {
  return fs.readFileSync(relPath, "utf8").trim();
}

function excerpt(filePath, maxLines) {
  return readFile(filePath).split("\n").slice(0, maxLines).join("\n");
}

function lineColor(color, transparency = 100) {
  return { color, transparency };
}

function addPageNumber(slide, page, dark = false) {
  slide.addText(String(page), {
    x: 12.35,
    y: 7.02,
    w: 0.45,
    h: 0.25,
    fontFace: "Arial",
    fontSize: 9,
    bold: true,
    color: dark ? COLORS.white : COLORS.deepBlue,
    align: "right",
    margin: 0,
  });
}

function addLightChrome(slide, page, sectionLabel, accent = COLORS.orange) {
  slide.background = { color: COLORS.white };
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0.28,
    w: 1.1,
    h: 0.08,
    fill: { color: accent },
    line: lineColor(accent),
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 0.62,
    y: 6.92,
    w: 11.86,
    h: 0,
    line: { color: COLORS.midGrey, pt: 1 },
  });
  slide.addText("UiPath Pricing & Licensing Enablement", {
    x: 0.66,
    y: 7.0,
    w: 4.2,
    h: 0.2,
    fontFace: "Arial",
    fontSize: 8,
    color: COLORS.darkGrey,
    margin: 0,
  });
  if (sectionLabel) {
    slide.addText(sectionLabel.toUpperCase(), {
      x: 10.0,
      y: 0.23,
      w: 2.6,
      h: 0.18,
      fontFace: "Arial",
      fontSize: 8,
      bold: true,
      color: accent,
      align: "right",
      margin: 0,
      charSpace: 0.5,
    });
  }
  addPageNumber(slide, page, false);
}

function addDarkChrome(slide, page, sectionLabel) {
  slide.background = { color: COLORS.deepBlue };
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: PAGE_W,
    h: PAGE_H,
    fill: { color: COLORS.deepBlue },
    line: lineColor(COLORS.deepBlue),
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0.28,
    w: 1.1,
    h: 0.08,
    fill: { color: COLORS.orange },
    line: lineColor(COLORS.orange),
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 0.62,
    y: 6.92,
    w: 11.86,
    h: 0,
    line: { color: COLORS.slate, pt: 1 },
  });
  if (sectionLabel) {
    slide.addText(sectionLabel.toUpperCase(), {
      x: 9.7,
      y: 0.23,
      w: 2.9,
      h: 0.18,
      fontFace: "Arial",
      fontSize: 8,
      bold: true,
      color: COLORS.teal,
      align: "right",
      margin: 0,
      charSpace: 0.5,
    });
  }
  slide.addText("Internal workshop deck", {
    x: 0.66,
    y: 7.0,
    w: 2.5,
    h: 0.2,
    fontFace: "Arial",
    fontSize: 8,
    color: COLORS.grey,
    margin: 0,
  });
  addPageNumber(slide, page, true);
}

function addTitle(slide, title, subtitle, accent = COLORS.orange) {
  slide.addText(title, {
    x: 0.68,
    y: 0.72,
    w: 8.4,
    h: 0.8,
    fontFace: "Arial",
    fontSize: 25,
    bold: true,
    color: COLORS.deepBlue,
    margin: 0,
  });
  if (subtitle) {
    slide.addText(subtitle, {
      x: 0.72,
      y: 1.58,
      w: 7.2,
      h: 0.4,
      fontFace: "Arial",
      fontSize: 11,
      color: COLORS.darkGrey,
      margin: 0,
    });
  }
  slide.addShape(pptx.ShapeType.line, {
    x: 0.72,
    y: 2.02,
    w: 1.25,
    h: 0,
    line: { color: accent, pt: 2.5 },
  });
}

function addDarkTitle(slide, title, subtitle) {
  slide.addText(title, {
    x: 0.78,
    y: 0.95,
    w: 7.75,
    h: 1.2,
    fontFace: "Arial",
    fontSize: 28,
    bold: true,
    color: COLORS.white,
    margin: 0,
  });
  slide.addText(subtitle, {
    x: 0.82,
    y: 2.22,
    w: 6.95,
    h: 0.45,
    fontFace: "Arial",
    fontSize: 11,
    color: "D6DEE2",
    margin: 0,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 0.82,
    y: 2.72,
    w: 1.35,
    h: 0,
    line: { color: COLORS.teal, pt: 2.5 },
  });
}

function addTag(slide, x, y, text, fill, color = COLORS.white, width = 1.5) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w: width,
    h: 0.3,
    rectRadius: 0.08,
    fill: { color: fill },
    line: lineColor(fill),
  });
  slide.addText(text, {
    x,
    y: y + 0.03,
    w: width,
    h: 0.2,
    fontFace: "Arial",
    fontSize: 8,
    bold: true,
    color,
    align: "center",
    margin: 0,
  });
}

function addBulletList(
  slide,
  x,
  y,
  w,
  items,
  accent = COLORS.orange,
  fontSize = 14,
  color = COLORS.deepBlue,
  spacing = 0.48
) {
  items.forEach((item, idx) => {
    slide.addShape(pptx.ShapeType.rect, {
      x,
      y: y + idx * spacing + 0.08,
      w: 0.1,
      h: 0.1,
      fill: { color: accent },
      line: lineColor(accent),
    });
    slide.addText(item, {
      x: x + 0.18,
      y: y + idx * spacing,
      w: w - 0.18,
      h: Math.max(0.28, spacing - 0.12),
      fontFace: "Arial",
      fontSize,
      color,
      margin: 0,
      breakLine: false,
    });
  });
}

function addCard(slide, opts) {
  const {
    x,
    y,
    w,
    h,
    title,
    body,
    accent = COLORS.orange,
    fill = COLORS.white,
    titleColor = COLORS.deepBlue,
    bodyColor = COLORS.darkGrey,
    dark = false,
    titleSize = 14,
    bodySize = 10.5,
  } = opts;

  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.08,
    fill: { color: fill },
    line: { color: dark ? COLORS.slate : COLORS.midGrey, pt: 1.1 },
  });
  slide.addShape(pptx.ShapeType.rect, {
    x,
    y,
    w,
    h: 0.12,
    fill: { color: accent },
    line: lineColor(accent),
  });
  slide.addText(title, {
    x: x + 0.16,
    y: y + 0.18,
    w: w - 0.32,
    h: 0.38,
    fontFace: "Arial",
    fontSize: titleSize,
    bold: true,
    color: titleColor,
    margin: 0,
  });
  slide.addText(body, {
    x: x + 0.16,
    y: y + 0.58,
    w: w - 0.32,
    h: h - 0.7,
    fontFace: "Arial",
    fontSize: bodySize,
    color: bodyColor,
    margin: 0,
    valign: "top",
  });
}

function addCodeBlock(slide, x, y, w, h, code, label, dark = true, fontSize = 8.7) {
  const bg = dark ? COLORS.deepBlue : COLORS.lightGrey;
  const line = dark ? COLORS.slate : COLORS.midGrey;
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.06,
    fill: { color: bg },
    line: { color: line, pt: 1 },
  });
  if (label) {
    addTag(
      slide,
      x + 0.18,
      y + 0.12,
      label,
      dark ? COLORS.orange : COLORS.teal,
      COLORS.white,
      1.3
    );
  }
  slide.addText(code, {
    x: x + 0.18,
    y: y + 0.52,
    w: w - 0.36,
    h: h - 0.68,
    fontFace: "Courier New",
    fontSize,
    color: dark ? COLORS.white : COLORS.deepBlue,
    margin: 0,
    breakLine: false,
    valign: "top",
  });
}

function addSectionPanel(slide, title, body, page, accent = COLORS.orange) {
  addLightChrome(slide, page, "Section", accent);
  slide.addShape(pptx.ShapeType.rect, {
    x: 0.7,
    y: 1.15,
    w: 0.16,
    h: 4.9,
    fill: { color: accent },
    line: lineColor(accent),
  });
  slide.addText(title, {
    x: 1.15,
    y: 1.38,
    w: 6.1,
    h: 1.1,
    fontFace: "Arial",
    fontSize: 25,
    bold: true,
    color: COLORS.deepBlue,
    margin: 0,
  });
  slide.addText(body, {
    x: 1.18,
    y: 2.7,
    w: 5.8,
    h: 1.25,
    fontFace: "Arial",
    fontSize: 13,
    color: COLORS.darkGrey,
    margin: 0,
  });
}

function addHorizontalFlow(slide, y, steps, accent = COLORS.orange) {
  const usableW = 11.88;
  const chevronW = 0.16;
  const gap = 0.15;
  const boxW = (usableW - (steps.length - 1) * (chevronW + gap)) / steps.length;
  const boxH = 0.92;
  const startX = 0.72;
  steps.forEach((step, idx) => {
    const x = startX + idx * (boxW + chevronW + gap);
    slide.addShape(pptx.ShapeType.roundRect, {
      x,
      y,
      w: boxW,
      h: boxH,
      rectRadius: 0.06,
      fill: { color: idx % 2 === 0 ? COLORS.lightGrey : COLORS.white },
      line: { color: COLORS.midGrey, pt: 1 },
    });
    slide.addText(step, {
      x: x + 0.12,
      y: y + 0.17,
      w: boxW - 0.24,
      h: boxH - 0.24,
      fontFace: "Arial",
      fontSize: steps.length > 5 ? 10.2 : 11.2,
      bold: true,
      color: COLORS.deepBlue,
      align: "center",
      margin: 0,
      valign: "mid",
    });
    if (idx < steps.length - 1) {
      slide.addShape(pptx.ShapeType.chevron, {
        x: x + boxW + 0.07,
        y: y + 0.28,
        w: chevronW,
        h: 0.36,
        fill: { color: accent },
        line: lineColor(accent),
      });
    }
  });
}

function addBandLadder(slide, x, y, w, bands) {
  const bandH = 0.66;
  bands.forEach((band, idx) => {
    const top = y + idx * (bandH + 0.11);
    slide.addShape(pptx.ShapeType.roundRect, {
      x,
      y: top,
      w,
      h: bandH,
      rectRadius: 0.05,
      fill: { color: band.fill },
      line: lineColor(band.fill),
    });
    slide.addText(band.label, {
      x: x + 0.18,
      y: top + 0.12,
      w: 2.18,
      h: 0.2,
      fontFace: "Arial",
      fontSize: 12,
      bold: true,
      color: band.color || COLORS.white,
      margin: 0,
    });
    slide.addText(band.body, {
      x: x + 2.58,
      y: top + 0.11,
      w: w - 2.86,
      h: 0.24,
      fontFace: "Arial",
      fontSize: 10.3,
      color: band.color || COLORS.white,
      margin: 0,
    });
  });
}

function addSvg(slide, svg, x, y, w, h) {
  slide.addImage({
    data: svgToDataUri(svg),
    x,
    y,
    w,
    h,
  });
}

function visualFrameworkSvg() {
  return `
  <svg xmlns="http://www.w3.org/2000/svg" width="1100" height="320" viewBox="0 0 1100 320">
    <rect x="0" y="0" width="1100" height="320" rx="24" fill="#F6F6F6"/>
    <rect x="40" y="52" width="220" height="210" rx="20" fill="#FFFFFF" stroke="#D9D9D9" stroke-width="2"/>
    <rect x="310" y="52" width="220" height="210" rx="20" fill="#FFFFFF" stroke="#D9D9D9" stroke-width="2"/>
    <rect x="580" y="52" width="220" height="210" rx="20" fill="#FFFFFF" stroke="#D9D9D9" stroke-width="2"/>
    <rect x="850" y="52" width="210" height="210" rx="20" fill="#FFFFFF" stroke="#D9D9D9" stroke-width="2"/>
    <rect x="40" y="52" width="220" height="16" fill="#FA4616"/>
    <rect x="310" y="52" width="220" height="16" fill="#0BA2B3"/>
    <rect x="580" y="52" width="220" height="16" fill="#1E6482"/>
    <rect x="850" y="52" width="210" height="16" fill="#DA9100"/>
    <text x="150" y="110" font-family="Arial" font-size="28" font-weight="700" fill="#182126" text-anchor="middle">Prompt</text>
    <text x="420" y="110" font-family="Arial" font-size="28" font-weight="700" fill="#182126" text-anchor="middle">Skill</text>
    <text x="690" y="110" font-family="Arial" font-size="28" font-weight="700" fill="#182126" text-anchor="middle">Tool</text>
    <text x="955" y="108" font-family="Arial" font-size="25" font-weight="700" fill="#182126" text-anchor="middle">Automation</text>
    <text x="150" y="148" font-family="Arial" font-size="18" fill="#616161" text-anchor="middle">One-off instruction</text>
    <text x="150" y="176" font-family="Arial" font-size="18" fill="#616161" text-anchor="middle">Fast to try</text>
    <text x="150" y="204" font-family="Arial" font-size="18" fill="#616161" text-anchor="middle">Weak reuse</text>
    <text x="420" y="148" font-family="Arial" font-size="18" fill="#616161" text-anchor="middle">Workflow knowledge</text>
    <text x="420" y="176" font-family="Arial" font-size="18" fill="#616161" text-anchor="middle">Triggerable reuse</text>
    <text x="420" y="204" font-family="Arial" font-size="18" fill="#616161" text-anchor="middle">Best for repeated work</text>
    <text x="690" y="148" font-family="Arial" font-size="18" fill="#616161" text-anchor="middle">Access to capability</text>
    <text x="690" y="176" font-family="Arial" font-size="18" fill="#616161" text-anchor="middle">Spreadsheet, file, MCP</text>
    <text x="690" y="204" font-family="Arial" font-size="18" fill="#616161" text-anchor="middle">No workflow by itself</text>
    <text x="955" y="146" font-family="Arial" font-size="16" fill="#616161" text-anchor="middle">Scheduled or</text>
    <text x="955" y="168" font-family="Arial" font-size="16" fill="#616161" text-anchor="middle">event-driven</text>
    <text x="955" y="196" font-family="Arial" font-size="16" fill="#616161" text-anchor="middle">Minimal human steering</text>
    <text x="955" y="224" font-family="Arial" font-size="16" fill="#616161" text-anchor="middle">Use after the workflow</text>
    <text x="955" y="246" font-family="Arial" font-size="16" fill="#616161" text-anchor="middle">is stable</text>
  </svg>`;
}

function progressiveDisclosureSvg() {
  return `
  <svg xmlns="http://www.w3.org/2000/svg" width="1120" height="280" viewBox="0 0 1120 280">
    <rect width="1120" height="280" rx="24" fill="#F6F6F6"/>
    <rect x="34" y="80" width="170" height="120" rx="20" fill="#FFFFFF" stroke="#D9D9D9" stroke-width="2"/>
    <rect x="250" y="80" width="170" height="120" rx="20" fill="#FFFFFF" stroke="#D9D9D9" stroke-width="2"/>
    <rect x="466" y="80" width="170" height="120" rx="20" fill="#FFFFFF" stroke="#D9D9D9" stroke-width="2"/>
    <rect x="682" y="80" width="170" height="120" rx="20" fill="#FFFFFF" stroke="#D9D9D9" stroke-width="2"/>
    <rect x="898" y="80" width="188" height="120" rx="20" fill="#FFFFFF" stroke="#D9D9D9" stroke-width="2"/>
    <rect x="34" y="80" width="170" height="16" fill="#FA4616"/>
    <rect x="250" y="80" width="170" height="16" fill="#0BA2B3"/>
    <rect x="466" y="80" width="170" height="16" fill="#1E6482"/>
    <rect x="682" y="80" width="170" height="16" fill="#DA9100"/>
    <rect x="898" y="80" width="188" height="16" fill="#CC1956"/>
    <text x="119" y="132" font-family="Arial" font-size="22" font-weight="700" fill="#182126" text-anchor="middle">User request</text>
    <text x="335" y="132" font-family="Arial" font-size="22" font-weight="700" fill="#182126" text-anchor="middle">Metadata scan</text>
    <text x="551" y="132" font-family="Arial" font-size="22" font-weight="700" fill="#182126" text-anchor="middle">Choose skill</text>
    <text x="767" y="132" font-family="Arial" font-size="22" font-weight="700" fill="#182126" text-anchor="middle">Load details</text>
    <text x="992" y="132" font-family="Arial" font-size="22" font-weight="700" fill="#182126" text-anchor="middle">Produce result</text>
    <text x="119" y="165" font-family="Arial" font-size="16" fill="#616161" text-anchor="middle">"Explain this packaging change"</text>
    <text x="335" y="165" font-family="Arial" font-size="16" fill="#616161" text-anchor="middle">name + description</text>
    <text x="551" y="165" font-family="Arial" font-size="16" fill="#616161" text-anchor="middle">best workflow match</text>
    <text x="767" y="165" font-family="Arial" font-size="16" fill="#616161" text-anchor="middle">SKILL.md, refs, scripts</text>
    <text x="992" y="165" font-family="Arial" font-size="16" fill="#616161" text-anchor="middle">structured, reusable output</text>
    <polygon points="210,138 240,138 240,128 255,140 240,152 240,142 210,142" fill="#0BA2B3"/>
    <polygon points="426,138 456,138 456,128 471,140 456,152 456,142 426,142" fill="#0BA2B3"/>
    <polygon points="642,138 672,138 672,128 687,140 672,152 672,142 642,142" fill="#0BA2B3"/>
    <polygon points="858,138 888,138 888,128 903,140 888,152 888,142 858,142" fill="#0BA2B3"/>
    <text x="560" y="52" font-family="Arial" font-size="20" font-weight="700" fill="#182126" text-anchor="middle">Progressive disclosure keeps rich workflows available without loading everything up front.</text>
  </svg>`;
}

function titleStackSvg() {
  return `
  <svg xmlns="http://www.w3.org/2000/svg" width="320" height="520" viewBox="0 0 320 520">
    <rect x="0" y="0" width="320" height="520" rx="28" fill="#1E6482"/>
    <rect x="0" y="0" width="320" height="110" fill="#FA4616"/>
    <rect x="0" y="124" width="320" height="105" fill="#0BA2B3"/>
    <rect x="0" y="246" width="320" height="105" fill="#DA9100"/>
    <text x="28" y="66" font-family="Arial" font-size="30" font-weight="700" fill="#FFFFFF">Skills</text>
    <text x="28" y="190" font-family="Arial" font-size="30" font-weight="700" fill="#182126">Mental models</text>
    <text x="28" y="312" font-family="Arial" font-size="30" font-weight="700" fill="#182126">Vibe coding</text>
  </svg>`;
}

function renderSlide(page, renderer) {
  const slide = pptx.addSlide();
  renderer(slide, page);
  warnIfSlideHasOverlaps(slide, pptx);
  warnIfSlideElementsOutOfBounds(slide, pptx);
}

renderSlide(1, (slide) => {
  addDarkChrome(slide, 1, "Workshop");
  addSvg(slide, titleStackSvg(), 9.05, 0.82, 3.1, 5.2);
  addDarkTitle(
    slide,
    "Coding Agents for Business Power Users",
    "Skills, mental models, and vibe coding for pricing and licensing teams"
  );
  slide.addText("90-minute internal workshop", {
    x: 0.82,
    y: 3.3,
    w: 2.55,
    h: 0.3,
    fontFace: "Arial",
    fontSize: 11,
    bold: true,
    color: COLORS.orange,
    margin: 0,
  });
  slide.addText(
    "Audience: UiPath pricing, licensing, and adjacent commercial power users\nFocus: personal productivity, repeatable workflows, bounded helpers",
    {
      x: 0.82,
      y: 3.7,
      w: 6.2,
      h: 0.8,
      fontFace: "Arial",
      fontSize: 14,
      color: COLORS.white,
      margin: 0,
    }
  );
  addTag(slide, 0.82, 5.25, "Practical, not hype", COLORS.orange, COLORS.white, 1.7);
  addTag(slide, 2.72, 5.25, "Vendor-agnostic", COLORS.teal, COLORS.deepBlue, 1.6);
  addTag(slide, 4.52, 5.25, "UiPath-specific", COLORS.gold, COLORS.deepBlue, 1.5);
  slide.addNotes(
    [
      "Open with the frame for the session: this is not developer bootcamp, and it is not an AI trends talk.",
      "The target user is a business power user who already works with structured logic, pricing constructs, exceptions, and policy language.",
      "Signal three anchors for the session: skills, mental models, and vibe coding. The through-line is personal productivity, not platform architecture.",
      "Tell the audience they should leave with a repeatable way to spot good skill candidates, write a first SKILL.md, and decide when a lightweight helper is safe enough to build."
    ].join("\n\n")
  );
});

renderSlide(2, (slide) => {
  addLightChrome(slide, 2, "Why it matters", COLORS.orange);
  addTitle(
    slide,
    "Why this matters for pricing and licensing teams",
    "Your work is already logic-heavy, exception-heavy, and format-heavy."
  );
  addCard(slide, {
    x: 0.72,
    y: 2.42,
    w: 3.9,
    h: 2.15,
    title: "The work pattern",
    body:
      "Translate messy inputs into structured outputs.\nCompare constructs across versions.\nInterpret policy text without losing nuance.\nSurface exceptions and open questions quickly.",
    accent: COLORS.orange,
  });
  addCard(slide, {
    x: 4.72,
    y: 2.42,
    w: 3.9,
    h: 2.15,
    title: "Why prompting alone stalls",
    body:
      "Ad hoc prompts help once, then disappear.\nThe structure drifts.\nTerminology drifts.\nYou spend time re-explaining the same workflow every week.",
    accent: COLORS.teal,
  });
  addCard(slide, {
    x: 8.72,
    y: 2.42,
    w: 3.9,
    h: 2.15,
    title: "What better looks like",
    body:
      "Package the workflow, not just the output.\nReuse judgment and quality checks.\nBuild bounded helpers for tasks you can inspect and test.",
    accent: COLORS.gold,
  });
  addBulletList(slide, 0.84, 5.15, 11.6, [
    "Concrete UiPath examples: pricing memo formatting, packaging change explanation, SKU comparison, exception triage, and meeting-to-action-pack conversion.",
    "The leverage comes from repeatability and consistency, not from trying to automate everything."
  ], COLORS.orange, 12, COLORS.deepBlue, 0.52);
  slide.addNotes(
    [
      "Make this slide concrete. Pricing and licensing work is full of repeated transformations: notes to briefing, policy text to decision tree, construct A to construct B comparison, draft proposal to QA review.",
      "That is exactly the kind of work where coding agents can help, because the task is not random creativity. It is semi-structured reasoning with a preferred output shape.",
      "The mistake to avoid is treating every repeated task like a one-off prompt. Skills turn the repeatable part into reusable workflow knowledge, and vibe-coded helpers cover the small deterministic transformations around it."
    ].join("\n\n")
  );
});

renderSlide(3, (slide) => {
  addLightChrome(slide, 3, "Outcomes", COLORS.teal);
  addTitle(
    slide,
    "What attendees should be able to do after this session",
    "Know when to prompt, when to reach for a skill, and when to build a bounded helper."
  );
  addCard(slide, {
    x: 0.72,
    y: 2.28,
    w: 6.0,
    h: 3.25,
    title: "Leave with these capabilities",
    body:
      "1. Explain what a coding agent is beyond normal chat.\n2. Recognize good first skill candidates in pricing and licensing work.\n3. Write a basic SKILL.md with clear trigger behavior and outputs.\n4. Evaluate a skill using should-trigger, should-not-trigger, and ambiguous prompts.\n5. Use vibe coding safely for bounded, inspectable helpers.",
    accent: COLORS.teal,
    bodySize: 11.2,
  });
  addCard(slide, {
    x: 7.0,
    y: 2.28,
    w: 5.62,
    h: 3.25,
    title: "Session flow",
    body:
      "15 min foundations and mental models\n20 min deep dive on skills\n15 min vibe coding for business users\n20 min live demos\n15 min hands-on exercise\n5 min wrap-up and next steps",
    accent: COLORS.orange,
    bodySize: 11.2,
  });
  addTag(slide, 0.74, 5.95, "Power-user level", COLORS.deepBlue, COLORS.white, 1.5);
  addTag(slide, 2.42, 5.95, "Not developer-centric", COLORS.teal, COLORS.deepBlue, 1.9);
  addTag(slide, 4.62, 5.95, "Tomorrow-ready", COLORS.gold, COLORS.deepBlue, 1.45);
  slide.addNotes(
    [
      "Set expectations here. The goal is not mastery of a specific vendor tool. The goal is better workflow design and better judgment about when to use these tools.",
      "Call out that the session spends real time on skills because prompting without reuse hits a ceiling fast in commercial operations work.",
      "Tell the audience that the demos are intentionally mundane. They are supposed to look like real work they already do, not like showcase engineering."
    ].join("\n\n")
  );
});

renderSlide(4, (slide) => {
  addLightChrome(slide, 4, "Foundations", COLORS.orange);
  addTitle(
    slide,
    "What coding agents are",
    "Not just chat that writes code."
  );
  addHorizontalFlow(slide, 2.35, [
    "Interpret request",
    "Inspect context",
    "Follow workflow",
    "Use tools or files",
    "Produce artifact"
  ]);
  addCard(slide, {
    x: 0.72,
    y: 4.05,
    w: 4.0,
    h: 1.85,
    title: "Normal chat",
    body:
      "Great for explanation, drafting, and brainstorming.\nWeak at repeatable multi-step work unless you restate the workflow every time.",
    accent: COLORS.orange,
  });
  addCard(slide, {
    x: 4.86,
    y: 4.05,
    w: 4.0,
    h: 1.85,
    title: "Coding agent",
    body:
      "Can work through steps, inspect files, create structured outputs, and use tools as part of the task.",
    accent: COLORS.teal,
  });
  addCard(slide, {
    x: 9.0,
    y: 4.05,
    w: 3.62,
    h: 1.85,
    title: "Real unlock",
    body:
      "Externalize the workflow.\nMake the method reusable.\nKeep the human in charge of judgment.",
    accent: COLORS.gold,
  });
  slide.addNotes(
    [
      "Stress the difference between output generation and workflow execution. A coding agent is useful because it can carry process, context, and tools together.",
      "For this audience, the important shift is not 'learn to code.' It is 'make your reasoning workflow explicit enough that an agent can help carry it.'",
      "That is why skills matter: they package the repeated method so the user does not have to rebuild it in every prompt."
    ].join("\n\n")
  );
});

renderSlide(5, (slide) => {
  addLightChrome(slide, 5, "Foundations", COLORS.teal);
  addTitle(
    slide,
    "Prompt vs Skill vs Tool vs Automation",
    "These are complementary layers, not competing buzzwords."
  );
  addSvg(slide, visualFrameworkSvg(), 0.72, 2.12, 11.82, 3.45);
  addBulletList(slide, 0.82, 5.95, 11.2, [
    "Tools give access. Skills give workflow knowledge. Automations run a workflow without repeated human steering.",
    "For most business users, the immediate win is moving from one-off prompt to reusable skill. Automation is usually a later step."
  ], COLORS.teal, 11.5, COLORS.deepBlue, 0.48);
  slide.addNotes(
    [
      "This framework prevents category confusion. People often call everything a prompt, or everything an agent, and then wonder why the results are inconsistent.",
      "The clean mental model is: prompt is the request, skill is the reusable method, tool is the capability access, automation is repeated execution on a schedule or trigger.",
      "The recommendation for this audience is to stabilize the skill before talking about automation."
    ].join("\n\n")
  );
});

renderSlide(6, (slide) => {
  addLightChrome(slide, 6, "Foundations", COLORS.orange);
  addTitle(
    slide,
    "Where business users should and should not use coding agents",
    "Use them where the artifact is inspectable and the cost of error is manageable."
  );
  addCard(slide, {
    x: 0.72,
    y: 2.22,
    w: 5.92,
    h: 3.8,
    title: "Good fits",
    body:
      "Drafting internal pricing memos\nSummarizing packaging changes\nConverting policy text into a draft decision tree\nStandardizing SKU comparison tables\nRunning QA review checklists against structured drafts\nTurning meeting notes into actions, owners, and risks",
    accent: COLORS.teal,
    bodySize: 11.6,
  });
  addCard(slide, {
    x: 6.78,
    y: 2.22,
    w: 5.84,
    h: 3.8,
    title: "Do not start here",
    body:
      "Final legal interpretation\nCompliance-sensitive logic with no review step\nOpaque automations with hidden side effects\nLarge fragile codebases you cannot inspect\nAnything you cannot sample-test before using operationally",
    accent: COLORS.orange,
    bodySize: 11.6,
  });
  addTag(slide, 0.74, 6.18, "Rule of thumb", COLORS.deepBlue, COLORS.white, 1.45);
  slide.addText(
    "Use coding agents when you can inspect the artifact, run a test, or verify a sample.",
    {
      x: 2.35,
      y: 6.17,
      w: 7.8,
      h: 0.2,
      fontFace: "Arial",
      fontSize: 12.5,
      bold: true,
      color: COLORS.deepBlue,
      margin: 0,
    }
  );
  slide.addNotes(
    [
      "This is the guardrail slide. It gives the audience permission to use the tools aggressively in low-risk, high-repeatability workflows while staying conservative where the risk is real.",
      "The litmus test is inspectability. If they cannot tell whether the result is good, they should not use vibe coding or automation on that task yet.",
      "Frame this as maturity, not fear. Start where feedback is fast and visible."
    ].join("\n\n")
  );
});

renderSlide(7, (slide) => {
  addLightChrome(slide, 7, "Skills", COLORS.orange);
  addTitle(
    slide,
    "Mental models for skills",
    "A skill is packaged workflow knowledge."
  );
  addCard(slide, {
    x: 0.72,
    y: 2.24,
    w: 2.9,
    h: 2.72,
    title: "Recipe",
    body:
      "The model still does the cooking.\nThe skill gives it the repeatable method.",
    accent: COLORS.orange,
  });
  addCard(slide, {
    x: 3.82,
    y: 2.24,
    w: 2.9,
    h: 2.72,
    title: "SOP",
    body:
      "It captures 'how we do this here' for a specific workflow.",
    accent: COLORS.teal,
  });
  addCard(slide, {
    x: 6.92,
    y: 2.24,
    w: 2.9,
    h: 2.72,
    title: "Judgment pack",
    body:
      "It bundles heuristics, constraints, examples, and quality checks.",
    accent: COLORS.gold,
  });
  addCard(slide, {
    x: 10.02,
    y: 2.24,
    w: 2.6,
    h: 2.72,
    title: "Module",
    body:
      "Good skills have clear triggers, boundaries, and an expected output shape.",
    accent: COLORS.magenta,
  });
  slide.addText(
    "Skills are not extra intelligence. They are better workflow packaging.",
    {
      x: 0.74,
      y: 5.48,
      w: 8.2,
      h: 0.3,
      fontFace: "Arial",
      fontSize: 16,
      bold: true,
      color: COLORS.deepBlue,
      margin: 0,
    }
  );
  addBulletList(slide, 0.82, 5.95, 11.4, [
    "That packaging is what makes the workflow reusable across tasks, not just repeatable for one user in one moment.",
    "The narrow, well-scoped skill usually beats the broad, vague skill because the trigger and outcome are easier to recognize."
  ], COLORS.orange, 11.5, COLORS.deepBlue, 0.48);
  slide.addNotes(
    [
      "This slide reframes the word skill away from magic. The model is still reasoning. The skill just gives the reasoning a stable operating procedure.",
      "That is why skills can capture judgment. A good skill does not only say what steps to run. It also says what to watch for, when not to use it, and what a good result looks like.",
      "For this audience, that is the bridge from prompting to repeatable workflow design."
    ].join("\n\n")
  );
});

renderSlide(8, (slide) => {
  addLightChrome(slide, 8, "Skills", COLORS.teal);
  addTitle(
    slide,
    "Vendor-agnostic skill architecture and triggering",
    "Metadata first. Full instructions only when the workflow is relevant."
  );
  addSvg(slide, progressiveDisclosureSvg(), 0.68, 2.08, 11.95, 3.1);
  addCard(slide, {
    x: 0.72,
    y: 5.42,
    w: 6.02,
    h: 0.92,
    title: "Shared pattern",
    body:
      "Codex and Claude both rely on metadata and progressive loading so the detailed instructions are pulled in only when the task matches.",
    accent: COLORS.teal,
    bodySize: 11.2,
  });
  addCard(slide, {
    x: 6.92,
    y: 5.42,
    w: 5.7,
    h: 0.92,
    title: "Why it matters",
    body:
      "Better trigger precision, less context bloat, and cleaner separation between workflow knowledge and raw capability.",
    accent: COLORS.orange,
    bodySize: 11.2,
  });
  slide.addNotes(
    [
      "Ground this slide in the documentation: both vendors start from metadata, especially name and description, then load richer instructions only after the skill is selected.",
      "That is why descriptions matter so much. They are part of the retrieval and selection logic, not just friendly labels for humans.",
      "Explain progressive disclosure in business terms: keep the workflow catalog available without making every task pay the cost of loading every instruction."
    ].join("\n\n")
  );
});

renderSlide(9, (slide) => {
  addLightChrome(slide, 9, "Skills", COLORS.orange);
  addTitle(
    slide,
    "Claude and Codex: same core pattern, different product shapes",
    "Teach the shared architecture without pretending the products are identical."
  );
  addCard(slide, {
    x: 0.72,
    y: 2.3,
    w: 5.75,
    h: 3.25,
    title: "Codex",
    body:
      "Current product term: skills\nCore package: SKILL.md plus optional scripts, references, assets, and optional openai.yaml metadata\nTriggering: explicit or implicit based on description\nGuidance emphasis: clear scope, narrow focus, instruction-first unless scripts are needed",
    accent: COLORS.orange,
    bodySize: 11,
  });
  addCard(slide, {
    x: 6.86,
    y: 2.3,
    w: 5.75,
    h: 3.25,
    title: "Claude",
    body:
      "Current docs foreground both skills and subagents depending on workflow\nShared idea: packaged instructions with metadata, triggerability, and progressive loading\nSelection quality still depends on clear descriptions and boundaries\nUse the common pattern, then map to the product's current naming",
    accent: COLORS.teal,
    bodySize: 11,
  });
  addTag(slide, 0.76, 5.9, "Teaching move", COLORS.deepBlue, COLORS.white, 1.4);
  slide.addText(
    "Explain the cross-vendor architecture first; then point out the surface-level naming and packaging differences.",
    {
      x: 2.3,
      y: 5.9,
      w: 9.7,
      h: 0.25,
      fontFace: "Arial",
      fontSize: 11.5,
      color: COLORS.deepBlue,
      margin: 0,
    }
  );
  slide.addNotes(
    [
      "Be explicit that the deck is vendor-agnostic by design. The common pattern is more important than memorizing product labels.",
      "For Claude, note the current naming nuance instead of flattening it away. That makes the training more accurate and helps attendees reason from first principles.",
      "The core message is stable: descriptions drive selection, narrow packaging improves recall, and progressive loading prevents unnecessary instruction overhead."
    ].join("\n\n")
  );
});

renderSlide(10, (slide) => {
  addLightChrome(slide, 10, "Skills", COLORS.teal);
  addTitle(
    slide,
    "Anatomy of a good skill",
    "The description carries trigger behavior. The body carries workflow discipline."
  );
  addCard(slide, {
    x: 0.72,
    y: 2.26,
    w: 4.35,
    h: 3.92,
    title: "What belongs in the skill",
    body:
      "Name: specific enough to be memorable\nDescription: clear should-trigger and should-not-trigger boundaries\nPurpose: the workflow outcome\nInputs: what the user must provide\nWorkflow: repeatable steps\nOutput: structure and ordering\nQuality checks: what good looks like",
    accent: COLORS.teal,
    bodySize: 11,
  });
  addCodeBlock(
    slide,
    5.28,
    2.22,
    7.32,
    4.02,
    excerpt(DEMO1_SKILL, 26),
    "Annotated example",
    true
  );
  slide.addNotes(
    [
      "Use the example to show why the description is operationally important. It is not just documentation. It affects trigger quality.",
      "Call out the should-not-trigger boundary explicitly. Business users often omit that line, and the result is a broad skill that gets used at the wrong time.",
      "Also stress the quality checks. A good skill should tell the agent how to know the output is acceptable."
    ].join("\n\n")
  );
});

renderSlide(11, (slide) => {
  addLightChrome(slide, 11, "Skills", COLORS.orange);
  addTitle(
    slide,
    "Good skill candidate vs bad skill candidate",
    "The best first skills are narrow, repeated, and easy to verify."
  );
  addCard(slide, {
    x: 0.72,
    y: 2.18,
    w: 5.95,
    h: 3.95,
    title: "Good candidates",
    body:
      "Repeated every week\nOne clear output structure\nKnown inputs\nDomain terminology matters\nHuman can check quality quickly\nExamples: pricing memo formatter, packaging change explainer, terminology normalizer, meeting-to-action-pack",
    accent: COLORS.green,
    bodySize: 11.4,
  });
  addCard(slide, {
    x: 6.86,
    y: 2.18,
    w: 5.75,
    h: 3.95,
    title: "Bad candidates",
    body:
      "Too broad to describe cleanly\nTouches many unrelated workflows\nRequires hidden system state\nHigh-stakes final decision with no review loop\nCannot define what 'good' means\nExamples: 'handle all licensing questions' or 'automate deal desk'",
    accent: COLORS.magenta,
    bodySize: 11.4,
  });
  slide.addNotes(
    [
      "This is the slide to push discipline. People naturally reach for broad skills because broad feels powerful. Broad is usually weak.",
      "A good business-user skill is closer to a reusable formatter, explainer, or reviewer than to a giant catch-all assistant.",
      "If the skill description starts reading like a whole job family, split it."
    ].join("\n\n")
  );
});

renderSlide(12, (slide) => {
  addLightChrome(slide, 12, "Skills", COLORS.teal);
  addTitle(
    slide,
    "Instruction-only vs script-backed",
    "Start with instructions unless the task needs deterministic transformation or external tooling."
  );
  addCard(slide, {
    x: 0.72,
    y: 2.3,
    w: 5.95,
    h: 3.5,
    title: "Instruction-only is enough when...",
    body:
      "The task is mostly reasoning, structure, rewriting, normalization, or checklist review.\n\nUiPath examples:\nPricing memo formatter\nPackaging change explainer\nCommercial terminology normalizer\nPricing QA checklist reviewer",
    accent: COLORS.orange,
    bodySize: 11,
  });
  addCard(slide, {
    x: 6.86,
    y: 2.3,
    w: 5.75,
    h: 3.5,
    title: "Use a script when...",
    body:
      "You need deterministic parsing, repeatable comparison logic, file transformation, or a small calculator.\n\nUiPath examples:\nSKU comparison helper\nDecision-tree builder from structured policy inputs\nConstruct comparison utility\nEntitlement mapping helper",
    accent: COLORS.teal,
    bodySize: 11,
  });
  addTag(slide, 0.76, 6.05, "Decision rule", COLORS.deepBlue, COLORS.white, 1.45);
  slide.addText(
    "If the output should be identical for the same structured input, or if the task needs a helper program, script-backed becomes a better fit.",
    {
      x: 2.32,
      y: 6.03,
      w: 10.0,
      h: 0.3,
      fontFace: "Arial",
      fontSize: 11.4,
      color: COLORS.deepBlue,
      margin: 0,
    }
  );
  slide.addNotes(
    [
      "This slide gives the audience a practical decision matrix without getting lost in implementation detail.",
      "The recommendation is conservative: start with instructions. If you hit deterministic transformation or repeated structured comparison, add a script.",
      "That sequence matters because it forces you to understand the workflow before you start building helper code around it."
    ].join("\n\n")
  );
});

renderSlide(13, (slide) => {
  addLightChrome(slide, 13, "Skills", COLORS.orange);
  addTitle(
    slide,
    "How to evaluate whether a skill is working",
    "Test trigger behavior and output quality separately."
  );
  addCard(slide, {
    x: 0.72,
    y: 2.2,
    w: 3.8,
    h: 3.58,
    title: "Should trigger",
    body:
      "\"Summarize these packaging notes into an internal stakeholder brief.\"\n\"Turn this licensing policy text into a draft decision tree.\"\n\"Normalize this commercial language to approved terminology.\"",
    accent: COLORS.green,
    bodySize: 10.4,
  });
  addCard(slide, {
    x: 4.76,
    y: 2.2,
    w: 3.8,
    h: 3.58,
    title: "Should not trigger",
    body:
      "\"Draft the final contract clause.\"\n\"Pull the latest product roadmap.\"\n\"Handle every pricing question in this thread.\"",
    accent: COLORS.orange,
    bodySize: 10.4,
  });
  addCard(slide, {
    x: 8.8,
    y: 2.2,
    w: 3.8,
    h: 3.58,
    title: "Ambiguous cases",
    body:
      "\"Compare these two offer notes and tell me what matters.\"\nAsk: should the comparison helper trigger, or the explainer skill, or neither?",
    accent: COLORS.magenta,
    bodySize: 10.4,
  });
  addBulletList(slide, 0.82, 6.02, 11.4, [
    "Then check output quality: structure consistency, terminology control, edge-case handling, and whether assumptions are flagged.",
    "Keep the catalog sparse. Too many overlapping skills make selection and recall worse."
  ], COLORS.orange, 11.5, COLORS.deepBlue, 0.45);
  slide.addNotes(
    [
      "This is where evaluation becomes operational. A skill can produce good outputs and still be a bad skill if it triggers at the wrong time.",
      "Tell the audience to test three prompt buckets: should-trigger, should-not-trigger, and ambiguous. That is the easiest way to improve the description and boundaries.",
      "Also note the catalog design point: overlapping skills hurt selection quality. Splitting and sharpening usually beats piling on."
    ].join("\n\n")
  );
});

renderSlide(14, (slide) => {
  addLightChrome(slide, 14, "Skills", COLORS.teal);
  addTitle(
    slide,
    "Business-user maturity model",
    "The progression is from better requests to reusable workflow design."
  );
  addBandLadder(slide, 0.78, 2.15, 11.7, [
    {
      fill: COLORS.deepBlue,
      label: "Level 1  Prompt user",
      body: "One-off prompting for drafts, summaries, and questions.",
    },
    {
      fill: COLORS.darkBlue,
      label: "Level 2  Structured prompt user",
      body: "Uses repeatable prompt patterns, checklists, and output formats.",
    },
    {
      fill: COLORS.tealDark,
      label: "Level 3  Skill user",
      body: "Uses existing skills reliably for repeated workflows.",
    },
    {
      fill: COLORS.orange,
      label: "Level 4  Skill author",
      body: "Writes and refines personal skills with boundaries and quality checks.",
      color: COLORS.white,
    },
    {
      fill: COLORS.gold,
      label: "Level 5  Workflow designer",
      body: "Combines prompts, skills, tools, and bounded helpers into repeatable operating flows.",
      color: COLORS.deepBlue,
    },
  ]);
  slide.addNotes(
    [
      "Use this maturity model to normalize the learning curve. No one needs to jump from prompting straight into automation or engineering.",
      "For most of this audience, the realistic next step is level three or four: use skills well, then author a first personal skill.",
      "Level five only matters after the smaller pieces are stable."
    ].join("\n\n")
  );
});

renderSlide(15, (slide) => {
  addLightChrome(slide, 15, "Vibe coding", COLORS.orange);
  addTitle(
    slide,
    "Vibe coding for business users",
    "Useful when you can inspect the artifact, run a sample, and iterate quickly."
  );
  addHorizontalFlow(slide, 2.3, [
    "Define bounded task",
    "Generate a first helper",
    "Test on sample input",
    "Inspect output",
    "Refine"
  ], COLORS.orange);
  addCard(slide, {
    x: 0.72,
    y: 4.18,
    w: 5.92,
    h: 1.9,
    title: "Where it shines",
    body:
      "Formatters, transformers, comparison helpers, checklist reviewers, small calculators, and structured internal documentation helpers.",
    accent: COLORS.teal,
    bodySize: 11.3,
  });
  addCard(slide, {
    x: 6.88,
    y: 4.18,
    w: 5.72,
    h: 1.9,
    title: "What it is not",
    body:
      "Blind trust in generated code. The user still owns inspection, test cases, and deciding whether the helper is safe enough to keep.",
    accent: COLORS.orange,
    bodySize: 11.3,
  });
  slide.addNotes(
    [
      "Define vibe coding in business-user language: co-creating a lightweight helper conversationally, without pretending you are doing formal software engineering.",
      "The important constraint is boundedness. If the task has a clear input, clear output, and sample tests, vibe coding can be productive.",
      "If you cannot inspect the artifact or sample the behavior, the process stops being safe very quickly."
    ].join("\n\n")
  );
});

renderSlide(16, (slide) => {
  addLightChrome(slide, 16, "Vibe coding", COLORS.teal);
  addTitle(
    slide,
    "Vibe coding safety ladder",
    "Climb only as far as your ability to test and inspect will support."
  );
  addBandLadder(slide, 0.78, 2.12, 11.7, [
    {
      fill: COLORS.green,
      label: "1  Formatting helpers",
      body: "Low risk. Inspect the output directly.",
      color: COLORS.deepBlue,
    },
    {
      fill: COLORS.teal,
      label: "2  Comparators and calculators",
      body: "Still strong if you can validate with sample cases.",
      color: COLORS.deepBlue,
    },
    {
      fill: COLORS.darkBlue,
      label: "3  File transformers",
      body: "Safe when inputs are structured and outputs are reviewable.",
    },
    {
      fill: COLORS.orange,
      label: "4  Small workflow tools",
      body: "Use only with test inputs and clear rollback behavior.",
    },
    {
      fill: COLORS.magenta,
      label: "5  Integrations or high-stakes logic",
      body: "Stop unless you have review, tests, and operational ownership.",
    },
  ]);
  slide.addShape(pptx.ShapeType.line, {
    x: 0.8,
    y: 4.62,
    w: 11.66,
    h: 0,
    line: { color: COLORS.orange, pt: 2.2, dash: "dash" },
  });
  slide.addText("Most business-user wins happen above the line.", {
    x: 7.9,
    y: 6.12,
    w: 4.0,
    h: 0.2,
    fontFace: "Arial",
    fontSize: 10.5,
    bold: true,
    color: COLORS.orange,
    margin: 0,
    align: "right",
  });
  slide.addNotes(
    [
      "This ladder keeps the conversation practical. Most of the value is in levels one through three, where the artifacts are easy to inspect and mistakes are easy to catch.",
      "It also gives users a clean stop condition: if they are about to touch integrations, hidden state, or high-stakes logic, they need a different operating model.",
      "That is not a failure. It is good boundary management."
    ].join("\n\n")
  );
});

renderSlide(17, (slide) => {
  addLightChrome(slide, 17, "UiPath use cases", COLORS.orange);
  addTitle(
    slide,
    "UiPath-specific skill opportunities",
    "Eight realistic workflows for pricing and licensing power users."
  );
  const cases = [
    ["Pricing memo formatter", "Notes -> internal briefing", COLORS.orange],
    ["Packaging change explainer", "Old/new text -> change summary + FAQ", COLORS.teal],
    ["License policy decision-tree builder", "Rules -> draft flow", COLORS.gold],
    ["SKU comparison helper", "Offer A/B -> normalized deltas", COLORS.magenta],
    ["Exception triage helper", "Scenario -> questions + review path", COLORS.deepBlue],
    ["Commercial terminology normalizer", "Messy wording -> approved language", COLORS.green],
    ["Pricing QA checklist reviewer", "Draft -> issues against checklist", COLORS.darkBlue],
    ["Meeting-to-action-pack converter", "Meeting notes -> owners, risks, follow-ups", COLORS.tealDark],
  ];
  cases.forEach((entry, idx) => {
    const col = idx % 4;
    const row = Math.floor(idx / 4);
    addCard(slide, {
      x: 0.72 + col * 3.06,
      y: 2.22 + row * 1.84,
      w: 2.82,
      h: 1.58,
      title: entry[0],
      body: entry[1],
      accent: entry[2],
      titleSize: 11.6,
      bodySize: 9.6,
    });
  });
  slide.addNotes(
    [
      "Walk quickly through all eight so the audience sees breadth, but keep emphasizing the same filters: repeated, bounded, inspectable, and domain-specific enough to benefit from captured terminology and checks.",
      "Point out that not all of these need scripts. Several are instruction-only because the hard part is structure and judgment, not computation.",
      "The important shift is to start seeing your recurring work as skill candidates instead of as prompt chores."
    ].join("\n\n")
  );
});

renderSlide(18, (slide) => {
  addLightChrome(slide, 18, "UiPath use cases", COLORS.teal);
  addTitle(
    slide,
    "Three worked examples",
    "Show the problem, input, output, and whether the first version should be instruction-only or script-backed."
  );
  addCard(slide, {
    x: 0.72,
    y: 2.2,
    w: 4.0,
    h: 3.78,
    title: "Pricing memo formatter",
    body:
      "Problem: raw notes become inconsistent briefings.\nInput: deal notes, packaging context, audience.\nOutput: summary, implications, asks, open questions.\nType: instruction-only first.\nWhy good: repeated, visible quality bar, fast review cycle.",
    accent: COLORS.orange,
    bodySize: 10.7,
  });
  addCard(slide, {
    x: 4.9,
    y: 2.2,
    w: 4.0,
    h: 3.78,
    title: "Exception triage helper",
    body:
      "Problem: non-standard scenario review starts from scratch each time.\nInput: scenario, requested exception, known policy.\nOutput: assumptions, missing facts, likely review path.\nType: instruction-only.\nWhy good: packages judgment and question discipline.",
    accent: COLORS.teal,
    bodySize: 10.7,
  });
  addCard(slide, {
    x: 9.08,
    y: 2.2,
    w: 3.54,
    h: 3.78,
    title: "SKU comparison helper",
    body:
      "Problem: side-by-side comparisons are tedious and error-prone.\nInput: structured construct data.\nOutput: normalized table + meaningful deltas.\nType: script-backed.\nWhy good: deterministic comparison logic is useful and testable.",
    accent: COLORS.gold,
    bodySize: 10.7,
  });
  slide.addNotes(
    [
      "These examples show three distinct patterns: formatting, judgment support, and deterministic comparison.",
      "Use them to reinforce the instruction-only versus script-backed decision. The moment the logic becomes structured comparison, a tiny helper starts making more sense.",
      "Everything here is still personal productivity. None of these examples require a platform rollout to start being useful."
    ].join("\n\n")
  );
});

renderSlide(19, (slide) => {
  addDarkChrome(slide, 19, "Demo 1");
  addDarkTitle(
    slide,
    "Demo 1: from repeated packaging notes to a reusable skill",
    "Same business problem. Better structure, better consistency, better reuse."
  );
  addCodeBlock(
    slide,
    0.82,
    3.0,
    3.65,
    3.1,
    "# Messy packaging notes\n\n- Rename to Platform Starter\n- Test automation becomes an add-on\n- Non-production = sandbox only\n- Legacy renewals may stay through term\n- Need a short internal summary for pricing, licensing ops, and enablement",
    "Messy input",
    true,
    7.6
  );
  addCodeBlock(
    slide,
    4.76,
    3.0,
    3.65,
    3.1,
    "---\nname: packaging-change-explainer\ndescription: use for packaging updates that need a standard internal summary; do not use for final policy interpretation.\n---\n\n# Workflow\n1. Separate rename vs real entitlement change\n2. Call out who is affected\n3. Draft FAQ and open questions\n4. Use standard output sections",
    "Skill",
    true,
    7.6
  );
  addCodeBlock(
    slide,
    8.7,
    3.0,
    3.6,
    3.1,
    "## Executive summary\nPart rename, part real entitlement change.\n\n## What changed\n- Attended rights no longer implied\n- Test automation moved to add-on\n- Non-production language tightened\n\n## Stakeholder implications\nPricing, licensing ops, and enablement all need aligned language.",
    "Structured output",
    true,
    7.6
  );
  slide.addText("Demo arc: ad hoc prompt -> drift -> add skill -> stable format + better stakeholder relevance", {
    x: 0.82,
    y: 6.45,
    w: 11.1,
    h: 0.2,
    fontFace: "Arial",
    fontSize: 11.2,
    color: COLORS.white,
    margin: 0,
  });
  slide.addNotes(
    [
      "Run this demo as a reliability story, not as a magic trick.",
      "Start with the messy packaging notes and ask the agent to summarize them ad hoc. Show that the result is acceptable but too generic and too unstable to trust as a repeated operating pattern.",
      "Then introduce the skill and rerun the task. Explain what the skill actually added: trigger boundaries, required sections, terminology control, and explicit quality checks.",
      "Learning goal: the value is not more intelligence. It is more reusable workflow knowledge."
    ].join("\n\n")
  );
});

renderSlide(20, (slide) => {
  addDarkChrome(slide, 20, "Demo 2");
  addDarkTitle(
    slide,
    "Demo 2: vibe-code a lightweight comparison helper",
    "Bounded task, structured inputs, sample tests, inspectable output."
  );
  addCodeBlock(
    slide,
    0.82,
    3.0,
    3.45,
    3.02,
    "{\n  \"name\": \"Platform Starter\",\n  \"metric\": \"named_builder_seats\",\n  \"included_units\": 3,\n  \"test_automation\": \"add-on only\"\n}\n\n---\n\n{\n  \"name\": \"Automation Pack\",\n  \"metric\": \"bundle\",\n  \"included_units\": \"limited attended rights\",\n  \"test_automation\": \"bundled\"\n}",
    "Sample inputs",
    true,
    7.6
  );
  addCodeBlock(
    slide,
    4.56,
    3.0,
    3.45,
    3.02,
    "compare_constructs.py\n\n1. Load JSON\n2. Compare shared fields\n3. Emit markdown table\n4. Flag meaningful deltas",
    "Helper shape",
    true,
    8.0
  );
  addCodeBlock(
    slide,
    8.3,
    3.0,
    3.98,
    3.02,
    "# Comparison: Platform Starter vs Automation Pack\n\n| Field | Left | Right |\n| included_units | 3 | limited attended rights |\n| metric | named_builder_seats | bundle |\n| test_automation | add-on only | bundled |\n\n## Meaningful delta\nPlatform Starter separates functionality that Automation Pack bundled.",
    "Output",
    true,
    7.4
  );
  slide.addText("Demo arc: define comparison goal -> generate helper -> run sample inputs -> inspect output -> refine field handling", {
    x: 0.82,
    y: 6.4,
    w: 11.2,
    h: 0.2,
    fontFace: "Arial",
    fontSize: 11.1,
    color: COLORS.white,
    margin: 0,
  });
  slide.addNotes(
    [
      "This demo is the vibe-coding example. Keep it deliberately small and testable.",
      "State the task in plain business-user language: compare two licensing constructs, normalize the fields, and highlight what materially changed.",
      "Generate the first version, run it against the sample inputs, and inspect the output. If the output is noisy, refine the field list or delta logic live.",
      "Learning goal: business users can co-create lightweight helpers when the task is bounded, inspectable, and supported by sample tests."
    ].join("\n\n")
  );
});

renderSlide(21, (slide) => {
  addLightChrome(slide, 21, "Exercise", COLORS.orange);
  addTitle(
    slide,
    "Hands-on exercise: design your first skill",
    "10 minutes. Pick one workflow you personally repeat."
  );
  addCard(slide, {
    x: 0.72,
    y: 2.24,
    w: 5.95,
    h: 3.92,
    title: "Define these six things",
    body:
      "1. Repeated workflow\n2. Trigger phrases\n3. Inputs\n4. Desired output\n5. Quality checks\n6. Instruction-only or script-backed",
    accent: COLORS.orange,
    bodySize: 12,
  });
  addCard(slide, {
    x: 6.86,
    y: 2.24,
    w: 5.75,
    h: 3.92,
    title: "Facilitator prompt",
    body:
      "Pick something you did twice in the last two weeks.\nIf you cannot define the output shape, the skill is still too vague.\nIf you cannot imagine a should-not-trigger case, the description is still too broad.\nUse the starter template, not a blank page.",
    accent: COLORS.teal,
    bodySize: 11.3,
  });
  addTag(slide, 0.76, 6.32, "Starter asset", COLORS.deepBlue, COLORS.white, 1.3);
  slide.addText("`exercise/first_skill_template.md`", {
    x: 2.18,
    y: 6.3,
    w: 3.5,
    h: 0.22,
    fontFace: "Courier New",
    fontSize: 11,
    color: COLORS.deepBlue,
    margin: 0,
  });
  slide.addNotes(
    [
      "Keep the exercise practical. Ask them to choose a workflow they personally own, not a hypothetical team-wide platform problem.",
      "Walk the room with two coaching questions: what should trigger this skill, and how will you know the output is good?",
      "If someone proposes something too broad, help them narrow it to a concrete artifact and output structure."
    ].join("\n\n")
  );
});

renderSlide(22, (slide) => {
  addLightChrome(slide, 22, "Next steps", COLORS.teal);
  addTitle(
    slide,
    "Next steps",
    "Turn one repeated workflow into something reusable this month."
  );
  addHorizontalFlow(slide, 2.28, [
    "Identify",
    "Design",
    "Build",
    "Test",
    "Refine",
    "Reuse"
  ], COLORS.teal);
  addCard(slide, {
    x: 0.72,
    y: 4.2,
    w: 6.05,
    h: 1.82,
    title: "First 30-day target",
    body:
      "Pick one narrow workflow, write a first SKILL.md, test it on three should-trigger prompts, three should-not-trigger prompts, and one ambiguous case, then refine the description.",
    accent: COLORS.orange,
    bodySize: 11.3,
  });
  addCard(slide, {
    x: 6.96,
    y: 4.2,
    w: 5.66,
    h: 1.82,
    title: "Personal productivity rule",
    body:
      "Do not try to automate your whole job. Build one reusable recipe, prove it works, then decide whether a small helper or automation is warranted.",
    accent: COLORS.teal,
    bodySize: 11.3,
  });
  slide.addNotes(
    [
      "End the core session with a realistic target. One good skill is more useful than a folder full of vague drafts.",
      "Bring the skill lifecycle back as the operating loop: identify, design, build, test, refine, reuse.",
      "The discipline point matters here too: if the first version is weak, the answer is usually tighter scope and better examples, not a longer prompt."
    ].join("\n\n")
  );
});

renderSlide(23, (slide) => {
  addLightChrome(slide, 23, "Appendix", COLORS.orange);
  addTitle(
    slide,
    "Appendix: SKILL.md starter template",
    "Use the template, then add examples and tests only where they genuinely improve behavior."
  );
  addCodeBlock(
    slide,
    0.78,
    2.16,
    7.2,
    4.7,
    "---\nname: your-skill-name\ndescription: Explain what this skill does, when it should trigger, and when it should not trigger.\n---\n\n# Purpose\n# When to use\n# Inputs\n# Workflow\n# Output\n# Quality checks",
    "Starter template",
    false,
    7.4
  );
  addCard(slide, {
    x: 8.28,
    y: 2.16,
    w: 4.3,
    h: 2.18,
    title: "Prompt-to-skill conversion cues",
    body:
      "What do you keep retyping?\nWhat output shape keeps recurring?\nWhat terminology keeps drifting?\nWhat quality checks do you apply manually every time?",
    accent: COLORS.teal,
    bodySize: 10.8,
  });
  addCodeBlock(
    slide,
    8.28,
    4.54,
    4.3,
    2.32,
    "## Repeated workflow\n## Trigger phrases\n## Inputs\n## Desired output\n## Quality checks\n## Boundary choice",
    "Worksheet prompts",
    false,
    7.4
  );
  slide.addNotes(
    [
      "This appendix slide exists so the audience can leave with a concrete starting artifact, not just concepts.",
      "If time permits, point out that the template intentionally separates purpose, when-to-use, inputs, workflow, output, and quality checks.",
      "That separation is not bureaucracy. It is what makes the skill easier to trigger, easier to debug, and easier to refine."
    ].join("\n\n")
  );
});

renderSlide(24, (slide) => {
  addLightChrome(slide, 24, "Appendix", COLORS.teal);
  addTitle(
    slide,
    "Appendix: evaluation checklist, glossary, and references",
    "Keep the operating model simple enough to remember."
  );
  addCard(slide, {
    x: 0.72,
    y: 2.18,
    w: 4.0,
    h: 3.95,
    title: "Glossary",
    body:
      "Coding agent: multi-step assistant that can use files and tools\nSkill: packaged workflow knowledge\nTool: capability access\nAutomation: scheduled or event-driven execution\nProgressive disclosure: metadata first, full instructions only when needed\nVibe coding: conversationally building a bounded helper",
    accent: COLORS.teal,
    bodySize: 10.4,
  });
  addCard(slide, {
    x: 4.92,
    y: 2.18,
    w: 3.82,
    h: 3.95,
    title: "Evaluation checklist",
    body:
      "Should trigger\nShould not trigger\nAmbiguous prompts\nOutput structure\nTerminology control\nAssumption handling\nCatalog overlap check\nFast human validation",
    accent: COLORS.orange,
    bodySize: 10.6,
  });
  addCard(slide, {
    x: 8.94,
    y: 2.18,
    w: 3.68,
    h: 3.95,
    title: "Official references used",
    body:
      "OpenAI Codex Agent Skills docs\nOpenAI Codex customization docs\nAnthropic Claude Code skills docs\nAnthropic Claude Code subagents docs\nAgent Skills standard\nUiPath corporate PowerPoint template provided by requester",
    accent: COLORS.gold,
    bodySize: 10.2,
  });
  slide.addNotes(
    [
      "Close by reminding the audience that the method is supposed to be memorable: define the workflow, package the method, test trigger behavior, and only then decide whether to add code or automation.",
      "If you need one sentence takeaway, use this: prompting is useful, skills make prompting reusable, and vibe coding is safest when the task is bounded and the output is inspectable."
    ].join("\n\n")
  );
});

const outputFile = path.join(
  ROOT,
  "dist",
  "Coding Agents for Business Power Users - UiPath Pricing Licensing Workshop.pptx"
);

pptx.writeFile({ fileName: outputFile });
