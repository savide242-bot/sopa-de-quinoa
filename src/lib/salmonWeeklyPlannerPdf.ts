import { jsPDF } from "jspdf";
import heroSoupImg from "@/assets/recipe-salmon-spinach-quinoa-soup.webp";
import appShowcaseImg from "@/assets/babybites-app-showcase.jpg";
import {
  BABYBITES_JOIN_URL,
  weekDayPlans,
  weeklyPlanRows,
  type DayPlanSection,
} from "@/data/salmonWeeklyPlan";

const PW = 210;
const PH = 297;
const M = 15;
const CW = PW - M * 2;

type RGB = [number, number, number];

const CREAM: RGB = [251, 248, 243];
const WHITE: RGB = [255, 255, 255];
const INK: RGB = [38, 46, 41];
const MUTED: RGB = [108, 116, 110];
const LINE: RGB = [224, 221, 212];
const SAGE_DARK: RGB = [82, 112, 89];
const SAGE_DEEP: RGB = [36, 64, 50];
const SAGE_SOFT: RGB = [208, 222, 206];
const GOLD_BG: RGB = [255, 245, 224];
const GOLD_BORDER: RGB = [224, 180, 108];
const GOLD_TEXT: RGB = [132, 76, 18];

const DAY_PALETTES: Record<
  DayPlanSection["accent"],
  { dark: RGB; soft: RGB; tint: RGB; pillText: RGB }
> = {
  sage: {
    dark: [82, 112, 89],
    soft: [208, 222, 206],
    tint: [236, 242, 234],
    pillText: [36, 64, 50],
  },
  terracotta: {
    dark: [168, 111, 84],
    soft: [234, 214, 200],
    tint: [251, 241, 234],
    pillText: [125, 75, 52],
  },
  sky: {
    dark: [88, 117, 142],
    soft: [205, 220, 232],
    tint: [236, 243, 248],
    pillText: [50, 77, 100],
  },
};

interface LoadedImg {
  dataUrl: string;
  w: number;
  h: number;
}

async function loadImage(src: string, maxWidth = 1000): Promise<LoadedImg | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    const timer = window.setTimeout(() => resolve(null), 4000);
    img.onload = () => {
      window.clearTimeout(timer);
      try {
        const scale = Math.min(1, maxWidth / img.naturalWidth);
        const w = Math.max(1, Math.round(img.naturalWidth * scale));
        const h = Math.max(1, Math.round(img.naturalHeight * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) return resolve(null);
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        resolve({ dataUrl: canvas.toDataURL("image/jpeg", 0.86), w, h });
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => {
      window.clearTimeout(timer);
      resolve(null);
    };
    img.src = src;
  });
}

function drawFittedImage(
  doc: jsPDF,
  img: LoadedImg,
  x: number,
  y: number,
  boxW: number,
  boxH: number,
) {
  const imgRatio = img.w / img.h;
  const boxRatio = boxW / boxH;
  let dw = boxW;
  let dh = boxH;
  let dx = x;
  let dy = y;
  if (imgRatio > boxRatio) {
    dh = boxW / imgRatio;
    dy = y + (boxH - dh) / 2;
  } else {
    dw = boxH * imgRatio;
    dx = x + (boxW - dw) / 2;
  }
  doc.addImage(img.dataUrl, "JPEG", dx, dy, dw, dh, undefined, "FAST");
}

export async function buildSalmonWeeklyPlannerPdf(): Promise<jsPDF> {
  const [soupPhoto, showcasePhoto] = await Promise.all([
    loadImage(heroSoupImg, 960),
    loadImage(appShowcaseImg, 1000),
  ]);

  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const setFill = (c: RGB) => doc.setFillColor(c[0], c[1], c[2]);
  const setDraw = (c: RGB) => doc.setDrawColor(c[0], c[1], c[2]);
  const setText = (c: RGB) => doc.setTextColor(c[0], c[1], c[2]);
  const wrap = (text: string, w: number) => doc.splitTextToSize(text, w) as string[];

  const drawChrome = (rightLabel: string, tintCircle: RGB = [238, 243, 235]) => {
    setFill(CREAM);
    doc.rect(0, 0, PW, PH, "F");

    setFill(tintCircle);
    doc.circle(PW + 8, -10, 38, "F");

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.1);
    setText(MUTED);
    doc.text("BABY MEAL PLANNER  ·  6+ MONTHS", M, 12);
    doc.text(rightLabel.toUpperCase(), PW - M, 12, { align: "right" });
    setDraw(LINE);
    doc.setLineWidth(0.25);
    doc.line(M, 15, PW - M, 15);

    setDraw(LINE);
    doc.setLineWidth(0.2);
    doc.line(M, PH - 13.5, PW - M, PH - 13.5);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    setText(MUTED);
    doc.text("BabyBites  ·  Real food for every stage  ·  ", M, PH - 8.5);
    doc.setFont("helvetica", "bold");
    setText(SAGE_DARK);
    const linkX = M + 52;
    doc.text("join.babybites.space", linkX, PH - 8.5);
    doc.link(linkX, PH - 12, 33, 5, { url: BABYBITES_JOIN_URL });

    doc.setFont("helvetica", "normal");
    setText(MUTED);
    doc.text(`Page ${doc.getNumberOfPages()} of 10`, PW - M, PH - 8.5, { align: "right" });
  };

  /* ------------------------------------------------------------------ */
  /* PAGE 1: EDITORIAL COVER                                            */
  /* ------------------------------------------------------------------ */
  setFill(CREAM);
  doc.rect(0, 0, PW, PH, "F");

  setFill([231, 239, 229]);
  doc.circle(-12, 24, 62, "F");
  setFill([246, 235, 217]);
  doc.circle(PW + 10, PH - 20, 74, "F");
  setFill([239, 244, 237]);
  doc.circle(PW - 10, 42, 34, "F");

  setDraw(SAGE_SOFT);
  doc.setLineWidth(0.45);
  doc.roundedRect(11, 11, PW - 22, PH - 22, 4, 4, "S");
  setDraw(GOLD_BORDER);
  doc.setLineWidth(0.2);
  doc.roundedRect(13.5, 13.5, PW - 27, PH - 27, 3, 3, "S");

  setFill(WHITE);
  setDraw(SAGE_SOFT);
  doc.setLineWidth(0.25);
  doc.roundedRect((PW - 72) / 2, 26, 72, 8.5, 4.2, 4.2, "FD");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  setText(SAGE_DARK);
  doc.text("BABYBITES  ·  6+ MONTHS REAL FOOD", PW / 2, 31.6, { align: "center" });

  doc.setFont("times", "bold");
  doc.setFontSize(34);
  setText(SAGE_DEEP);
  doc.text("Week 1 Baby", PW / 2, 55, { align: "center" });
  doc.text("Meal Planner", PW / 2, 68, { align: "center" });

  setFill(GOLD_BORDER);
  doc.roundedRect((PW - 26) / 2, 74, 26, 1.1, 0.5, 0.5, "F");

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  setText(MUTED);
  doc.text("Featuring Salmon, Spinach & Quinoa Soup", PW / 2, 84, { align: "center" });
  doc.setFontSize(9);
  doc.text("Organized day by day: 2 easy recipes + daily shopping list", PW / 2, 91, {
    align: "center",
  });

  const frameW = 106;
  const frameH = 128;
  const frameX = (PW - frameW) / 2;
  const frameY = 101;
  setFill([222, 224, 215]);
  doc.roundedRect(frameX + 2.2, frameY + 2.4, frameW, frameH, 6, 6, "F");
  setFill(WHITE);
  setDraw(LINE);
  doc.setLineWidth(0.35);
  doc.roundedRect(frameX, frameY, frameW, frameH, 6, 6, "FD");

  if (soupPhoto) {
    drawFittedImage(doc, soupPhoto, frameX + 4, frameY + 4, frameW - 8, frameH - 16);
    doc.setFont("times", "italic");
    doc.setFontSize(9);
    setText(SAGE_DARK);
    doc.text("Hero Dish · Salmon, Spinach & Quinoa Soup", PW / 2, frameY + frameH - 5.5, {
      align: "center",
    });
  }

  const pills: [string, RGB, RGB][] = [
    ["6+ Months Real Food", [235, 241, 233], SAGE_DEEP],
    ["2 Recipes Per Day", GOLD_BG, GOLD_TEXT],
    ["Daily Shopping Lists", [251, 240, 232], [125, 75, 52]],
  ];
  const pillW = 50;
  const pillGap = 5;
  let px = (PW - (pillW * 3 + pillGap * 2)) / 2;
  pills.forEach(([label, bg, fg]) => {
    setFill(bg);
    setDraw(LINE);
    doc.setLineWidth(0.2);
    doc.roundedRect(px, 240, pillW, 10, 5, 5, "FD");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.1);
    setText(fg);
    doc.text(label, px + pillW / 2, 246.4, { align: "center" });
    px += pillW + pillGap;
  });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.2);
  setText(MUTED);
  doc.text("One clean page per day · Pancakes, nourishing soups & BLW finger foods", PW / 2, 260, {
    align: "center",
  });
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  setText(SAGE_DARK);
  doc.text("Explore the full app at join.babybites.space", PW / 2, 270, { align: "center" });
  doc.link((PW - 72) / 2, 265.5, 72, 7, { url: BABYBITES_JOIN_URL });

  /* ------------------------------------------------------------------ */
  /* PAGE 2: WEEK 1 MEAL PLANNER OVERVIEW TABLE                         */
  /* ------------------------------------------------------------------ */
  doc.addPage();
  drawChrome("6+ MONTHS · WEEK 1 OVERVIEW");
  let y = 24;

  doc.setFont("times", "bold");
  doc.setFontSize(26);
  setText(SAGE_DEEP);
  doc.text("Week 1 Meal Planner", M, y + 3);
  y += 10.5;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.2);
  setText(MUTED);
  doc.text(
    wrap(
      "Real 6+ months foods all week long! Follow the next 7 pages—one page per day—each showing that day's foods, 2 easy step-by-step recipes, and that day's exact shopping list.",
      CW - 6,
    ),
    M,
    y,
  );
  y += 15;

  const cols = [26, (CW - 26) / 4, (CW - 26) / 4, (CW - 26) / 4, (CW - 26) / 4];
  const heads = ["DAY", "BREAKFAST", "LUNCH", "DINNER", "SNACK"];

  setFill(SAGE_DARK);
  doc.roundedRect(M, y, CW, 11.5, 2.2, 2.2, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.2);
  setText(WHITE);
  let hx = M;
  heads.forEach((h, i) => {
    doc.text(h, hx + 3.5, y + 7.2);
    hx += cols[i];
  });
  y += 11.5;

  weeklyPlanRows.forEach((row, idx) => {
    const rowH = 24;
    setFill(idx % 2 === 0 ? WHITE : [235, 241, 233]);
    doc.rect(M, y, CW, rowH, "F");
    setDraw(LINE);
    doc.setLineWidth(0.2);
    doc.line(M, y + rowH, M + CW, y + rowH);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.8);
    setText(SAGE_DARK);
    doc.text(row.day, M + 3.5, y + 9.5);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.8);
    setText(MUTED);
    doc.text(`${row.shortDay.toUpperCase()} · P.${idx + 3}`, M + 3.5, y + 13.8);
    if (row.fullDay) {
      setFill([219, 234, 217]);
      doc.roundedRect(M + 3.2, y + 16, 17, 4.4, 1.5, 1.5, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(5.5);
      setText(SAGE_DEEP);
      doc.text("FULL DAY", M + 11.7, y + 19, { align: "center" });
    }

    const cells = [row.breakfast, row.lunch, row.dinner, row.snack];
    let cx = M + cols[0];
    cells.forEach((c, ci) => {
      setDraw([228, 226, 219]);
      doc.line(cx, y, cx, y + rowH);

      if (c.reserved) {
        doc.setFont("helvetica", "italic");
        doc.setFontSize(7.1);
        setText([148, 138, 124]);
        doc.text("Reserved in", cx + 3.5, y + 10.5);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(6.9);
        setText(SAGE_DARK);
        doc.text("BabyBites App ->", cx + 3.5, y + 14.5);
        doc.link(cx, y, cols[ci + 1], rowH, { url: BABYBITES_JOIN_URL });
      } else {
        if (c.highlight) {
          setFill(GOLD_BG);
          setDraw(GOLD_BORDER);
          doc.setLineWidth(0.25);
          doc.roundedRect(cx + 1.5, y + 2, cols[ci + 1] - 3, rowH - 4, 1.6, 1.6, "FD");
        }
        doc.setFont("helvetica", c.highlight ? "bold" : "normal");
        doc.setFontSize(7.7);
        setText(c.highlight ? GOLD_TEXT : INK);
        const lines = wrap(c.title, cols[ci + 1] - 6.5);
        const sy = lines.length > 2 ? y + 7.2 : y + 10.4;
        lines.slice(0, 3).forEach((ln, li) => {
          doc.text(ln, cx + 3.4, sy + li * 3.7);
        });
        if (c.sublabel) {
          doc.setFont("helvetica", "bold");
          doc.setFontSize(5.8);
          setText(SAGE_DARK);
          doc.text(c.sublabel.toUpperCase(), cx + 3.4, y + rowH - 3.6);
        }
      }
      cx += cols[ci + 1];
    });
    y += rowH;
  });

  // How to use guide strip
  y += 12;
  setFill(WHITE);
  setDraw(SAGE_SOFT);
  doc.setLineWidth(0.35);
  doc.roundedRect(M, y, CW, 34, 3.5, 3.5, "FD");
  setFill(SAGE_DARK);
  doc.roundedRect(M, y, 3.5, 34, 1.5, 1.5, "F");

  doc.setFont("times", "bold");
  doc.setFontSize(13.5);
  setText(SAGE_DEEP);
  doc.text("How This Planner Works (Pages 3–9)", M + 9, y + 10);

  const howCols: [string, string][] = [
    ["1. See the Day's Meals", "Each page starts with the foods for that day."],
    ["2. Cook 2 Easy Recipes", "Clear, short steps written for busy moms."],
    ["3. Shop Just for Today", "Each day ends with its own shopping checklist."],
  ];
  const hcW = (CW - 18) / 3;
  howCols.forEach(([title, desc], i) => {
    const hx2 = M + 9 + i * (hcW + 2);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.1);
    setText(SAGE_DARK);
    doc.text(title, hx2, y + 19);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.4);
    setText(MUTED);
    doc.text(wrap(desc, hcW - 3), hx2, y + 24);
  });

  /* ------------------------------------------------------------------ */
  /* PAGES 3–9: ONE LUXURY PAGE PER DAY (MEALS -> 2 RECIPES -> LIST)    */
  /* ------------------------------------------------------------------ */
  weekDayPlans.forEach((day) => {
    const pal = DAY_PALETTES[day.accent];
    doc.addPage();
    drawChrome(`DAY ${day.dayNumber} · ${day.dayName.toUpperCase()}`, pal.tint);

    let dy = 21;

    // 1. Editorial Day Banner
    setFill(pal.dark);
    doc.roundedRect(M, dy, CW, 21, 3.5, 3.5, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.4);
    setText([238, 244, 238]);
    doc.text(`DAY ${day.dayNumber} OF 7  ·  6+ MONTHS REAL FOOD`, M + 6, dy + 7);
    doc.setFont("times", "bold");
    doc.setFontSize(19);
    setText(WHITE);
    doc.text(`${day.dayName} — ${day.theme}`, M + 6, dy + 15.8);
    if (day.fullDay) {
      setFill(GOLD_BG);
      doc.roundedRect(PW - M - 26, dy + 6.5, 21, 7.5, 3.7, 3.7, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(6.2);
      setText(GOLD_TEXT);
      doc.text("FULL DAY", PW - M - 15.5, dy + 11.4, { align: "center" });
    }
    dy += 26;

    // 2. Day's Meals Strip (4 concise boxes)
    const mbGap = 3.5;
    const mbW = (CW - mbGap * 3) / 4;
    const mbH = 22;
    day.mealsOverview.forEach((m, i) => {
      const mx = M + i * (mbW + mbGap);
      setFill(m.status === "included" ? WHITE : m.status === "no-prep" ? CREAM : [245, 241, 233]);
      setDraw(m.status === "included" ? pal.dark : LINE);
      doc.setLineWidth(m.status === "included" ? 0.35 : 0.2);
      doc.roundedRect(mx, dy, mbW, mbH, 2.2, 2.2, "FD");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(6.1);
      setText(pal.dark);
      doc.text(m.slot.toUpperCase(), mx + 3, dy + 5.2);

      doc.setFont("helvetica", m.status === "reserved" ? "italic" : "bold");
      doc.setFontSize(7.1);
      setText(m.status === "reserved" ? MUTED : INK);
      const tLines = wrap(m.title, mbW - 6);
      tLines.slice(0, 2).forEach((ln, li) => {
        doc.text(ln, mx + 3, dy + 10.2 + li * 3.4);
      });

      if (m.note) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(5.7);
        setText(m.status === "included" ? pal.pillText : MUTED);
        doc.text(wrap(m.note, mbW - 6)[0], mx + 3, dy + mbH - 2.6);
      }
    });
    dy += mbH + 7;

    // 3. Section Header: 2 Easy Recipes
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.8);
    setText(pal.pillText);
    doc.text(`HOW TO PREPARE  ·  2 EASY RECIPES FOR DAY ${day.dayNumber}`, M, dy);
    setDraw(pal.soft);
    doc.setLineWidth(0.35);
    doc.line(M, dy + 2, PW - M, dy + 2);
    dy += 6;

    // Two generous recipe cards side by side (115 mm tall!)
    const rcGap = 6;
    const rcW = (CW - rcGap) / 2;
    const rcH = 122;

    day.recipes.forEach((recipe, rIdx) => {
      const rx = M + rIdx * (rcW + rcGap);
      setFill(recipe.featured ? [255, 252, 244] : WHITE);
      setDraw(recipe.featured ? GOLD_BORDER : LINE);
      doc.setLineWidth(recipe.featured ? 0.55 : 0.25);
      doc.roundedRect(rx, dy, rcW, rcH, 3.5, 3.5, "FD");

      // Header tint inside recipe card
      setFill(recipe.featured ? GOLD_BG : pal.tint);
      doc.roundedRect(rx, dy, rcW, 24, 3.5, 3.5, "F");
      setFill(recipe.featured ? [255, 252, 244] : WHITE);
      doc.rect(rx, dy + 20, rcW, 4.2, "F");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(6.5);
      setText(recipe.featured ? GOLD_TEXT : pal.dark);
      doc.text(`${recipe.slot.toUpperCase()}  ·  ${recipe.tag.toUpperCase()}`, rx + 5, dy + 6.5);
      doc.setFont("helvetica", "normal");
      setText(MUTED);
      doc.text(recipe.timeLabel, rx + rcW - 5, dy + 6.5, { align: "right" });

      doc.setFont("times", "bold");
      doc.setFontSize(13);
      setText(SAGE_DEEP);
      const nameLines = wrap(recipe.recipeName, rcW - 10);
      nameLines.slice(0, 2).forEach((ln, li) => {
        doc.text(ln, rx + 5, dy + 13 + li * 5.2);
      });

      // Summary
      let sy = dy + (nameLines.length > 1 ? 26.5 : 23.5);
      doc.setFont("helvetica", "italic");
      doc.setFontSize(7.4);
      setText(MUTED);
      const sumLines = wrap(recipe.summary, rcW - 10);
      sumLines.slice(0, 2).forEach((ln) => {
        doc.text(ln, rx + 5, sy);
        sy += 3.7;
      });
      sy += 3;

      // Featured small photo strip inside Day 1 Salmon Soup card!
      if (recipe.featured && soupPhoto) {
        setFill(CREAM);
        doc.roundedRect(rx + 5, sy - 1, rcW - 10, 22, 2.2, 2.2, "F");
        drawFittedImage(doc, soupPhoto, rx + 6.5, sy, rcW - 13, 20);
        sy += 24;
      }

      // Simple numbered steps
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7);
      setText(recipe.featured ? GOLD_TEXT : pal.dark);
      doc.text("SIMPLE STEPS", rx + 5, sy);
      sy += 4.5;

      recipe.steps.forEach((stepText, sIdx) => {
        const sLines = wrap(stepText, rcW - 17);
        const maxBottom = dy + rcH - 18;
        if (sy > maxBottom) return;
        setFill(recipe.featured ? GOLD_BORDER : pal.dark);
        doc.circle(rx + 7.2, sy - 1.1, 2.3, "F");
        doc.setFont("helvetica", "bold");
        doc.setFontSize(6.5);
        setText(WHITE);
        doc.text(String(sIdx + 1), rx + 7.2, sy - 0.1, { align: "center" });

        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.4);
        setText(INK);
        sLines.forEach((ln) => {
          if (sy <= maxBottom) {
            doc.text(ln, rx + 11.5, sy);
            sy += 3.55;
          }
        });
        sy += 2;
      });

      // Mom tip box at bottom of card
      setFill(recipe.featured ? GOLD_BG : pal.tint);
      doc.roundedRect(rx + 4, dy + rcH - 16, rcW - 8, 12.5, 2, 2, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(6.6);
      setText(recipe.featured ? GOLD_TEXT : pal.pillText);
      doc.text("MOM TIP:", rx + 7, dy + rcH - 10.7);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(6.7);
      setText(INK);
      doc.text(wrap(recipe.momTip, rcW - 24).slice(0, 2), rx + 19, dy + rcH - 10.7);
    });

    dy += rcH + 9;

    // 4. Shopping List Section DIRECTLY AFTER the 2 recipes
    setFill(pal.tint);
    setDraw(pal.soft);
    doc.setLineWidth(0.35);
    const listBoxH = 66;
    doc.roundedRect(M, dy, CW, listBoxH, 3.5, 3.5, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.2);
    setText(pal.pillText);
    doc.text(day.shoppingTitle.toUpperCase(), M + 6, dy + 8.5);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    setText(MUTED);
    doc.text(`${day.shoppingItems.length} items for today's 2 recipes`, PW - M - 6, dy + 8.5, {
      align: "right",
    });
    setDraw(pal.soft);
    doc.line(M + 6, dy + 11, PW - M - 6, dy + 11);

    // Two crisp columns of checkboxes
    const itemColW = (CW - 18) / 2;
    day.shoppingItems.forEach((item, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const ix = M + 6 + col * (itemColW + 6);
      const iy = dy + 18 + row * 7.6;
      if (iy > dy + listBoxH - 10) return;

      setFill(WHITE);
      setDraw(pal.soft);
      doc.setLineWidth(0.22);
      doc.roundedRect(ix, iy - 3.6, itemColW, 6.2, 1.4, 1.4, "FD");

      setDraw(pal.dark);
      doc.setLineWidth(0.25);
      doc.roundedRect(ix + 2, iy - 2.1, 2.9, 2.9, 0.5, 0.5, "S");

      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      setText(INK);
      doc.text(wrap(item, itemColW - 8)[0], ix + 6.8, iy + 0.3);
    });

    if (day.otherMealsNote) {
      doc.setFont("helvetica", "italic");
      doc.setFontSize(6.9);
      setText(MUTED);
      doc.text(wrap(day.otherMealsNote, CW - 14)[0], M + 6, dy + listBoxH - 4.5);
    }
  });

  /* ------------------------------------------------------------------ */
  /* PAGE 10: ELEGANT CLOSING PAGE & APP INVITATION                     */
  /* ------------------------------------------------------------------ */
  doc.addPage();
  setFill(SAGE_DEEP);
  doc.rect(0, 0, PW, PH, "F");

  setFill([46, 79, 62]);
  doc.circle(24, 30, 62, "F");
  setFill([46, 79, 62]);
  doc.circle(PW - 10, PH - 20, 72, "F");

  setDraw([116, 146, 125]);
  doc.setLineWidth(0.35);
  doc.roundedRect(12, 12, PW - 24, PH - 24, 4, 4, "S");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  setText([228, 200, 145]);
  doc.text("BABYBITES  ·  YOUR CALM FEEDING COMPANION", PW / 2, 34, { align: "center" });

  doc.setFont("times", "bold");
  doc.setFontSize(30);
  setText(WHITE);
  doc.text("Simple, nourishing meals", PW / 2, 52, { align: "center" });
  doc.text("for every stage.", PW / 2, 64, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  setText([212, 224, 214]);
  doc.text("You now have Day 1 to Day 7 in your hands. Whenever you want", PW / 2, 75, {
    align: "center",
  });
  doc.text("every single meal, Weeks 2–12, and 250+ recipes, come join us inside BabyBites.", PW / 2, 81, {
    align: "center",
  });

  if (showcasePhoto) {
    setFill(WHITE);
    doc.roundedRect((PW - 118) / 2, 92, 118, 134, 5, 5, "F");
    drawFittedImage(doc, showcasePhoto, (PW - 112) / 2, 95, 112, 128);
  }

  const btnW = 104;
  const btnH = 13;
  const btnX = (PW - btnW) / 2;
  const btnY = 238;
  setFill([240, 190, 96]);
  doc.roundedRect(btnX, btnY, btnW, btnH, 6.5, 6.5, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  setText(SAGE_DEEP);
  doc.text("DISCOVER THE BABYBITES APP", PW / 2, btnY + 8.3, { align: "center" });
  doc.link(btnX, btnY, btnW, btnH, { url: BABYBITES_JOIN_URL });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  setText([212, 224, 214]);
  doc.text("250+ recipes  ·  12 full weekly plans  ·  Smart grocery lists  ·  Moms community", PW / 2, 261, {
    align: "center",
  });
  doc.setFont("helvetica", "bold");
  setText([228, 200, 145]);
  doc.text("https://join.babybites.space/", PW / 2, 270, { align: "center" });
  doc.link((PW - 68) / 2, 265, 68, 7, { url: BABYBITES_JOIN_URL });

  return doc;
}

export async function downloadSalmonWeeklyPlannerPdf() {
  const doc = await buildSalmonWeeklyPlannerPdf();
  doc.save("BabyBites-Week1-Day-by-Day-Meal-Planner.pdf");
}
