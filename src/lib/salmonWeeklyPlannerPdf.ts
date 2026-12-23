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
const M = 14;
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
const GOLD_BORDER: RGB = [220, 178, 102];
const GOLD_TEXT: RGB = [132, 76, 18];

const DAY_PALETTES: Record<
  DayPlanSection["accent"],
  { dark: RGB; soft: RGB; tint: RGB; pillText: RGB }
> = {
  sage: {
    dark: [82, 112, 89],
    soft: [204, 219, 202],
    tint: [236, 242, 234],
    pillText: [36, 64, 50],
  },
  terracotta: {
    dark: [168, 111, 84],
    soft: [230, 208, 193],
    tint: [251, 241, 234],
    pillText: [125, 75, 52],
  },
  sky: {
    dark: [88, 117, 142],
    soft: [200, 216, 230],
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

  // Reusable eBook ornamental divider line with center diamond
  const drawEbookDivider = (yPos: number, label: string, lineColor: RGB, labelColor: RGB) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.6);
    const textW = doc.getTextWidth(label.toUpperCase()) + 8;
    const center = PW / 2;
    setDraw(lineColor);
    doc.setLineWidth(0.3);
    doc.line(M, yPos, center - textW / 2 - 2.5, yPos);
    doc.line(center + textW / 2 + 2.5, yPos, PW - M, yPos);

    // Subtle diamond accents
    setFill(GOLD_BORDER);
    doc.circle(center - textW / 2 - 1.2, yPos, 0.7, "F");
    doc.circle(center + textW / 2 + 1.2, yPos, 0.7, "F");

    setText(labelColor);
    doc.text(label.toUpperCase(), center, yPos + 0.9, { align: "center" });
  };

  const drawChrome = (rightLabel: string, tintCircle: RGB = [238, 243, 235]) => {
    setFill(CREAM);
    doc.rect(0, 0, PW, PH, "F");

    // Soft botanical glow top right
    setFill(tintCircle);
    doc.circle(PW + 8, -10, 42, "F");

    // Delicate inner eBook frame line
    setDraw([231, 227, 218]);
    doc.setLineWidth(0.25);
    doc.roundedRect(8, 8, PW - 16, PH - 16, 3, 3, "S");

    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.9);
    setText(MUTED);
    doc.text("BABYBITES EBOOK  ·  6+ MONTHS REAL FOOD", M, 13.2);
    doc.text(rightLabel.toUpperCase(), PW - M, 13.2, { align: "right" });
    setDraw(LINE);
    doc.setLineWidth(0.25);
    doc.line(M, 15.6, PW - M, 15.6);

    // Footer
    setDraw(LINE);
    doc.setLineWidth(0.2);
    doc.line(M, PH - 14, PW - M, PH - 14);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.9);
    setText(MUTED);
    doc.text("BabyBites  ·  Real food for every stage  ·  ", M, PH - 9.8);
    doc.setFont("helvetica", "bold");
    setText(SAGE_DARK);
    const linkX = M + 51;
    doc.text("join.babybites.space", linkX, PH - 9.8);
    doc.link(linkX, PH - 13, 33, 4.5, { url: BABYBITES_JOIN_URL });

    doc.setFont("helvetica", "normal");
    setText(MUTED);
    doc.text(`Page ${doc.getNumberOfPages()} of 10`, PW - M, PH - 9.8, { align: "right" });
  };

  /* ------------------------------------------------------------------ */
  /* PAGE 1: LUXURY EBOOK COVER                                         */
  /* ------------------------------------------------------------------ */
  setFill(CREAM);
  doc.rect(0, 0, PW, PH, "F");

  setFill([231, 239, 229]);
  doc.circle(-12, 24, 62, "F");
  setFill([246, 235, 217]);
  doc.circle(PW + 10, PH - 20, 74, "F");
  setFill([239, 244, 237]);
  doc.circle(PW - 10, 42, 34, "F");

  // Double editorial cover border
  setDraw(SAGE_SOFT);
  doc.setLineWidth(0.5);
  doc.roundedRect(10, 10, PW - 20, PH - 20, 4, 4, "S");
  setDraw(GOLD_BORDER);
  doc.setLineWidth(0.22);
  doc.roundedRect(12.8, 12.8, PW - 25.6, PH - 25.6, 3, 3, "S");

  setFill(WHITE);
  setDraw(SAGE_SOFT);
  doc.setLineWidth(0.25);
  doc.roundedRect((PW - 76) / 2, 26, 76, 8.5, 4.2, 4.2, "FD");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.4);
  setText(SAGE_DARK);
  doc.text("BABYBITES EBOOK  ·  6+ MONTHS", PW / 2, 31.6, { align: "center" });

  doc.setFont("times", "bold");
  doc.setFontSize(34);
  setText(SAGE_DEEP);
  doc.text("Week 1 Baby", PW / 2, 55, { align: "center" });
  doc.text("Meal Planner", PW / 2, 68, { align: "center" });

  // Gold ornament under title
  setDraw(GOLD_BORDER);
  doc.setLineWidth(0.4);
  doc.line(PW / 2 - 24, 74.5, PW / 2 - 3, 74.5);
  doc.line(PW / 2 + 3, 74.5, PW / 2 + 24, 74.5);
  setFill(GOLD_BORDER);
  doc.circle(PW / 2, 74.5, 1.1, "F");

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  setText(MUTED);
  doc.text("Featuring Salmon, Spinach & Quinoa Soup", PW / 2, 84, { align: "center" });
  doc.setFontSize(9);
  doc.text("7 Daily Chapters · Ingredients, Easy Steps & Daily Shopping Lists", PW / 2, 91, {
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
    ["14 Complete Recipes", GOLD_BG, GOLD_TEXT],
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
  doc.text("Pancakes · Nourishing Soups · BLW Finger Foods · Family-Style Bites", PW / 2, 260, {
    align: "center",
  });
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  setText(SAGE_DARK);
  doc.text("Explore the full app at join.babybites.space", PW / 2, 270, { align: "center" });
  doc.link((PW - 72) / 2, 265.5, 72, 7, { url: BABYBITES_JOIN_URL });

  /* ------------------------------------------------------------------ */
  /* PAGE 2: WEEK 1 OVERVIEW TABLE                                      */
  /* ------------------------------------------------------------------ */
  doc.addPage();
  drawChrome("CONTENTS & WEEK 1 OVERVIEW");
  let y = 24;

  doc.setFont("times", "bold");
  doc.setFontSize(26);
  setText(SAGE_DEEP);
  doc.text("Week 1 Meal Planner", M, y + 3);
  y += 10;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  setText(MUTED);
  doc.text(
    wrap(
      "Your calm real-food guide for 6+ months. Each of the next 7 chapter pages gives you that day's foods, 2 complete recipes (with exact ingredients + simple steps), and that day's shopping list.",
      CW - 4,
    ),
    M,
    y,
  );
  y += 14;

  const cols = [27, (CW - 27) / 4, (CW - 27) / 4, (CW - 27) / 4, (CW - 27) / 4];
  const heads = ["DAY", "BREAKFAST", "LUNCH", "DINNER", "SNACK"];

  setFill(SAGE_DARK);
  doc.roundedRect(M, y, CW, 11.5, 2.2, 2.2, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.1);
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
    doc.text(row.day, M + 3.5, y + 9.2);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.6);
    setText(MUTED);
    doc.text(`CH. 0${idx + 1} · P.${idx + 3}`, M + 3.5, y + 13.5);
    if (row.fullDay) {
      setFill([219, 234, 217]);
      doc.roundedRect(M + 3.2, y + 15.8, 17, 4.4, 1.5, 1.5, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(5.5);
      setText(SAGE_DEEP);
      doc.text("FULL DAY", M + 11.7, y + 18.8, { align: "center" });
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
        doc.setFontSize(7.6);
        setText(c.highlight ? GOLD_TEXT : INK);
        const lines = wrap(c.title, cols[ci + 1] - 6.5);
        const sy = lines.length > 2 ? y + 7.2 : y + 10.4;
        lines.slice(0, 3).forEach((ln, li) => {
          doc.text(ln, cx + 3.4, sy + li * 3.7);
        });
        if (c.sublabel) {
          doc.setFont("helvetica", "bold");
          doc.setFontSize(5.7);
          setText(SAGE_DARK);
          doc.text(c.sublabel.toUpperCase(), cx + 3.4, y + rowH - 3.6);
        }
      }
      cx += cols[ci + 1];
    });
    y += rowH;
  });

  y += 11;
  drawEbookDivider(y, "How Each Chapter Page Works", SAGE_SOFT, SAGE_DARK);
  y += 6;

  const howCols: [string, string][] = [
    ["1. Today's Menu", "See all daily meals clearly at the top."],
    ["2. Ingredients + Easy Steps", "2 complete, mom-friendly recipes side by side."],
    ["3. Today's Shopping List", "Check off just what you need for that day."],
  ];
  const hcW = (CW - 8) / 3;
  howCols.forEach(([title, desc], i) => {
    const hx2 = M + i * (hcW + 4);
    setFill(WHITE);
    setDraw(LINE);
    doc.setLineWidth(0.22);
    doc.roundedRect(hx2, y, hcW, 24, 2.8, 2.8, "FD");
    setFill(i === 0 ? SAGE_DARK : i === 1 ? GOLD_BORDER : [168, 111, 84]);
    doc.roundedRect(hx2, y, hcW, 2.2, 1, 1, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.2);
    setText(SAGE_DEEP);
    doc.text(title, hx2 + hcW / 2, y + 10, { align: "center" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.2);
    setText(MUTED);
    doc.text(wrap(desc, hcW - 10), hx2 + hcW / 2, y + 15.5, { align: "center" });
  });

  /* ------------------------------------------------------------------ */
  /* PAGES 3–9: LUXURY EBOOK CHAPTER PER DAY                            */
  /* ------------------------------------------------------------------ */
  weekDayPlans.forEach((day) => {
    const pal = DAY_PALETTES[day.accent];
    doc.addPage();
    drawChrome(`${day.chapterLabel}  ·  ${day.dayName}`, pal.tint);

    let dy = 19.5;

    // 1. Ebook Chapter Banner with Double Line Accent
    setFill(pal.dark);
    doc.roundedRect(M, dy, CW, 21, 3.2, 3.2, "F");
    setDraw([255, 255, 255]);
    doc.setLineWidth(0.22);
    doc.roundedRect(M + 1.8, dy + 1.8, CW - 3.6, 17.4, 2.4, 2.4, "S");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.6);
    setText([240, 232, 210]);
    doc.text(`${day.chapterLabel.toUpperCase()}  ·  DAY ${day.dayNumber} OF 7`, M + 6, dy + 7.2);
    doc.setFont("times", "bold");
    doc.setFontSize(17.5);
    setText(WHITE);
    doc.text(`${day.dayName} — ${day.theme}`, M + 6, dy + 15.5);

    if (day.fullDay) {
      setFill(GOLD_BG);
      doc.roundedRect(PW - M - 26, dy + 6.5, 20.5, 7.2, 3.6, 3.6, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(5.8);
      setText(GOLD_TEXT);
      doc.text("FULL DAY", PW - M - 15.75, dy + 11.2, { align: "center" });
    }
    dy += 25;

    // 2. Today's Meals Strip (4 concise boxes)
    const mbGap = 3.2;
    const mbW = (CW - mbGap * 3) / 4;
    const mbH = 19;
    day.mealsOverview.forEach((m, i) => {
      const mx = M + i * (mbW + mbGap);
      setFill(m.status === "included" ? WHITE : m.status === "no-prep" ? CREAM : [245, 241, 233]);
      setDraw(m.status === "included" ? pal.dark : LINE);
      doc.setLineWidth(m.status === "included" ? 0.35 : 0.2);
      doc.roundedRect(mx, dy, mbW, mbH, 2.2, 2.2, "FD");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(5.9);
      setText(pal.dark);
      doc.text(m.slot.toUpperCase(), mx + 2.8, dy + 4.8);

      doc.setFont("helvetica", m.status === "reserved" ? "italic" : "bold");
      doc.setFontSize(6.8);
      setText(m.status === "reserved" ? MUTED : INK);
      const tLines = wrap(m.title, mbW - 5.5);
      tLines.slice(0, 2).forEach((ln, li) => {
        doc.text(ln, mx + 2.8, dy + 9.4 + li * 3.1);
      });

      if (m.note) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(5.4);
        setText(m.status === "included" ? pal.pillText : MUTED);
        doc.text(wrap(m.note, mbW - 5.5)[0], mx + 2.8, dy + mbH - 2.3);
      }
    });
    dy += mbH + 5.5;

    // Ornamental divider: Recipes section
    drawEbookDivider(
      dy,
      `Day ${day.dayNumber} Recipes · Ingredients & Simple Steps`,
      pal.soft,
      pal.pillText,
    );
    dy += 4.2;

    // 3. Two FULL Recipe Cards (with Ingredients + Divider + Steps + Mom Tip)
    const rcGap = 5.5;
    const rcW = (CW - rcGap) / 2;
    const rcH = 142;

    day.recipes.forEach((recipe, rIdx) => {
      const rx = M + rIdx * (rcW + rcGap);
      setFill(recipe.featured ? [255, 252, 244] : WHITE);
      setDraw(recipe.featured ? GOLD_BORDER : LINE);
      doc.setLineWidth(recipe.featured ? 0.55 : 0.25);
      doc.roundedRect(rx, dy, rcW, rcH, 3.2, 3.2, "FD");

      // Header band
      setFill(recipe.featured ? GOLD_BG : pal.tint);
      doc.roundedRect(rx, dy, rcW, 21.5, 3.2, 3.2, "F");
      setFill(recipe.featured ? [255, 252, 244] : WHITE);
      doc.rect(rx, dy + 18, rcW, 3.8, "F");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(5.9);
      setText(recipe.featured ? GOLD_TEXT : pal.dark);
      doc.text(`${recipe.slot.toUpperCase()}  ·  ${recipe.tag.toUpperCase()}`, rx + 4.5, dy + 5.7);
      doc.setFont("helvetica", "normal");
      setText(MUTED);
      doc.text(`${recipe.timeLabel} · ${recipe.yieldLabel}`, rx + rcW - 4.5, dy + 5.7, {
        align: "right",
      });

      doc.setFont("times", "bold");
      doc.setFontSize(12);
      setText(SAGE_DEEP);
      const nameLines = wrap(recipe.recipeName, rcW - 9);
      nameLines.slice(0, 2).forEach((ln, li) => {
        doc.text(ln, rx + 4.5, dy + 11.4 + li * 4.7);
      });

      let ry = dy + (nameLines.length > 1 ? 22.8 : 20.4);

      // Summary italic line
      doc.setFont("helvetica", "italic");
      doc.setFontSize(6.8);
      setText(MUTED);
      wrap(recipe.summary, rcW - 9).slice(0, 2).forEach((ln) => {
        doc.text(ln, rx + 4.5, ry);
        ry += 3.2;
      });
      ry += 2;

      // INGREDIENTS BOX
      const ingCount = recipe.ingredients.length;
      const ingBoxH = 7.5 + ingCount * 3.85 + 1.5;
      setFill(CREAM);
      setDraw([233, 226, 213]);
      doc.setLineWidth(0.2);
      doc.roundedRect(rx + 4, ry, rcW - 8, ingBoxH, 2.2, 2.2, "FD");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(6.3);
      setText(recipe.featured ? GOLD_TEXT : pal.dark);
      doc.text("INGREDIENTS", rx + 7, ry + 4.5);

      let iy = ry + 8.6;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(6.9);
      setText(INK);
      recipe.ingredients.forEach((ing) => {
        setFill(recipe.featured ? GOLD_BORDER : pal.dark);
        doc.circle(rx + 7.5, iy - 1, 0.75, "F");
        doc.text(wrap(ing, rcW - 18)[0], rx + 10, iy);
        iy += 3.85;
      });

      ry += ingBoxH + 3.5;

      // Thin divider between Ingredients & How to Prepare
      setDraw([228, 223, 212]);
      doc.setLineWidth(0.22);
      doc.line(rx + 4.5, ry, rx + rcW - 4.5, ry);
      ry += 4.5;

      doc.setFont("helvetica", "bold");
      doc.setFontSize(6.4);
      setText(recipe.featured ? GOLD_TEXT : pal.dark);
      doc.text("HOW TO PREPARE", rx + 4.5, ry);
      ry += 4.3;

      // Simple numbered steps
      const maxBottom = dy + rcH - 16.5;
      recipe.steps.forEach((stepText, sIdx) => {
        if (ry > maxBottom) return;
        const sLines = wrap(stepText, rcW - 16);
        setFill(recipe.featured ? GOLD_BORDER : pal.dark);
        doc.circle(rx + 6.9, ry - 1, 2.1, "F");
        doc.setFont("helvetica", "bold");
        doc.setFontSize(6.2);
        setText(WHITE);
        doc.text(String(sIdx + 1), rx + 6.9, ry - 0.1, { align: "center" });

        doc.setFont("helvetica", "normal");
        doc.setFontSize(7);
        setText(INK);
        sLines.forEach((ln) => {
          if (ry <= maxBottom) {
            doc.text(ln, rx + 10.8, ry);
            ry += 3.35;
          }
        });
        ry += 1.6;
      });

      // Mom tip box at bottom of card
      setFill(recipe.featured ? GOLD_BG : pal.tint);
      doc.roundedRect(rx + 3.8, dy + rcH - 14.5, rcW - 7.6, 11.2, 2, 2, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(6.2);
      setText(recipe.featured ? GOLD_TEXT : pal.pillText);
      doc.text("MOM TIP:", rx + 6.5, dy + rcH - 9.7);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(6.3);
      setText(INK);
      doc.text(wrap(recipe.momTip, rcW - 23).slice(0, 2), rx + 18, dy + rcH - 9.7);
    });

    dy += rcH + 5.5;

    // Ornamental divider: Shopping List section
    drawEbookDivider(dy, "Daily Shopping Checklist", pal.soft, pal.pillText);
    dy += 3.8;

    // 4. Shopping List DIRECTLY AFTER the 2 recipes
    const listBoxH = 56;
    setFill(pal.tint);
    setDraw(pal.soft);
    doc.setLineWidth(0.32);
    doc.roundedRect(M, dy, CW, listBoxH, 3.2, 3.2, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.4);
    setText(pal.pillText);
    doc.text(day.shoppingTitle.toUpperCase(), M + 5.5, dy + 6.8);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.7);
    setText(MUTED);
    doc.text(`${day.shoppingItems.length} items for today's 2 recipes`, PW - M - 5.5, dy + 6.8, {
      align: "right",
    });
    setDraw(pal.soft);
    doc.line(M + 5.5, dy + 9, PW - M - 5.5, dy + 9);

    const itemColW = (CW - 16) / 2;
    day.shoppingItems.forEach((item, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const ix = M + 5.5 + col * (itemColW + 5);
      const iy = dy + 15 + row * 6.8;
      if (iy > dy + listBoxH - 9) return;

      setFill(WHITE);
      setDraw(pal.soft);
      doc.setLineWidth(0.2);
      doc.roundedRect(ix, iy - 3.3, itemColW, 5.6, 1.3, 1.3, "FD");

      setDraw(pal.dark);
      doc.setLineWidth(0.25);
      doc.roundedRect(ix + 1.8, iy - 1.9, 2.7, 2.7, 0.5, 0.5, "S");

      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.1);
      setText(INK);
      doc.text(wrap(item, itemColW - 7.5)[0], ix + 6.2, iy + 0.35);
    });

    if (day.otherMealsNote) {
      doc.setFont("helvetica", "italic");
      doc.setFontSize(6.6);
      setText(MUTED);
      doc.text(wrap(day.otherMealsNote, CW - 12)[0], M + 5.5, dy + listBoxH - 3.5);
    }
  });

  /* ------------------------------------------------------------------ */
  /* PAGE 10: ELEGANT CLOSING PAGE                                      */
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
  doc.text("You now have all 7 chapters in your hands. Whenever you want", PW / 2, 75, {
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
  doc.save("BabyBites-Week1-eBook-Meal-Planner.pdf");
}
