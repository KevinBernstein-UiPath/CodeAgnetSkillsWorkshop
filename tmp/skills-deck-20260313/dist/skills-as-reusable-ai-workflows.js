"use strict";

const fs = require("fs");
const path = require("path");
const PptxGenJS = require("pptxgenjs");
const {
  autoFontSize,
  warnIfSlideHasOverlaps,
  warnIfSlideElementsOutOfBounds,
} = require("./pptxgenjs_helpers");

const pptx = new PptxGenJS();
const PAGE_W = 13.333;
const PAGE_H = 7.5;

const ROOT = __dirname;
const DIST_DIR = path.join(ROOT, "dist");
const OUT_PPTX = path.join(DIST_DIR, "Skills as Reusable AI Workflows.pptx");
const OUT_JS = path.join(DIST_DIR, "skills-as-reusable-ai-workflows.js");

const COLORS = {
  bg: "F7F4EE",
  panel: "FFFDFC",
  panelAlt: "F2EEE8",
  text: "252422",
  muted: "5F5A55",
  line: "D9D1C7",
  orange: "F26B21",
  orangeSoft: "FFF0E5",
  orangeDeep: "CC5614",
  slate: "5E738A",
  slateSoft: "EEF3F8",
  slateDeep: "34495E",
  sage: "71836E",
  sageSoft: "EFF4EE",
  redSoft: "F9E9E5",
  red: "A34D37",
  white: "FFFFFF",
  ink: "1F2630",
  inkSoft: "2D3642",
};

const FONTS = {
  title: "Arial",
  body: "Arial",
  mono: "Menlo",
};

const SOURCES = {
  mechanics:
    "Docs basis: Anthropic Skills Guide; Cursor Docs: Rules and Agent Skills; OpenAI Codex docs: Customization and AGENTS.md.",
  workflow:
    "Docs basis: Anthropic, Cursor, and OpenAI Codex docs; workflow framing adapted from Hannah Stulberg's 'Claude Code for Everything' series.",
  anthropic:
    "Docs basis: Anthropic Skills Guide and runtime-loading guidance.",
  codex:
    "Docs basis: OpenAI Codex docs: Customization, Skills, and AGENTS.md.",
  cursor:
    "Docs basis: Cursor Docs: Rules and Agent Skills.",
  local:
    "Practical Codex note: this deck also uses the local skill-creator workflow in this environment.",
};

const roadmap = [
  {
    number: "1",
    title: "What a skill is",
    body: "A reusable package of domain knowledge and workflow guidance.",
  },
  {
    number: "2",
    title: "What files it contains",
    body: "SKILL.md plus references, examples, scripts, and assets.",
  },
  {
    number: "3",
    title: "How it works at runtime",
    body: "Discovered by metadata, loaded in layers, applied when relevant.",
  },
  {
    number: "4",
    title: "Where it fits",
    body: "Different from prompts, tools, connectors, and repo rules.",
  },
  {
    number: "5",
    title: "Which skills to build first",
    body: "A starter portfolio for pricing and licensing super users.",
  },
];

const portfolioRows = [
  {
    category: "Decision-Support Skills",
    fill: "FFF2EA",
    border: "F4B48E",
    items: [
      {
        title: "Licensing Recommendation Builder",
        purpose: "Recommend the most appropriate licensing motion for a deal scenario.",
        files: "Files: sku-rules, deployment-options, approval-thresholds",
      },
      {
        title: "Approval Path Checker",
        purpose: "Flag required approvals, exception paths, and escalation points.",
        files: "Files: approval-matrix, discount-policies, deal-thresholds",
      },
      {
        title: "Exception Triage Assistant",
        purpose: "Classify exceptions and route them to the right owner or forum.",
        files: "Files: exception-catalog, policy-boundaries, escalation-playbook",
      },
    ],
  },
  {
    category: "Explain-And-Package Skills",
    fill: "EDF3F9",
    border: "B8C8D9",
    items: [
      {
        title: "Customer Packaging Explainer",
        purpose: "Turn packaging choices into clear customer-facing language.",
        files: "Files: packaging-glossary, approved-messaging, examples",
      },
      {
        title: "Renewal Value Story Builder",
        purpose: "Frame renewal options around value, adoption, and expansion logic.",
        files: "Files: renewal-playbooks, adoption-prompts, value-messages",
      },
      {
        title: "Consumption-To-Value Translator",
        purpose: "Explain usage and consumption terms in business-value language.",
        files: "Files: consumption-definitions, KPI-map, explanation-template",
      },
    ],
  },
  {
    category: "Research-And-Summarize Skills",
    fill: "F0F5EF",
    border: "BFCDBD",
    items: [
      {
        title: "Competitive Packaging Brief",
        purpose: "Summarize competitor packaging and commercial positioning.",
        files: "Files: competitor-notes, pricing-comparisons, brief-template",
      },
      {
        title: "Policy Summarizer",
        purpose: "Condense long policy updates into action-oriented changes.",
        files: "Files: policy-docs, glossary, summary-template",
      },
      {
        title: "Deal History Synthesizer",
        purpose: "Extract reusable patterns from past deals and approvals.",
        files: "Files: win-loss notes, historic approvals, scenario examples",
      },
    ],
  },
];

pptx.layout = "LAYOUT_WIDE";
pptx.author = "OpenAI Codex";
pptx.company = "UiPath";
pptx.subject =
  "Skills as reusable AI workflows for pricing and licensing business users";
pptx.title =
  "Skills as Reusable AI Workflows: How to package domain expertise once and use it across AI tools";
pptx.lang = "en-US";
pptx.theme = {
  headFontFace: FONTS.title,
  bodyFontFace: FONTS.body,
  lang: "en-US",
};

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function line(color, pt = 1, transparency = 0) {
  return { color, pt, transparency };
}

function fill(color, transparency = 0) {
  return { color, transparency };
}

function addTextFitted(slide, text, opts) {
  const fontFace = opts.fontFace || FONTS.body;
  const maxFontSize = opts.maxFontSize || opts.fontSize || 16;
  const minFontSize = opts.minFontSize || Math.min(10, maxFontSize);
  const fitted = autoFontSize(text, fontFace, {
    x: opts.x,
    y: opts.y,
    w: opts.w,
    h: opts.h,
    fontSize: opts.fontSize || maxFontSize,
    minFontSize,
    maxFontSize,
    mode: "shrink",
    bold: opts.bold,
    italic: opts.italic,
    leading: opts.leading || 1.08,
  });
  slide.addText(text, {
    ...opts,
    ...fitted,
    fontFace,
    margin: opts.margin ?? 0,
    color: opts.color || COLORS.text,
  });
}

function addChrome(slide, page, section, sourceNote) {
  slide.background = { color: COLORS.bg };
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: PAGE_W,
    h: PAGE_H,
    fill: fill(COLORS.bg),
    line: line(COLORS.bg),
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 0.68,
    y: 0.38,
    w: 0.92,
    h: 0,
    line: line(COLORS.orange, 3),
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 0.68,
    y: 6.96,
    w: 12.0,
    h: 0,
    line: line(COLORS.line, 1),
  });
  slide.addText("UiPath Pricing & Licensing Super Users", {
    x: 0.68,
    y: 7.02,
    w: 3.4,
    h: 0.18,
    fontFace: FONTS.body,
    fontSize: 8,
    color: COLORS.muted,
    margin: 0,
  });
  slide.addText(section.toUpperCase(), {
    x: 10.15,
    y: 0.22,
    w: 2.5,
    h: 0.18,
    fontFace: FONTS.body,
    fontSize: 8,
    bold: true,
    charSpace: 0.45,
    color: COLORS.orange,
    align: "right",
    margin: 0,
  });
  slide.addText(String(page), {
    x: 12.2,
    y: 7.0,
    w: 0.42,
    h: 0.2,
    fontFace: FONTS.body,
    fontSize: 8,
    bold: true,
    color: COLORS.text,
    align: "right",
    margin: 0,
  });
  if (sourceNote) {
    slide.addText(sourceNote, {
      x: 0.68,
      y: 6.69,
      w: 10.8,
      h: 0.2,
      fontFace: FONTS.body,
      fontSize: 6.5,
      color: COLORS.muted,
      italic: true,
      margin: 0,
    });
  }
}

function addTitleBlock(slide, kicker, title, subtitle) {
  slide.addText(kicker.toUpperCase(), {
    x: 0.72,
    y: 0.72,
    w: 3.0,
    h: 0.18,
    fontFace: FONTS.body,
    fontSize: 8,
    bold: true,
    charSpace: 0.55,
    color: COLORS.slate,
    margin: 0,
  });
  addTextFitted(slide, title, {
    x: 0.72,
    y: 0.96,
    w: 8.7,
    h: 0.72,
    fontFace: FONTS.title,
    fontSize: 24,
    maxFontSize: 24,
    minFontSize: 20,
    bold: true,
    color: COLORS.text,
  });
  if (subtitle) {
    slide.addText(subtitle, {
      x: 0.74,
      y: 1.68,
      w: 7.2,
      h: 0.32,
      fontFace: FONTS.body,
      fontSize: 11,
      color: COLORS.muted,
      margin: 0,
    });
  }
}

function addPill(slide, x, y, w, text, fillColor, textColor = COLORS.text) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h: 0.28,
    rectRadius: 0.08,
    fill: fill(fillColor),
    line: line(fillColor, 1),
  });
  slide.addText(text, {
    x,
    y: y + 0.04,
    w,
    h: 0.16,
    fontFace: FONTS.body,
    fontSize: 8,
    bold: true,
    color: textColor,
    align: "center",
    margin: 0,
  });
}

function addCard(slide, opts) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x: opts.x,
    y: opts.y,
    w: opts.w,
    h: opts.h,
    rectRadius: opts.radius || 0.12,
    fill: fill(opts.fill || COLORS.panel),
    line: line(opts.border || COLORS.line, opts.borderPt || 1),
  });
  if (opts.barColor) {
    slide.addShape(pptx.ShapeType.rect, {
      x: opts.x,
      y: opts.y,
      w: opts.w,
      h: 0.08,
      fill: fill(opts.barColor),
      line: line(opts.barColor, 1),
    });
  }
  if (opts.label) {
    slide.addText(opts.label.toUpperCase(), {
      x: opts.x + 0.18,
      y: opts.y + 0.12,
      w: opts.w - 0.36,
      h: 0.15,
      fontFace: FONTS.body,
      fontSize: 7.5,
      bold: true,
      charSpace: 0.4,
      color: opts.labelColor || COLORS.slate,
      margin: 0,
    });
  }
  if (opts.title) {
    addTextFitted(slide, opts.title, {
      x: opts.x + 0.18,
      y: opts.y + (opts.label ? 0.27 : 0.18),
      w: opts.w - 0.36,
      h: opts.titleH || 0.32,
      fontFace: FONTS.title,
      fontSize: opts.titleSize || 14,
      maxFontSize: opts.titleSize || 14,
      minFontSize: opts.titleMin || 10,
      bold: opts.titleBold !== false,
      color: opts.titleColor || COLORS.text,
    });
  }
  if (opts.body) {
    slide.addText(opts.body, {
      x: opts.x + 0.18,
      y: opts.bodyY || opts.y + 0.56,
      w: opts.w - 0.36,
      h: opts.bodyH || opts.h - 0.74,
      fontFace: FONTS.body,
      fontSize: opts.bodySize || 10.5,
      color: opts.bodyColor || COLORS.muted,
      valign: "top",
      margin: 0,
      breakLine: false,
    });
  }
}

function addDotList(slide, x, y, w, items, dotColor, textColor = COLORS.text, fontSize = 11) {
  const rowH = 0.45;
  items.forEach((item, idx) => {
    const yy = y + idx * rowH;
    slide.addShape(pptx.ShapeType.ellipse, {
      x,
      y: yy + 0.11,
      w: 0.08,
      h: 0.08,
      fill: fill(dotColor),
      line: line(dotColor, 1),
    });
    slide.addText(item, {
      x: x + 0.16,
      y: yy,
      w: w - 0.16,
      h: 0.34,
      fontFace: FONTS.body,
      fontSize,
      color: textColor,
      margin: 0,
      valign: "mid",
    });
  });
}

function addCodePanel(slide, x, y, w, h, title, code, accent = COLORS.orange, fontSize = 10.5) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.12,
    fill: fill(COLORS.ink),
    line: line(COLORS.ink, 1),
  });
  slide.addShape(pptx.ShapeType.rect, {
    x,
    y,
    w,
    h: 0.28,
    fill: fill(COLORS.inkSoft),
    line: line(COLORS.inkSoft, 1),
  });
  ["F26B21", "F4B183", "8EA4B8"].forEach((color, idx) => {
    slide.addShape(pptx.ShapeType.ellipse, {
      x: x + 0.14 + idx * 0.14,
      y: y + 0.08,
      w: 0.06,
      h: 0.06,
      fill: fill(color),
      line: line(color, 1),
    });
  });
  slide.addText(title, {
    x: x + 0.55,
    y: y + 0.06,
    w: w - 0.7,
    h: 0.14,
    fontFace: FONTS.body,
    fontSize: 8,
    bold: true,
    color: "D7DEE6",
    margin: 0,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: x + 0.12,
    y: y + 0.31,
    w: w - 0.24,
    h: 0,
    line: line(accent, 1.2, 38),
  });
  slide.addText(code, {
    x: x + 0.16,
    y: y + 0.38,
    w: w - 0.32,
    h: h - 0.52,
    fontFace: FONTS.mono,
    fontSize,
    color: "F8FAFC",
    margin: 0,
    valign: "top",
    breakLine: false,
  });
}

function addFlowStep(slide, step, x, y, w, h, color) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.12,
    fill: fill(COLORS.white),
    line: line(color, 1.5),
  });
  slide.addShape(pptx.ShapeType.ellipse, {
    x: x + 0.16,
    y: y + 0.14,
    w: 0.34,
    h: 0.34,
    fill: fill(color),
    line: line(color, 1),
  });
  slide.addText(step.number, {
    x: x + 0.16,
    y: y + 0.2,
    w: 0.34,
    h: 0.1,
    fontFace: FONTS.body,
    fontSize: 10,
    bold: true,
    color: COLORS.white,
    align: "center",
    margin: 0,
  });
  addTextFitted(slide, step.title, {
    x: x + 0.6,
    y: y + 0.12,
    w: w - 0.76,
    h: 0.24,
    fontFace: FONTS.title,
    fontSize: 12.5,
    maxFontSize: 12.5,
    minFontSize: 10,
    bold: true,
    color: COLORS.text,
  });
  slide.addText(step.body, {
    x: x + 0.16,
    y: y + 0.54,
    w: w - 0.32,
    h: h - 0.68,
    fontFace: FONTS.body,
    fontSize: 9.5,
    color: COLORS.muted,
    valign: "top",
    margin: 0,
  });
}

function finalizeSlide(slide) {
  warnIfSlideHasOverlaps(slide, pptx);
  warnIfSlideElementsOutOfBounds(slide, pptx);
}

function addCoverSlide() {
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.bg };
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: PAGE_W,
    h: PAGE_H,
    fill: fill(COLORS.bg),
    line: line(COLORS.bg),
  });

  slide.addShape(pptx.ShapeType.line, {
    x: 0.82,
    y: 0.58,
    w: 1.0,
    h: 0,
    line: line(COLORS.orange, 3),
  });
  slide.addText("UI PATH PRICING & LICENSING ENABLEMENT", {
    x: 0.84,
    y: 0.84,
    w: 3.4,
    h: 0.18,
    fontFace: FONTS.body,
    fontSize: 8,
    bold: true,
    charSpace: 0.55,
    color: COLORS.slate,
    margin: 0,
  });
  addTextFitted(slide, "Skills as Reusable AI Workflows", {
    x: 0.84,
    y: 1.2,
    w: 6.3,
    h: 1.02,
    fontFace: FONTS.title,
    fontSize: 29,
    maxFontSize: 29,
    minFontSize: 24,
    bold: true,
    color: COLORS.text,
  });
  slide.addText(
    "How to package domain expertise once and use it across Claude, Cursor, and Codex",
    {
      x: 0.88,
      y: 2.4,
      w: 5.95,
      h: 0.48,
      fontFace: FONTS.body,
      fontSize: 13,
      color: COLORS.muted,
      margin: 0,
    }
  );

  addPill(slide, 0.88, 3.14, 1.1, "Reusable", COLORS.orangeSoft, COLORS.orangeDeep);
  addPill(slide, 2.08, 3.14, 0.98, "Portable", COLORS.slateSoft, COLORS.slateDeep);
  addPill(slide, 3.16, 3.14, 1.18, "Governable", COLORS.sageSoft, COLORS.sage);

  addCard(slide, {
    x: 0.86,
    y: 5.62,
    w: 4.85,
    h: 1.06,
    fill: COLORS.panel,
    border: COLORS.line,
    barColor: COLORS.orange,
    label: "Audience",
    title: "UiPath pricing and licensing super users",
    titleSize: 15,
    titleMin: 12,
    body: "Focus: what a skill is, how it loads, and which skills this team should pilot first.",
    bodySize: 10.5,
    bodyH: 0.4,
  });

  // Subtle file-tree background on the right.
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 7.55,
    y: 0.82,
    w: 4.86,
    h: 5.72,
    rectRadius: 0.18,
    fill: fill(COLORS.panel, 12),
    line: line(COLORS.line, 1),
  });
  slide.addText(".agents/\n└── skills/\n    └── licensing-recommendation/\n        ├── SKILL.md\n        ├── references/\n        ├── examples/\n        ├── scripts/\n        └── assets/", {
    x: 8.0,
    y: 1.28,
    w: 3.95,
    h: 3.65,
    fontFace: FONTS.mono,
    fontSize: 13,
    color: COLORS.ink,
    margin: 0,
    breakLine: false,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 7.98,
    y: 4.95,
    w: 3.85,
    h: 0,
    line: line(COLORS.orange, 1.4, 30),
  });
  slide.addText("Portable operating model", {
    x: 8.0,
    y: 5.12,
    w: 2.2,
    h: 0.2,
    fontFace: FONTS.body,
    fontSize: 8,
    bold: true,
    charSpace: 0.4,
    color: COLORS.orange,
    margin: 0,
  });
  slide.addText(
    "Package workflow once. Let the agent discover it, load it in layers, and reuse it across tasks.",
    {
      x: 8.0,
      y: 5.36,
      w: 3.75,
      h: 0.52,
      fontFace: FONTS.body,
      fontSize: 10.5,
      color: COLORS.muted,
      margin: 0,
    }
  );

  slide.addText("March 13, 2026", {
    x: 11.1,
    y: 7.0,
    w: 1.5,
    h: 0.18,
    fontFace: FONTS.body,
    fontSize: 8,
    color: COLORS.muted,
    align: "right",
    margin: 0,
  });
  finalizeSlide(slide);
}

function addExecutiveSummarySlide(page) {
  const slide = pptx.addSlide();
  addChrome(slide, page, "Roadmap");
  addTitleBlock(slide, "Roadmap", "What this session will cover", "Five moves from concept to rollout");

  const startX = 0.76;
  const gap = 0.18;
  const cardW = 2.33;
  roadmap.forEach((item, idx) => {
    const x = startX + idx * (cardW + gap);
    addCard(slide, {
      x,
      y: 2.28,
      w: cardW,
      h: 2.4,
      fill: idx % 2 === 0 ? COLORS.panel : COLORS.panelAlt,
      border: COLORS.line,
      barColor: idx % 2 === 0 ? COLORS.orange : COLORS.slate,
      label: `Section ${item.number}`,
      title: item.title,
      titleSize: 14,
      titleMin: 10,
      body: item.body,
      bodySize: 10.2,
      bodyH: 1.2,
    });
    slide.addShape(pptx.ShapeType.ellipse, {
      x: x + 0.18,
      y: 1.92,
      w: 0.36,
      h: 0.36,
      fill: fill(idx % 2 === 0 ? COLORS.orange : COLORS.slate),
      line: line(idx % 2 === 0 ? COLORS.orange : COLORS.slate, 1),
    });
    slide.addText(item.number, {
      x: x + 0.18,
      y: 2.0,
      w: 0.36,
      h: 0.12,
      fontFace: FONTS.body,
      fontSize: 11,
      bold: true,
      color: COLORS.white,
      align: "center",
      margin: 0,
    });
  });

  addCard(slide, {
    x: 0.76,
    y: 5.18,
    w: 11.84,
    h: 1.18,
    fill: COLORS.white,
    border: COLORS.line,
    barColor: COLORS.orange,
    label: "Outcome",
    title: "By the end, the team should be able to separate skill / prompt / tool / connector, explain runtime loading, and choose the first three skills to pilot.",
    titleSize: 15,
    titleMin: 12,
    titleH: 0.58,
  });

  finalizeSlide(slide);
}

function addWhySkillsSlide(page) {
  const slide = pptx.addSlide();
  addChrome(slide, page, "Foundations", SOURCES.workflow);
  addTitleBlock(slide, "Foundations", "Why prompting alone does not scale", "The problem is repeatability, not raw model intelligence");

  addCard(slide, {
    x: 0.78,
    y: 2.18,
    w: 5.2,
    h: 3.7,
    fill: COLORS.white,
    border: COLORS.line,
    barColor: COLORS.red,
    label: "Problems with one-off prompting",
    title: "Three failure modes show up fast",
    titleSize: 16,
    titleMin: 12,
  });
  addDotList(
    slide,
    1.02,
    2.92,
    4.7,
    [
      "Good prompts are hard to repeat consistently across people and deals.",
      "Expert workflow lives in people’s heads, buried docs, and tribal knowledge.",
      "A strong model can still produce inconsistent team output without structure.",
    ],
    COLORS.red,
    COLORS.text,
    11
  );

  addCard(slide, {
    x: 6.22,
    y: 2.18,
    w: 6.36,
    h: 3.7,
    fill: COLORS.white,
    border: COLORS.line,
    barColor: COLORS.orange,
    label: "What skills add",
    title: "AI needs a working environment, not just a chat box",
    titleSize: 14.6,
    titleMin: 12,
    body:
      "The real unlock is not a longer prompt. It is a workspace with visible files, durable instructions, and helper steps the agent can actually run. In Codex, that operating model is repo context plus AGENTS.md, skills, and MCP.",
    bodySize: 10.4,
    bodyY: 2.98,
    bodyH: 1.05,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 6.5,
    y: 4.32,
    w: 5.78,
    h: 0,
    line: line(COLORS.orange, 1.4, 30),
  });
  slide.addText("Chat-only prompting", {
    x: 6.54,
    y: 4.52,
    w: 1.55,
    h: 0.18,
    fontFace: FONTS.body,
    fontSize: 9,
    bold: true,
    color: COLORS.red,
    margin: 0,
  });
  slide.addText("Working environment", {
    x: 9.88,
    y: 4.52,
    w: 2.22,
    h: 0.18,
    fontFace: FONTS.body,
    fontSize: 9,
    bold: true,
    color: COLORS.orange,
    align: "right",
    margin: 0,
  });
  slide.addShape(pptx.ShapeType.chevron, {
    x: 8.48,
    y: 4.38,
    w: 1.1,
    h: 0.38,
    fill: fill(COLORS.orangeSoft),
    line: line(COLORS.orange, 1),
  });

  finalizeSlide(slide);
}

function addCoreDefinitionSlide(page) {
  const slide = pptx.addSlide();
  addChrome(slide, page, "Foundations", SOURCES.anthropic);
  addTitleBlock(slide, "Foundations", "What a skill is", "A reusable package of operational knowledge for an AI system");

  addCard(slide, {
    x: 4.03,
    y: 2.48,
    w: 5.25,
    h: 2.02,
    fill: COLORS.white,
    border: COLORS.orange,
    borderPt: 1.5,
    barColor: COLORS.orange,
    label: "Core definition",
    title: "Reusable package of domain expertise",
    titleSize: 17,
    titleMin: 13,
    body:
      "It tells the agent when to use the workflow, what files to consult, what steps to follow, and what a good answer looks like.",
    bodySize: 11,
    bodyY: 3.18,
    bodyH: 0.72,
  });

  const satellites = [
    {
      x: 0.82,
      y: 1.9,
      title: "Discovery metadata",
      body: "Short description for matching and selection",
      fill: COLORS.orangeSoft,
      color: COLORS.orange,
    },
    {
      x: 0.82,
      y: 4.62,
      title: "Examples",
      body: "Sample inputs, outputs, and scenario patterns",
      fill: COLORS.slateSoft,
      color: COLORS.slateDeep,
    },
    {
      x: 3.8,
      y: 5.04,
      title: "Output contract",
      body: "Expected structure, quality bar, and escalation rules",
      fill: COLORS.sageSoft,
      color: COLORS.sage,
    },
    {
      x: 9.44,
      y: 1.9,
      title: "Instructions",
      body: "Workflow steps, reasoning guidance, and boundaries",
      fill: COLORS.slateSoft,
      color: COLORS.slateDeep,
    },
    {
      x: 9.44,
      y: 4.62,
      title: "Scripts or utilities",
      body: "Deterministic helper logic when reliability matters",
      fill: COLORS.orangeSoft,
      color: COLORS.orange,
    },
    {
      x: 6.55,
      y: 5.04,
      title: "References",
      body: "Policies, playbooks, definitions, and linked docs",
      fill: COLORS.panelAlt,
      color: COLORS.text,
    },
  ];
  satellites.forEach((item) => {
    addCard(slide, {
      x: item.x,
      y: item.y,
      w: 2.9,
      h: 1.18,
      fill: item.fill,
      border: item.color,
      barColor: item.color,
      title: item.title,
      titleSize: 12,
      titleMin: 10,
      body: item.body,
      bodySize: 9.2,
      bodyY: item.y + 0.55,
      bodyH: 0.4,
    });
  });

  [
    [3.7, 2.5, 4.03, 3.46],
    [3.7, 5.2, 4.03, 3.86],
    [6.6, 5.2, 6.64, 4.08],
    [9.44, 3.46, 9.28, 3.46],
    [9.44, 5.2, 9.28, 3.86],
    [6.55, 5.04, 6.66, 4.08],
  ].forEach(([x1, y1, x2, y2]) => {
    slide.addShape(pptx.ShapeType.line, {
      x: x1,
      y: y1,
      w: x2 - x1,
      h: y2 - y1,
      line: line(COLORS.line, 1),
    });
  });

  finalizeSlide(slide);
}

function addComparisonSlide(page) {
  const slide = pptx.addSlide();
  addChrome(slide, page, "Foundations", SOURCES.mechanics);
  addTitleBlock(
    slide,
    "Foundations",
    "Skills are not the same thing as prompts or tools",
    "Four primitives. Four different jobs."
  );

  const columns = [
    { x: 0.78, w: 2.0, title: "Object" },
    { x: 2.9, w: 2.7, title: "Primary role" },
    { x: 5.82, w: 3.0, title: "What it usually contains" },
    { x: 9.06, w: 3.5, title: "Best when" },
  ];
  columns.forEach((col) => {
    slide.addText(col.title.toUpperCase(), {
      x: col.x,
      y: 1.98,
      w: col.w,
      h: 0.16,
      fontFace: FONTS.body,
      fontSize: 8,
      bold: true,
      charSpace: 0.4,
      color: COLORS.slate,
      margin: 0,
    });
  });

  const rows = [
    {
      y: 2.28,
      fill: "FFF5EE",
      border: "F2C9B2",
      tag: "Prompt",
      tagFill: COLORS.orange,
      role: "One-off instruction for one task",
      contains: "Plain text in the current conversation",
      when: "You need a quick nudge or task-specific wording",
    },
    {
      y: 3.34,
      fill: "FFF0E5",
      border: "F0B78F",
      tag: "Skill",
      tagFill: COLORS.orangeDeep,
      role: "Reusable workflow and domain knowledge",
      contains: "Metadata, instructions, references, examples, optional scripts",
      when: "The same task pattern keeps showing up across users or repos",
    },
    {
      y: 4.4,
      fill: "EEF4FA",
      border: "B9CBDD",
      tag: "Tool / script",
      tagFill: COLORS.slate,
      role: "Deterministic execution step",
      contains: "Code that validates, transforms, queries, or formats",
      when: "You need reliable execution, not just verbal guidance",
    },
    {
      y: 5.46,
      fill: "F0F5EF",
      border: "C1CEBF",
      tag: "Connector / MCP",
      tagFill: COLORS.sage,
      role: "Access path to live data or external services",
      contains: "Authentication, APIs, resources, actions, data retrieval",
      when: "The agent must read or act outside the local workspace",
    },
  ];

  rows.forEach((row) => {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.76,
      y: row.y,
      w: 11.86,
      h: 0.86,
      rectRadius: 0.08,
      fill: fill(row.fill),
      line: line(row.border, 1),
    });
    addPill(slide, 0.94, row.y + 0.24, 1.55, row.tag, row.tagFill, COLORS.white);
    slide.addText(row.role, {
      x: 2.9,
      y: row.y + 0.19,
      w: 2.6,
      h: 0.42,
      fontFace: FONTS.body,
      fontSize: 10.5,
      color: COLORS.text,
      margin: 0,
    });
    slide.addText(row.contains, {
      x: 5.82,
      y: row.y + 0.19,
      w: 2.9,
      h: 0.42,
      fontFace: FONTS.body,
      fontSize: 10,
      color: COLORS.muted,
      margin: 0,
    });
    slide.addText(row.when, {
      x: 9.06,
      y: row.y + 0.19,
      w: 3.32,
      h: 0.42,
      fontFace: FONTS.body,
      fontSize: 10,
      color: COLORS.muted,
      margin: 0,
    });
  });

  finalizeSlide(slide);
}

function addFileStructureSlide(page) {
  const slide = pptx.addSlide();
  addChrome(slide, page, "Mechanics", SOURCES.anthropic);
  addTitleBlock(slide, "Mechanics", "What files a skill contains", "The file system is the operating model");

  addCodePanel(
    slide,
    0.82,
    2.04,
    5.28,
    4.74,
    "pricing-licensing-skill/",
    "pricing-licensing-skill/\n├── SKILL.md\n├── references/\n│   ├── pricing-policy.md\n│   ├── approval-matrix.md\n│   └── sku-glossary.md\n├── examples/\n│   ├── standard-deal.md\n│   └── renewal-scenario.md\n├── scripts/\n│   ├── validate_inputs.py\n│   └── format_output.py\n└── assets/\n    └── response-template.md",
    COLORS.orange,
    11
  );

  const callouts = [
    {
      y: 2.08,
      label: "SKILL.md",
      title: "Entry point",
      body: "Defines the skill name, description, usage rules, workflow, and output contract.",
      fill: COLORS.orangeSoft,
      border: COLORS.orange,
      color: COLORS.orangeDeep,
    },
    {
      y: 3.05,
      label: "references/",
      title: "Policy and definitions",
      body: "Business rules, playbooks, approval logic, product definitions, or detailed docs.",
      fill: COLORS.slateSoft,
      border: COLORS.slate,
      color: COLORS.slateDeep,
    },
    {
      y: 4.02,
      label: "examples/",
      title: "Patterns to imitate",
      body: "Representative scenarios, sample inputs, and good outputs for the same task class.",
      fill: COLORS.panelAlt,
      border: COLORS.line,
      color: COLORS.text,
    },
    {
      y: 4.99,
      label: "scripts/",
      title: "Deterministic helpers",
      body: "Validation, transformation, formatting, or retrieval steps that should run the same way every time.",
      fill: COLORS.sageSoft,
      border: COLORS.sage,
      color: COLORS.sage,
    },
    {
      y: 5.96,
      label: "assets/",
      title: "Static output material",
      body: "Templates, images, static tables, or response shells used in the final deliverable.",
      fill: COLORS.orangeSoft,
      border: COLORS.orange,
      color: COLORS.orangeDeep,
    },
  ];
  callouts.forEach((item) => {
    addCard(slide, {
      x: 6.46,
      y: item.y,
      w: 5.92,
      h: 0.84,
      fill: item.fill,
      border: item.border,
      barColor: item.border,
      label: item.label,
      title: item.title,
      titleSize: 12,
      titleMin: 10,
      titleColor: item.color,
      body: item.body,
      bodySize: 9.3,
      bodyY: item.y + 0.46,
      bodyH: 0.22,
    });
  });

  finalizeSlide(slide);
}

function addSkillMdSlide(page) {
  const slide = pptx.addSlide();
  addChrome(slide, page, "Mechanics", SOURCES.mechanics);
  addTitleBlock(slide, "Mechanics", "The most important file: SKILL.md", "Metadata is the discovery layer. Instructions are the workflow layer.");

  addCodePanel(
    slide,
    0.82,
    2.02,
    5.38,
    1.72,
    "metadata",
    "---\nname: licensing-recommendation\ndescription: Recommend licensing structures for pricing scenarios. Use when the user asks for packaging, SKU, approval, or pricing guidance.\n---",
    COLORS.orange,
    10.2
  );
  addCodePanel(
    slide,
    0.82,
    3.98,
    5.38,
    2.78,
    "instructions",
    "# Licensing Recommendation\n\n## When to use\nUse for packaging tradeoffs, renewals, and approval-path questions.\n\n## Workflow\n1. Summarize the customer scenario\n2. Identify relevant pricing rules\n3. Check approval thresholds\n4. Propose a recommendation\n5. State assumptions and escalation points\n\n## Output format\nRecommendation\nAssumptions\nRisks\nRequired approvals\nCustomer-facing explanation",
    COLORS.slate,
    9.8
  );

  addCard(slide, {
    x: 6.48,
    y: 2.04,
    w: 5.9,
    h: 1.62,
    fill: COLORS.orangeSoft,
    border: COLORS.orange,
    barColor: COLORS.orange,
    label: "Discovery layer",
    title: "Metadata tells the AI when the skill should trigger",
    titleSize: 14,
    titleMin: 11,
    body:
      "The description should say both what the skill does and when to use it. That is what improves matching reliability.",
    bodySize: 10.5,
    bodyY: 2.8,
    bodyH: 0.44,
  });
  addCard(slide, {
    x: 6.48,
    y: 3.64,
    w: 5.9,
    h: 2.48,
    fill: COLORS.slateSoft,
    border: COLORS.slate,
    barColor: COLORS.slate,
    label: "Workflow layer",
    title: "Instructions tell the AI how to work",
    titleSize: 14,
    titleMin: 11,
  });
  addDotList(
    slide,
    6.7,
    4.08,
    5.48,
    [
      "Steps to follow",
      "Which resources to consult",
      "How to format the answer",
      "What assumptions to state",
      "What not to do",
    ],
    COLORS.slate,
    COLORS.text,
    10.5
  );

  addCard(slide, {
    x: 6.48,
    y: 6.18,
    w: 5.9,
    h: 0.56,
    fill: COLORS.white,
    border: COLORS.line,
    label: "Practical rule",
    title: "Keep the body concise, then link detailed references as needed.",
    titleSize: 10.5,
    titleMin: 9,
    titleBold: false,
  });

  finalizeSlide(slide);
}

function addRuntimeSlide(page) {
  const slide = pptx.addSlide();
  addChrome(slide, page, "Mechanics", SOURCES.workflow);
  addTitleBlock(slide, "Mechanics", "How a skill actually works", "Runtime behavior is a sequence, not a magic trick");

  const steps = [
    {
      number: "1",
      title: "Discovery",
      body: "The agent sees lightweight metadata for available skills.",
      color: COLORS.orange,
    },
    {
      number: "2",
      title: "Triggering",
      body: "The request matches the description, so the skill is selected.",
      color: COLORS.slate,
    },
    {
      number: "3",
      title: "Instruction loading",
      body: "The main SKILL.md guidance enters context.",
      color: COLORS.orange,
    },
    {
      number: "4",
      title: "Resource access",
      body: "References and examples are read only if the task needs them.",
      color: COLORS.slate,
    },
    {
      number: "5",
      title: "Script execution",
      body: "Helper code runs when the instructions call for deterministic steps.",
      color: COLORS.orange,
    },
    {
      number: "6",
      title: "Response generation",
      body: "The final answer uses the loaded instructions, files, and script outputs.",
      color: COLORS.slate,
    },
  ];
  const positions = [
    [0.8, 2.3],
    [4.55, 2.3],
    [8.3, 2.3],
    [0.8, 4.5],
    [4.55, 4.5],
    [8.3, 4.5],
  ];
  steps.forEach((step, idx) => {
    const [x, y] = positions[idx];
    addFlowStep(slide, step, x, y, 3.1, 1.52, step.color);
  });
  [
    [3.9, 3.04, 0.45, 0],
    [7.65, 3.04, 0.45, 0],
    [9.85, 3.82, 0, 0.45],
    [7.2, 5.26, -0.45, 0],
    [3.45, 5.26, -0.45, 0],
  ].forEach(([x, y, w, h]) => {
    slide.addShape(pptx.ShapeType.chevron, {
      x,
      y,
      w: w || 0.45,
      h: h || 0.28,
      rotate: h ? 90 : 0,
      fill: fill(COLORS.orangeSoft),
      line: line(COLORS.orange, 1),
    });
  });

  addCard(slide, {
    x: 0.8,
    y: 6.22,
    w: 10.6,
    h: 0.54,
    fill: COLORS.white,
    border: COLORS.line,
    label: "Bridge",
    title: "Skills become much more useful inside a real workspace where the agent can inspect files, load scoped guidance, run helper scripts, and leave durable artifacts behind.",
    titleSize: 9.7,
    titleMin: 9,
    titleBold: false,
  });

  finalizeSlide(slide);
}

function addDisclosureSlide(page) {
  const slide = pptx.addSlide();
  addChrome(slide, page, "Mechanics", SOURCES.workflow);
  addTitleBlock(slide, "Mechanics", "Why file structure matters: progressive disclosure", "Load the lightest useful layer first");

  const steps = [
    {
      x: 0.9,
      y: 4.88,
      w: 3.0,
      h: 1.1,
      fill: COLORS.orangeSoft,
      border: COLORS.orange,
      title: "Level 1 — Metadata",
      body: "Always loaded\nname + description\njust enough to know the skill exists",
      foot: "Always",
    },
    {
      x: 3.48,
      y: 3.72,
      w: 3.28,
      h: 1.32,
      fill: COLORS.slateSoft,
      border: COLORS.slate,
      title: "Level 2 — Instructions",
      body: "Loaded when triggered\nworkflow, boundaries, output format",
      foot: "Triggered",
    },
    {
      x: 6.28,
      y: 2.2,
      w: 4.0,
      h: 1.74,
      fill: COLORS.white,
      border: COLORS.orange,
      title: "Level 3 — Resources and scripts",
      body: "Loaded or executed only if needed\nreferences, examples, templates, helper code",
      foot: "On demand",
    },
  ];
  steps.forEach((item) => {
    addCard(slide, {
      x: item.x,
      y: item.y,
      w: item.w,
      h: item.h,
      fill: item.fill,
      border: item.border,
      barColor: item.border,
      title: item.title,
      titleSize: 14,
      titleMin: 11,
      body: item.body,
      bodySize: 10,
      bodyY: item.y + 0.54,
      bodyH: item.h - 0.76,
    });
    addPill(slide, item.x + item.w - 1.02, item.y + item.h - 0.36, 0.84, item.foot, item.border, COLORS.white);
  });

  addCard(slide, {
    x: 10.6,
    y: 2.16,
    w: 1.95,
    h: 3.82,
    fill: COLORS.panel,
    border: COLORS.line,
    barColor: COLORS.orange,
    label: "Why it matters",
    title: "Context quality",
    titleSize: 13,
    titleMin: 10,
    body:
      "Layered loading preserves thinking room.\n\nKeep AGENTS or instruction files short.\n\nPut project guidance near the work.\n\nOffload noisy exploration to parallel agents or separate sessions.",
    bodySize: 9.4,
    bodyY: 2.88,
    bodyH: 2.62,
  });

  finalizeSlide(slide);
}

function addMappingSlide(page) {
  const slide = pptx.addSlide();
  addChrome(slide, page, "Mechanics", SOURCES.workflow);
  addTitleBlock(slide, "Mechanics", "Same pattern, different implementation", "The portable idea is bigger than any one filename");

  const columns = [
    {
      x: 0.8,
      title: "Claude-Style Skills",
      subtitle: "Skill folder",
      fill: COLORS.orangeSoft,
      border: COLORS.orange,
      rows: [
        ["Structure", "SKILL.md plus optional references, examples, scripts, assets"],
        ["Trigger / scope", "Description-based matching and layered loading"],
        ["Extra files", "Reference docs and helper scripts live next to the skill"],
        ["Best fit", "Reusable workflow packages with layered loading"],
      ],
    },
    {
      x: 4.45,
      title: "Cursor",
      subtitle: "Rules, skills, and AGENTS.md",
      fill: COLORS.slateSoft,
      border: COLORS.slate,
      rows: [
        ["Structure", ".cursor/rules, AGENTS.md, and skills in .agents/skills or .cursor/skills"],
        ["Trigger / scope", "Always-on, auto-attached, manual, or agent-chosen; nested AGENTS.md adds local guidance"],
        ["Extra files", "Rule frontmatter, skills with scripts / references / assets, nested AGENTS.md"],
        ["Best fit", "Editor-centric guidance plus reusable packaged workflows"],
      ],
    },
    {
      x: 8.1,
      title: "Codex",
      subtitle: "AGENTS.md, skills, and MCP",
      fill: COLORS.panel,
      border: COLORS.line,
      rows: [
        ["Structure", "AGENTS.md for repo guidance; skills for reusable workflows; MCP for external systems"],
        ["Trigger / scope", "AGENTS load by directory; skills match metadata; MCP is used when live tools or data are needed"],
        ["Extra files", "Nested AGENTS.md plus SKILL.md, references, scripts, assets, and approval settings"],
        ["Best fit", "Project rules, shared domain workflows, and connected tools"],
      ],
    },
  ];

  columns.forEach((col) => {
    addCard(slide, {
      x: col.x,
      y: 2.06,
      w: 3.1,
      h: 4.72,
      fill: col.fill,
      border: col.border,
      barColor: col.border,
      label: col.subtitle,
      title: col.title,
      titleSize: 16,
      titleMin: 12,
    });
    let y = 2.86;
    col.rows.forEach(([label, text]) => {
      slide.addText(label.toUpperCase(), {
        x: col.x + 0.18,
        y,
        w: 0.92,
        h: 0.14,
        fontFace: FONTS.body,
        fontSize: 7.5,
        bold: true,
        charSpace: 0.35,
        color: col.border === COLORS.line ? COLORS.slate : col.border,
        margin: 0,
      });
      slide.addText(text, {
        x: col.x + 1.08,
        y: y - 0.02,
        w: 1.8,
        h: 0.58,
        fontFace: FONTS.body,
        fontSize: 9.1,
        color: COLORS.text,
        margin: 0,
      });
      y += 0.92;
    });
  });

  addCard(slide, {
    x: 0.82,
    y: 6.16,
    w: 7.48,
    h: 0.6,
    fill: COLORS.white,
    border: COLORS.orange,
    barColor: COLORS.orange,
    label: "Portable pattern",
    title:
      "Reusable instruction package + scoped context + linked references + optional executable helpers + consistent outputs",
    titleSize: 10.9,
    titleMin: 9.6,
    titleBold: false,
  });
  addCard(slide, {
    x: 8.52,
    y: 6.16,
    w: 4.08,
    h: 0.6,
    fill: COLORS.white,
    border: COLORS.slate,
    barColor: COLORS.slate,
    label: "Operating style",
    title: "Plan first, tune autonomy, split workstreams, protect context.",
    titleSize: 10.1,
    titleMin: 9.1,
    titleBold: false,
  });

  finalizeSlide(slide);
}

function addBusinessAnatomySlide(page) {
  const slide = pptx.addSlide();
  addChrome(slide, page, "Application");
  addTitleBlock(slide, "Application", "What a business skill looks like", "Translate the same mechanics into pricing and licensing operations");
  addCard(slide, {
    x: 0.84,
    y: 1.9,
    w: 11.74,
    h: 4.38,
    fill: COLORS.white,
    border: COLORS.line,
  });

  const bands = [
    {
      y: 2.06,
      label: "Triggers",
      fill: COLORS.orangeSoft,
      border: COLORS.orange,
      items: [
        "Recommend packaging for this customer",
        "What licensing motion fits this deal?",
        "Summarize approvals needed for this quote",
      ],
    },
    {
      y: 2.92,
      label: "Inputs",
      fill: COLORS.panel,
      border: COLORS.line,
      items: [
        "Customer profile",
        "Current products",
        "Deal size",
        "Deployment preference",
        "Renewal / expansion context",
      ],
    },
    {
      y: 3.78,
      label: "References",
      fill: COLORS.slateSoft,
      border: COLORS.slate,
      items: [
        "Pricing policy",
        "Discount matrix",
        "Approval guidance",
        "SKU glossary",
        "Renewal playbooks",
      ],
    },
    {
      y: 4.64,
      label: "Workflow",
      fill: COLORS.panelAlt,
      border: COLORS.line,
      items: [
        "Classify the scenario",
        "Retrieve the relevant rules",
        "Generate options",
        "Explain tradeoffs",
        "Flag required approvals",
      ],
    },
    {
      y: 5.5,
      label: "Output",
      fill: COLORS.sageSoft,
      border: COLORS.sage,
      items: [
        "Recommendation",
        "Assumptions",
        "Escalation items",
        "Customer-ready explanation",
      ],
    },
  ];
  bands.forEach((band) => {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.82,
      y: band.y,
      w: 11.78,
      h: 0.66,
      rectRadius: 0.08,
      fill: fill(band.fill),
      line: line(band.border, 1),
    });
    addPill(slide, 1.0, band.y + 0.19, 1.3, band.label, band.border, COLORS.white);
    let x = 2.58;
    band.items.forEach((item) => {
      const width = Math.max(1.3, Math.min(2.15, 0.11 * item.length));
      addPill(slide, x, band.y + 0.19, width, item, COLORS.white, COLORS.text);
      x += width + 0.12;
    });
  });

  finalizeSlide(slide);
}

function addPortfolioSlide(page) {
  const slide = pptx.addSlide();
  addChrome(slide, page, "Application");
  addTitleBlock(slide, "Application", "Candidate skill portfolio for the team", "Start with a small set of high-frequency, high-ambiguity workflows");

  const rowYs = [2.08, 3.56, 5.04];
  portfolioRows.forEach((row, rowIdx) => {
    slide.addText(row.category.toUpperCase(), {
      x: 0.84,
      y: rowYs[rowIdx] - 0.18,
      w: 3.0,
      h: 0.16,
      fontFace: FONTS.body,
      fontSize: 8,
      bold: true,
      charSpace: 0.45,
      color: COLORS.slate,
      margin: 0,
    });
    row.items.forEach((item, idx) => {
      addCard(slide, {
        x: 0.82 + idx * 4.0,
        y: rowYs[rowIdx],
        w: 3.72,
        h: 1.24,
        fill: row.fill,
        border: row.border,
        barColor: row.border,
        title: item.title,
        titleSize: 11.6,
        titleMin: 9.5,
        body: `${item.purpose}\n${item.files}`,
        bodySize: 8.8,
        bodyY: rowYs[rowIdx] + 0.48,
        bodyH: 0.56,
      });
    });
  });

  finalizeSlide(slide);
}

function addDeepDiveSlide(page) {
  const slide = pptx.addSlide();
  addChrome(slide, page, "Application", SOURCES.codex);
  addTitleBlock(
    slide,
    "Application",
    "Example skill: Licensing Recommendation Builder",
    "One concrete skill, from file tree to runtime behavior to output"
  );

  addCodePanel(
    slide,
    0.82,
    2.02,
    3.76,
    4.46,
    "licensing-recommendation/",
    "licensing-recommendation/\n├── SKILL.md\n├── references/\n│   ├── sku-rules.md\n│   ├── deployment-options.md\n│   ├── approval-thresholds.md\n│   └── commercial-terms.md\n├── examples/\n│   ├── enterprise-renewal.md\n│   └── net-new-cloud-deal.md\n└── assets/\n    └── output-template.md",
    COLORS.orange,
    10.2
  );

  addCard(slide, {
    x: 4.88,
    y: 2.02,
    w: 3.28,
    h: 4.46,
    fill: COLORS.slateSoft,
    border: COLORS.slate,
    barColor: COLORS.slate,
    label: "Runtime behavior",
    title: "What the agent does",
    titleSize: 15,
    titleMin: 12,
  });
  addDotList(
    slide,
    5.12,
    2.84,
    2.82,
    [
      "Triggers on packaging, licensing, renewal, or approval questions",
      "Loads the core workflow from SKILL.md",
      "Consults SKU rules and approval thresholds",
      "Returns recommendation, assumptions, and escalations",
    ],
    COLORS.slate,
    COLORS.text,
    10
  );

  addCard(slide, {
    x: 8.46,
    y: 2.02,
    w: 4.1,
    h: 4.46,
    fill: COLORS.white,
    border: COLORS.orange,
    barColor: COLORS.orange,
    label: "Output mockup",
    title: "What the response should contain",
    titleSize: 15,
    titleMin: 12,
  });
  [
    ["Recommendation", COLORS.orangeSoft, COLORS.orange],
    ["Assumptions", COLORS.slateSoft, COLORS.slate],
    ["Risks", COLORS.panelAlt, COLORS.text],
    ["Required approvals", COLORS.orangeSoft, COLORS.orangeDeep],
    ["Customer-ready explanation", COLORS.sageSoft, COLORS.sage],
  ].forEach(([label, fillColor, borderColor], idx) => {
    addCard(slide, {
      x: 8.72,
      y: 2.88 + idx * 0.58,
      w: 3.58,
      h: 0.44,
      fill: fillColor,
      border: borderColor,
      title: label,
      titleSize: 10.2,
      titleMin: 8.6,
      titleBold: false,
    });
  });

  addCard(slide, {
    x: 0.82,
    y: 6.06,
    w: 11.74,
    h: 0.52,
    fill: COLORS.white,
    border: COLORS.line,
    label: "Codex accelerator",
    title:
      "Use Codex with the `skill-creator` skill to scaffold the folder, draft SKILL.md, organize references and examples, and propose first-pass tests. Human owners still approve policy language.",
    titleSize: 9.3,
    titleMin: 8,
    titleBold: false,
    titleH: 0.26,
  });

  finalizeSlide(slide);
}

function addGovernanceSlide(page) {
  const slide = pptx.addSlide();
  addChrome(slide, page, "Operating Model", SOURCES.workflow);
  addTitleBlock(slide, "Operating Model", "A skill is a product, not just a prompt", "Testing and governance are part of the workflow");

  addCard(slide, {
    x: 0.82,
    y: 2.02,
    w: 5.6,
    h: 4.78,
    fill: COLORS.white,
    border: COLORS.line,
    barColor: COLORS.orange,
    label: "Testing",
    title: "Three test layers",
    titleSize: 16,
    titleMin: 12,
  });
  const testLevels = [
    {
      x: 1.4,
      y: 4.92,
      w: 4.38,
      h: 0.76,
      fill: COLORS.orangeSoft,
      border: COLORS.orange,
      title: "Triggering tests",
      body: "Should fire on obvious requests and paraphrases; should stay quiet on unrelated prompts.",
    },
    {
      x: 1.72,
      y: 3.98,
      w: 3.74,
      h: 0.76,
      fill: COLORS.slateSoft,
      border: COLORS.slate,
      title: "Functional tests",
      body: "Should follow the workflow, use the right references, and return the right structure.",
    },
    {
      x: 2.06,
      y: 3.04,
      w: 3.06,
      h: 0.76,
      fill: COLORS.sageSoft,
      border: COLORS.sage,
      title: "Performance comparisons",
      body: "Should be faster, cleaner, or more reliable than baseline prompting.",
    },
  ];
  testLevels.forEach((level) => {
    addCard(slide, {
      x: level.x,
      y: level.y,
      w: level.w,
      h: level.h,
      fill: level.fill,
      border: level.border,
      barColor: level.border,
      title: level.title,
      titleSize: 11,
      titleMin: 9,
      body: level.body,
      bodySize: 8.2,
      bodyY: level.y + 0.34,
      bodyH: 0.3,
    });
  });
  slide.addText("Test pyramid for skills", {
    x: 1.9,
    y: 2.64,
    w: 3.26,
    h: 0.18,
    fontFace: FONTS.body,
    fontSize: 9,
    bold: true,
    color: COLORS.muted,
    align: "center",
    margin: 0,
  });

  addCard(slide, {
    x: 6.7,
    y: 2.02,
    w: 5.86,
    h: 4.78,
    fill: COLORS.panel,
    border: COLORS.line,
    barColor: COLORS.slate,
    label: "Governance",
    title: "Production skills need six controls",
    titleSize: 16,
    titleMin: 12,
  });
  addDotList(
    slide,
    6.96,
    2.88,
    5.34,
    [
      "Named owner",
      "Approved reference sources",
      "Version and review date",
      "Defined test cases",
      "Escalation boundaries",
      "Review cadence",
    ],
    COLORS.orange,
    COLORS.text,
    11
  );
  addCard(slide, {
    x: 6.96,
    y: 5.5,
    w: 5.08,
    h: 0.78,
    fill: COLORS.white,
    border: COLORS.line,
    label: "Operating rhythm",
    title: "Plan first, choose the right approval level, and split unrelated work into separate sessions or sub-agents.",
    titleSize: 9.7,
    titleMin: 9,
    titleBold: false,
  });

  finalizeSlide(slide);
}

function addClosingSlide(page) {
  const slide = pptx.addSlide();
  addChrome(slide, page, "Operating Model", SOURCES.local);
  addTitleBlock(slide, "Operating Model", "What we should do next", "A focused 30-day pilot is enough to prove the pattern");

  const weeks = [
    {
      x: 0.82,
      title: "Week 1",
      fill: COLORS.orangeSoft,
      border: COLORS.orange,
      body: "Choose three skills.\nGather source material.\nName owners and boundaries.",
    },
    {
      x: 3.88,
      title: "Week 2",
      fill: COLORS.slateSoft,
      border: COLORS.slate,
      body: "Use Codex with the `skill-creator` skill to draft SKILL.md, scaffold the folder, organize references, and propose first-pass tests.",
    },
    {
      x: 6.94,
      title: "Week 3",
      fill: COLORS.panelAlt,
      border: COLORS.line,
      body: "Run real pricing scenarios in separate sessions. Test triggers, outputs, and escalation behavior.",
    },
    {
      x: 10.0,
      title: "Week 4",
      fill: COLORS.sageSoft,
      border: COLORS.sage,
      body: "Refine, version, publish, and roll out to the super-user group.",
    },
  ];
  weeks.forEach((week) => {
    addCard(slide, {
      x: week.x,
      y: 2.32,
      w: 2.7,
      h: 2.3,
      fill: week.fill,
      border: week.border,
      barColor: week.border,
      title: week.title,
      titleSize: 16,
      titleMin: 12,
      body: week.body,
      bodySize: 10.3,
      bodyY: 2.96,
      bodyH: 1.32,
    });
  });

  slide.addShape(pptx.ShapeType.line, {
    x: 1.6,
    y: 5.12,
    w: 10.0,
    h: 0,
    line: line(COLORS.orange, 1.5),
  });
  [1.6, 4.66, 7.72, 10.78].forEach((x) => {
    slide.addShape(pptx.ShapeType.ellipse, {
      x: x - 0.08,
      y: 5.04,
      w: 0.16,
      h: 0.16,
      fill: fill(COLORS.orange),
      line: line(COLORS.orange, 1),
    });
  });

  addCard(slide, {
    x: 0.82,
    y: 5.56,
    w: 11.74,
    h: 0.92,
    fill: COLORS.white,
    border: COLORS.orange,
    borderPt: 1.5,
    barColor: COLORS.orange,
    label: "Closing line",
    title: "The goal is to make pricing expertise reusable, not just promptable.",
    titleSize: 18,
    titleMin: 14,
  });

  finalizeSlide(slide);
}

function buildDeck() {
  addCoverSlide();
  addExecutiveSummarySlide(2);
  addWhySkillsSlide(3);
  addCoreDefinitionSlide(4);
  addComparisonSlide(5);
  addFileStructureSlide(6);
  addSkillMdSlide(7);
  addRuntimeSlide(8);
  addDisclosureSlide(9);
  addMappingSlide(10);
  addBusinessAnatomySlide(11);
  addPortfolioSlide(12);
  addDeepDiveSlide(13);
  addGovernanceSlide(14);
  addClosingSlide(15);
}

async function main() {
  ensureDir(DIST_DIR);
  buildDeck();
  fs.copyFileSync(__filename, OUT_JS);
  await pptx.writeFile({ fileName: OUT_PPTX });
  console.log(`Wrote ${OUT_PPTX}`);
  console.log(`Copied source to ${OUT_JS}`);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
