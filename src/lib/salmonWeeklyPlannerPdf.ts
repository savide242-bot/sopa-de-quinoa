import { jsPDF } from "jspdf";
import heroSoupImg from "@/assets/recipe-salmon-spinach-quinoa-soup.webp";
import appShowcaseImg from "@/assets/babybites-app-showcase.jpg";
import {
  BABYBITES_JOIN_URL,
  aisleShoppingList,
  dailyPreparations,
  reservedSlotsNote,
  weeklyPlanRows,
  type PrepRecipeEntry,
} from "@/data/salmonWeeklyPlan";

const PW = 210;
const PH = 297;
const M = 16;
const CW = PW - M * 2;
const TOP = 24;
const BOTTOM = PH - 19;

type RGB = [number, number, number];

// Refined editorial palette (inspired by the uploaded screenshot)
const CREAM: RGB = [251, 248, 243];
const WHITE: RGB = [255, 255, 255];
const INK: RGB = [38, 46, 41];
const MUTED: RGB = [112, 120, 114];
const LINE: RGB = [225, 222, 213];
const SAGE_DARK: RGB = [82, 112, 89]; // #527059
const SAGE_DEEP: RGB = [36, 64, 50]; // #244032
const SAGE_MID: RGB = [143, 173, 148];
const SAGE_TINT: RGB = [235, 241, 233];
const SAGE_SOFT: RGB = [208, 222, 206];
const GOLD_BG: RGB = [255, 245, 224];
const GOLD_BORDER: RGB = [224, 180, 108];
const GOLD_TEXT: RGB = [132, 76, 18];
const TERRACOTTA: RGB = [176, 122, 96];
const TERRACOTTA_TINT: RGB = [251, 240, 232];
const SKY_DARK: RGB = [89, 118, 143];
const SKY_TINT: RGB = [236, 243, 248];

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
  mode: "cover" | "contain" = "contain",
) {
  const imgRatio = img.w / img.h;
  const boxRatio = boxW / boxH;
  let dw = boxW;
  let dh = boxH;
  let dx = x;
  let dy = y;
  if (mode === "contain") {
    if (imgRatio > boxRatio) {
      dh = boxW / imgRatio;
      dy = y + (boxH - dh) / 2;
    } else {
      dw = boxH * imgRatio;
      dx = x + (boxW - dw) / 2;
    }
  } else {
    if (imgRatio > boxRatio) {
      dw = boxH * imgRatio;
      dx = x + (boxW - dw) / 2;
    } else {
      dh = boxW / imgRatio;
      dy = y + (boxH - dh) / 2;
    }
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

  const drawChrome = (rightLabel: string, pageNumberLabel?: string) => {
    setFill(CREAM);
    doc.rect(0, 0, PW, PH, "F");

    // Soft top-right botanical accent circle
    setFill([238, 243, 235]);
    doc.circle(PW + 8, -10, 38, "F");

    // Hairline top bar (matches uploaded screenshot)
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.2);
    setText(MUTED);
    doc.text("BABY MEAL PLANNER", M, 12.5);
    doc.text(rightLabel.toUpperCase(), PW - M, 12.5, { align: "right" });
    setDraw(LINE);
    doc.setLineWidth(0.25);
    doc.line(M, 15.5, PW - M, 15.5);

    // Elegant subtle footer
    setDraw(LINE);
    doc.setLineWidth(0.2);
    doc.line(M, PH - 14.5, PW - M, PH - 14.5);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.2);
    setText(MUTED);
    doc.text("BabyBites  ·  Gentle nutrition for every stage  ·  ", M, PH - 9.5);
    doc.setFont("helvetica", "bold");
    setText(SAGE_DARK);
    const linkX = M + 58;
    doc.text("join.babybites.space", linkX, PH - 9.5);
    doc.link(linkX, PH - 13, 33, 5, { url: BABYBITES_JOIN_URL });

    doc.setFont("helvetica", "normal");
    setText(MUTED);
    doc.text(pageNumberLabel ?? `Page ${doc.getNumberOfPages()}`, PW - M, PH - 9.5, {
      align: "right",
    });
  };

  /* ------------------------------------------------------------------ */
  /* PAGE 1: LUXURY EDITORIAL COVER                                     */
  /* ------------------------------------------------------------------ */
  setFill(CREAM);
  doc.rect(0, 0, PW, PH, "F");

  // Layered soft organic accents
  setFill([231, 239, 229]);
  doc.circle(-12, 24, 62, "F");
  setFill([246, 235, 217]);
  doc.circle(PW + 10, PH - 20, 74, "F");
  setFill([239, 244, 237]);
  doc.circle(PW - 10, 42, 34, "F");

  // Delicate outer editorial border
  setDraw(SAGE_SOFT);
  doc.setLineWidth(0.45);
  doc.roundedRect(11, 11, PW - 22, PH - 22, 4, 4, "S");
  setDraw(GOLD_BORDER);
  doc.setLineWidth(0.2);
  doc.roundedRect(13.5, 13.5, PW - 27, PH - 27, 3, 3, "S");

  // Brand eyebrow
  setFill(WHITE);
  setDraw(SAGE_SOFT);
  doc.setLineWidth(0.25);
  doc.roundedRect((PW - 68) / 2, 26, 68, 8.5, 4.2, 4.2, "FD");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.6);
  setText(SAGE_DARK);
  doc.text("BABYBITES  ·  6–9 MONTHS", PW / 2, 31.6, { align: "center" });

  // Cover Title
  doc.setFont("times", "bold");
  doc.setFontSize(34);
  setText(SAGE_DEEP);
  doc.text("Week 1 Baby", PW / 2, 55, { align: "center" });
  doc.text("Meal Planner", PW / 2, 68, { align: "center" });

  // Soft gold divider bar
  setFill(GOLD_BORDER);
  doc.roundedRect((PW - 26) / 2, 74, 26, 1.1, 0.5, 0.5, "F");

  // Cover Subtitle
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  setText(MUTED);
  doc.text("Featuring Salmon, Spinach & Quinoa Soup", PW / 2, 84, { align: "center" });
  doc.setFontSize(9);
  doc.text("Gentle textures, balanced nutrients, and calm stress-free mealtimes", PW / 2, 91, {
    align: "center",
  });

  // Framed Hero Photo
  const frameW = 104;
  const frameH = 128;
  const frameX = (PW - frameW) / 2;
  const frameY = 101;
  // Soft shadow backing
  setFill([222, 224, 215]);
  doc.roundedRect(frameX + 2.2, frameY + 2.4, frameW, frameH, 6, 6, "F");
  setFill(WHITE);
  setDraw(LINE);
  doc.setLineWidth(0.35);
  doc.roundedRect(frameX, frameY, frameW, frameH, 6, 6, "FD");

  if (soupPhoto) {
    drawFittedImage(doc, soupPhoto, frameX + 4, frameY + 4, frameW - 8, frameH - 16, "contain");
    doc.setFont("times", "italic");
    doc.setFontSize(9);
    setText(SAGE_DARK);
    doc.text("Hero Dish · Salmon, Spinach & Quinoa Soup", PW / 2, frameY + frameH - 5.5, {
      align: "center",
    });
  } else {
    setFill(SAGE_TINT);
    doc.roundedRect(frameX + 5, frameY + 5, frameW - 10, frameH - 10, 4, 4, "F");
    doc.setFont("times", "bold");
    doc.setFontSize(16);
    setText(SAGE_DARK);
    doc.text("Salmon, Spinach", PW / 2, frameY + 58, { align: "center" });
    doc.text("& Quinoa Soup", PW / 2, frameY + 67, { align: "center" });
  }

  // 3 Cover Highlight Pills
  const pills: [string, RGB, RGB][] = [
    ["7-Day Sample Plan", SAGE_TINT, SAGE_DEEP],
    ["Smart Grocery List", GOLD_BG, GOLD_TEXT],
    ["13 Easy Recipes", TERRACOTTA_TINT, TERRACOTTA],
  ];
  const pillW = 49;
  const pillGap = 5;
  let px = (PW - (pillW * 3 + pillGap * 2)) / 2;
  pills.forEach(([label, bg, fg]) => {
    setFill(bg);
    setDraw(LINE);
    doc.setLineWidth(0.2);
    doc.roundedRect(px, 240, pillW, 10, 5, 5, "FD");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.2);
    setText(fg);
    doc.text(label, px + pillW / 2, 246.4, { align: "center" });
    px += pillW + pillGap;
  });

  // Footer note on cover
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.2);
  setText(MUTED);
  doc.text(
    "Includes 2 complete days (all 4 meals), 2–3 daily meals for Days 3–7 & printable shopping list",
    PW / 2,
    260,
    { align: "center" },
  );
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  setText(SAGE_DARK);
  doc.text("Explore the full app at join.babybites.space", PW / 2, 270, { align: "center" });
  doc.link((PW - 72) / 2, 265.5, 72, 7, { url: BABYBITES_JOIN_URL });

  /* ------------------------------------------------------------------ */
  /* PAGE 2: WEEK 1 MEAL PLANNER TABLE (MATCHES UPLOADED SCREENSHOT)    */
  /* ------------------------------------------------------------------ */
  doc.addPage();
  drawChrome("6–9 MONTHS · WEEK 1");
  let y = TOP + 2;

  doc.setFont("times", "bold");
  doc.setFontSize(26);
  setText(SAGE_DEEP);
  doc.text("Week 1 Meal Planner", M, y + 3);
  y += 10.5;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.2);
  setText(MUTED);
  const intro = wrap(
    "Monday and Tuesday include all four daily meals, while Wednesday through Sunday offer two to three nourishing dishes each day. A few remaining slots are softly reserved for BabyBites.",
    CW - 8,
  );
  doc.text(intro, M, y);
  y += intro.length * 4.5 + 6;

  // Mini stat strip
  const stats: [string, string][] = [
    ["2 Full Days", "Mon & Tue · all 4 meals"],
    ["20 Open Meals", "Generous printable week"],
    ["Smart Batching", "Cook salmon soup once"],
  ];
  const stW = (CW - 8) / 3;
  stats.forEach(([t, s], i) => {
    const sx = M + i * (stW + 4);
    setFill(WHITE);
    setDraw(LINE);
    doc.setLineWidth(0.2);
    doc.roundedRect(sx, y, stW, 13, 2.2, 2.2, "FD");
    setFill(i === 0 ? SAGE_DARK : i === 1 ? GOLD_BORDER : TERRACOTTA);
    doc.roundedRect(sx, y, 2, 13, 1, 1, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.2);
    setText(INK);
    doc.text(t, sx + 5.5, y + 5.6);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.9);
    setText(MUTED);
    doc.text(s, sx + 5.5, y + 10);
  });
  y += 19;

  // Table Header (matches uploaded screenshot rounded sage bar)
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
    const rowH = 22.5;
    setFill(idx % 2 === 0 ? WHITE : SAGE_TINT);
    doc.rect(M, y, CW, rowH, "F");

    setDraw(LINE);
    doc.setLineWidth(0.2);
    doc.line(M, y + rowH, M + CW, y + rowH);

    // Day cell
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.7);
    setText(SAGE_DARK);
    doc.text(row.day, M + 3.5, y + 9.2);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.6);
    setText(MUTED);
    doc.text(row.shortDay.toUpperCase(), M + 3.5, y + 13.2);
    if (row.fullDay) {
      setFill([219, 234, 217]);
      doc.roundedRect(M + 3.2, y + 15.2, 17, 4.3, 1.5, 1.5, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(5.5);
      setText(SAGE_DEEP);
      doc.text("FULL DAY", M + 11.7, y + 18.2, { align: "center" });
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
        doc.text("Reserved in", cx + 3.5, y + 10);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(6.9);
        setText(SAGE_DARK);
        doc.text("BabyBites App ->", cx + 3.5, y + 14);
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
        const sy = lines.length > 2 ? y + 6.8 : y + 10;
        lines.slice(0, 3).forEach((ln, li) => {
          doc.text(ln, cx + 3.4, sy + li * 3.7);
        });
        if (c.sublabel) {
          doc.setFont("helvetica", "bold");
          doc.setFontSize(5.8);
          setText(SAGE_DARK);
          doc.text(c.sublabel.toUpperCase(), cx + 3.4, y + rowH - 3.3);
        }
      }
      cx += cols[ci + 1];
    });
    y += rowH;
  });

  // Gentle bottom invitation card
  y += 10;
  setFill(WHITE);
  setDraw(SAGE_SOFT);
  doc.setLineWidth(0.35);
  doc.roundedRect(M, y, CW, 29, 3.5, 3.5, "FD");
  setFill(SAGE_DARK);
  doc.roundedRect(M, y, 3.5, 29, 1.5, 1.5, "F");

  doc.setFont("times", "bold");
  doc.setFontSize(13);
  setText(SAGE_DEEP);
  doc.text("Enjoying this calm structure?", M + 9, y + 9.5);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.4);
  setText(MUTED);
  doc.text(
    wrap(
      "Inside BabyBites, every single week from 6 to 12+ months is mapped out just like this—with all reserved dinners, snacks, allergen checks, and 250+ recipes ready when you are.",
      CW - 68,
    ),
    M + 9,
    y + 15.2,
  );

  // Clean pill CTA right side
  const bw = 48;
  const bh = 9.5;
  const bx = PW - M - bw - 6;
  const by = y + 9.8;
  setFill(SAGE_DEEP);
  doc.roundedRect(bx, by, bw, bh, 4.7, 4.7, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.8);
  setText(WHITE);
  doc.text("Explore BabyBites ->", bx + bw / 2, by + 6.1, { align: "center" });
  doc.link(bx, by, bw, bh, { url: BABYBITES_JOIN_URL });

  /* ------------------------------------------------------------------ */
  /* PAGE 3: AISLE-SORTED SMART SHOPPING LIST                           */
  /* ------------------------------------------------------------------ */
  doc.addPage();
  drawChrome("WEEK 1 · SMART SHOPPING LIST");
  y = TOP + 2;

  doc.setFont("times", "bold");
  doc.setFontSize(23);
  setText(SAGE_DEEP);
  doc.text("Weekly Shopping List", M, y + 2);
  y += 9;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  setText(MUTED);
  doc.text(
    "Sorted neatly by grocery aisle so you can shop once for every open meal in Week 1 with zero wasted ingredients.",
    M,
    y,
  );
  y += 9;

  const aisleThemes: { header: RGB; text: RGB }[] = [
    { header: SAGE_TINT, text: SAGE_DEEP },
    { header: GOLD_BG, text: GOLD_TEXT },
    { header: TERRACOTTA_TINT, text: TERRACOTTA },
    { header: SKY_TINT, text: SKY_DARK },
    { header: SAGE_TINT, text: SAGE_DEEP },
  ];

  const colW = (CW - 8) / 2;
  const drawAisleCard = (
    x: number,
    top: number,
    title: string,
    items: string[],
    boxH: number,
    theme: { header: RGB; text: RGB },
  ) => {
    setFill(WHITE);
    setDraw(LINE);
    doc.setLineWidth(0.22);
    doc.roundedRect(x, top, colW, boxH, 3, 3, "FD");
    setFill(theme.header);
    doc.roundedRect(x, top, colW, 10, 3, 3, "F");
    setFill(WHITE);
    doc.rect(x, top + 7.5, colW, 2.5, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.4);
    setText(theme.text);
    doc.text(title.toUpperCase(), x + 4.5, top + 6.7);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.1);
    items.forEach((it, idx) => {
      const ty = top + 16 + idx * 5.8;
      setDraw([192, 196, 189]);
      doc.setLineWidth(0.25);
      doc.roundedRect(x + 4.5, ty - 2.8, 2.9, 2.9, 0.7, 0.7, "S");
      setText(INK);
      doc.text(wrap(it, colW - 14)[0], x + 10, ty);
    });
  };

  for (let i = 0; i < aisleShoppingList.length; i += 2) {
    const left = aisleShoppingList[i];
    const right = aisleShoppingList[i + 1];
    const maxItems = Math.max(left.items.length, right ? right.items.length : 0);
    const boxH = 16 + maxItems * 5.8 + 3;

    drawAisleCard(M, y, left.aisle, left.items, boxH, aisleThemes[i % aisleThemes.length]);
    if (right) {
      drawAisleCard(
        M + colW + 8,
        y,
        right.aisle,
        right.items,
        boxH,
        aisleThemes[(i + 1) % aisleThemes.length],
      );
    } else {
      // Paired Smart Batching Tip Card beside the 5th box
      setFill(GOLD_BG);
      setDraw(GOLD_BORDER);
      doc.setLineWidth(0.3);
      doc.roundedRect(M + colW + 8, y, colW, boxH, 3, 3, "FD");
      doc.setFont("times", "bold");
      doc.setFontSize(12);
      setText(GOLD_TEXT);
      doc.text("Smart Prep Tip", M + colW + 13, y + 10);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      setText([104, 72, 32]);
      doc.text(
        wrap(
          "Wash and chop baby spinach, steam sweet potato, and cook your salmon soup batch once on Monday to cover 4 calm meals in under 35 minutes.",
          colW - 10,
        ),
        M + colW + 13,
        y + 16.5,
      );
    }
    y += boxH + 7;
  }

  // Notes area for parents to write extra family items
  y += 2;
  setFill(WHITE);
  setDraw(LINE);
  doc.setLineWidth(0.22);
  doc.roundedRect(M, y, CW, 42, 3, 3, "FD");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  setText(SAGE_DARK);
  doc.text("MY FAMILY NOTES & EXTRAS", M + 5, y + 7.5);
  setDraw([232, 230, 224]);
  doc.setLineWidth(0.25);
  for (let l = 0; l < 4; l++) {
    const ly = y + 15 + l * 6.5;
    doc.line(M + 5, ly, PW - M - 5, ly);
  }

  /* ------------------------------------------------------------------ */
  /* PAGE 4: FEATURED HERO RECIPE MAGAZINE SPREAD                       */
  /* ------------------------------------------------------------------ */
  const heroRecipe = dailyPreparations.find((r) => r.featured)!;
  doc.addPage();
  drawChrome("FEATURED HERO RECIPE · DAY 1 LUNCH");
  y = TOP + 1;

  // Two-column hero banner
  setFill(WHITE);
  setDraw(GOLD_BORDER);
  doc.setLineWidth(0.35);
  doc.roundedRect(M, y, CW, 80, 4, 4, "FD");

  // Left text column
  setFill(GOLD_BG);
  doc.roundedRect(M + 6, y + 7, 50, 6.8, 3.4, 3.4, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(6.6);
  setText(GOLD_TEXT);
  doc.text("DAY 1 LUNCH  ·  6+ MONTHS", M + 31, y + 11.6, { align: "center" });

  doc.setFont("times", "bold");
  doc.setFontSize(22);
  setText(SAGE_DEEP);
  doc.text("Salmon, Spinach", M + 6, y + 25);
  doc.text("& Quinoa Soup", M + 6, y + 34);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  setText(MUTED);
  doc.text(wrap(heroRecipe.summary, 92), M + 6, y + 43);

  // Metric chips
  const mChips: [string, string][] = [
    ["PREP", heroRecipe.prepTime],
    ["COOK", heroRecipe.cookTime],
    ["MAKES", "4 Bowls"],
    ["FREEZES", "3 Months"],
  ];
  const mcW = 22.5;
  mChips.forEach(([lbl, val], i) => {
    const mx = M + 6 + i * (mcW + 2.2);
    setFill(SAGE_TINT);
    doc.roundedRect(mx, y + 60, mcW, 13.5, 2, 2, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(5.7);
    setText(SAGE_DARK);
    doc.text(lbl, mx + mcW / 2, y + 64.8, { align: "center" });
    doc.setFontSize(7.6);
    setText(SAGE_DEEP);
    doc.text(val, mx + mcW / 2, y + 70.5, { align: "center" });
  });

  // Right framed photo inside hero banner
  if (soupPhoto) {
    setFill(CREAM);
    doc.roundedRect(PW - M - 66, y + 5, 61, 70, 3, 3, "F");
    drawFittedImage(doc, soupPhoto, PW - M - 64.5, y + 6.5, 58, 67, "contain");
  }
  y += 89;

  // Two-column Ingredients + Method
  const ingW = 66;
  const stpX = M + ingW + 8;
  const stpW = CW - ingW - 8;

  setFill(SAGE_TINT);
  doc.roundedRect(M, y, ingW, 96, 3, 3, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.8);
  setText(SAGE_DEEP);
  doc.text("INGREDIENTS", M + 5, y + 8.5);
  setDraw(SAGE_SOFT);
  doc.setLineWidth(0.25);
  doc.line(M + 5, y + 11, M + ingW - 5, y + 11);

  let iy = y + 17.5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.2);
  setText(INK);
  heroRecipe.ingredients.forEach((ing) => {
    const lines = wrap(ing, ingW - 14);
    setFill(SAGE_DARK);
    doc.circle(M + 6.8, iy - 1.1, 0.9, "F");
    lines.forEach((ln) => {
      doc.text(ln, M + 10, iy);
      iy += 4.3;
    });
    iy += 2.6;
  });

  setFill(WHITE);
  setDraw(LINE);
  doc.roundedRect(stpX, y, stpW, 96, 3, 3, "FD");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.8);
  setText(SAGE_DEEP);
  doc.text("STEP-BY-STEP METHOD", stpX + 6, y + 8.5);
  setDraw(LINE);
  doc.line(stpX + 6, y + 11, stpX + stpW - 6, y + 11);

  let sy = y + 18;
  heroRecipe.steps.forEach((step, idx) => {
    setFill(SAGE_DARK);
    doc.circle(stpX + 8.5, sy - 1, 2.7, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.2);
    setText(WHITE);
    doc.text(String(idx + 1), stpX + 8.5, sy, { align: "center" });

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.4);
    setText(SAGE_DEEP);
    doc.text(step.title, stpX + 14, sy);
    sy += 4.2;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.8);
    setText(MUTED);
    wrap(step.detail, stpW - 20).forEach((ln) => {
      doc.text(ln, stpX + 14, sy);
      sy += 3.8;
    });
    sy += 3.5;
  });

  y += 103;

  // Age Texture Guide Strip
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.4);
  setText(SAGE_DEEP);
  doc.text("SERVING BY AGE & TEXTURE MILESTONES", M, y);
  y += 4;
  const stages: [string, string, RGB][] = [
    ["6–8 Months", "Blend completely silky and offer on a pre-loaded soft silicone baby spoon.", SAGE_DARK],
    ["9–11 Months", "Pulse 3–4 times so tender quinoa specks and delicate salmon flakes remain.", TERRACOTTA],
    ["12+ Months", "Serve chunky with fluffy quinoa alongside lightly toasted bread dippers.", SKY_DARK],
  ];
  const sgW = (CW - 8) / 3;
  stages.forEach(([age, desc, col], i) => {
    const gx = M + i * (sgW + 4);
    setFill(WHITE);
    setDraw(LINE);
    doc.roundedRect(gx, y, sgW, 25, 2.5, 2.5, "FD");
    setFill(col);
    doc.roundedRect(gx + 3.5, y + 3.5, 23, 5.5, 2.7, 2.7, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.4);
    setText(WHITE);
    doc.text(age, gx + 15, y + 7.4, { align: "center" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.3);
    setText(INK);
    doc.text(wrap(desc, sgW - 7), gx + 3.5, y + 13.5);
  });
  y += 31;

  // Pediatric safety check note
  setFill(SAGE_TINT);
  setDraw(SAGE_SOFT);
  doc.roundedRect(M, y, CW, 17, 2.5, 2.5, "FD");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  setText(SAGE_DEEP);
  doc.text("Safety Check  ·  Bone Sweep, Quinoa Rinse & Wrist Heat Test", M + 5, y + 6.5);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.6);
  setText(MUTED);
  doc.text(
    "Always sweep fingers over raw salmon for pin bones, rinse quinoa 30 seconds before cooking, and test warmth on your inner wrist.",
    M + 5,
    y + 12,
  );

  /* ------------------------------------------------------------------ */
  /* HELPER FOR 2-COLUMN RECIPE CARD GRID                               */
  /* ------------------------------------------------------------------ */
  const drawCompactCard = (
    x: number,
    top: number,
    w: number,
    h: number,
    r: PrepRecipeEntry,
    accent: RGB,
    tint: RGB,
  ) => {
    setFill(WHITE);
    setDraw(LINE);
    doc.setLineWidth(0.22);
    doc.roundedRect(x, top, w, h, 3, 3, "FD");

    // Colored header band
    setFill(tint);
    doc.roundedRect(x, top, w, 14.5, 3, 3, "F");
    setFill(WHITE);
    doc.rect(x, top + 11.5, w, 3, "F");
    setFill(accent);
    doc.rect(x, top, w, 1.8, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.2);
    setText(accent);
    doc.text(`${r.dayLabel.toUpperCase()}  ·  ${r.mealLabel.toUpperCase()}`, x + 4.5, top + 6.2);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.2);
    setText(MUTED);
    doc.text(`${r.prepTime} + ${r.cookTime}`, x + w - 4.5, top + 6.2, { align: "right" });

    doc.setFont("times", "bold");
    doc.setFontSize(11);
    setText(SAGE_DEEP);
    doc.text(wrap(r.recipeName, w - 9)[0], x + 4.5, top + 11.7);

    let cy = top + 17.5;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.6);
    setText(accent);
    doc.text("INGREDIENTS", x + 4.5, cy);
    cy += 3.6;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.9);
    setText(INK);
    r.ingredients.slice(0, 4).forEach((ing) => {
      doc.text(`• ${wrap(ing, w - 10)[0]}`, x + 4.5, cy);
      cy += 3.5;
    });

    cy += 1.4;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.6);
    setText(accent);
    doc.text("METHOD", x + 4.5, cy);
    cy += 3.6;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.9);
    setText(MUTED);
    const maxY = top + h - 9.5;
    r.steps.forEach((s, idx) => {
      if (cy >= maxY) return;
      const lineStr = `${idx + 1}. ${s.title}: ${s.detail}`;
      const wrapped = wrap(lineStr, w - 9);
      wrapped.forEach((ln) => {
        if (cy < maxY) {
          doc.text(ln, x + 4.5, cy);
          cy += 3.35;
        }
      });
      cy += 0.9;
    });

    // Bottom storage line
    setDraw([236, 234, 228]);
    doc.setLineWidth(0.18);
    doc.line(x + 4.5, top + h - 7.5, x + w - 4.5, top + h - 7.5);
    doc.setFont("helvetica", "italic");
    doc.setFontSize(6.3);
    setText(MUTED);
    doc.text(wrap(`Storage: ${r.storageTip}`, w - 9)[0], x + 4.5, top + h - 3.6);
  };

  /* ------------------------------------------------------------------ */
  /* PAGE 5: COMPLETE DAY 1 & DAY 2 RECIPES (ALL REMAINING MEALS)       */
  /* ------------------------------------------------------------------ */
  const day1And2Rest = dailyPreparations.filter(
    (r) => !r.featured && (r.id.startsWith("mon-") || r.id.startsWith("tue-")),
  );
  doc.addPage();
  drawChrome("DAYS 1 & 2 · COMPLETE RECIPES");
  y = TOP + 1;
  doc.setFont("times", "bold");
  doc.setFontSize(20);
  setText(SAGE_DEEP);
  doc.text("Complete Day 1 & Day 2 Recipes", M, y + 2);
  y += 7;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  setText(MUTED);
  doc.text("Every breakfast, lunch, dinner & snack for Monday and Tuesday—written step by step.", M, y);
  y += 6;

  const cardW = (CW - 6) / 2;
  const cardH = 57;
  day1And2Rest.slice(0, 7).forEach((recipe, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const isTue = recipe.id.startsWith("tue-");
    drawCompactCard(
      M + col * (cardW + 6),
      y + row * (cardH + 4.5),
      cardW,
      cardH,
      recipe,
      isTue ? TERRACOTTA : SAGE_DARK,
      isTue ? TERRACOTTA_TINT : SAGE_TINT,
    );
  });

  // Gentle 8th slot card for Day 1 & 2 symmetry
  setFill(GOLD_BG);
  setDraw(GOLD_BORDER);
  doc.setLineWidth(0.3);
  const bx8 = M + cardW + 6;
  const by8 = y + 3 * (cardH + 4.5);
  doc.roundedRect(bx8, by8, cardW, cardH, 3, 3, "FD");
  doc.setFont("times", "bold");
  doc.setFontSize(13);
  setText(GOLD_TEXT);
  doc.text("Cook Smarter,", bx8 + 7, by8 + 18);
  doc.text("Not Harder", bx8 + 7, by8 + 25);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.6);
  setText([104, 72, 32]);
  doc.text(
    wrap(
      "Notice how Monday's salmon soup doubles as Tuesday dinner and Wednesday freezer cube. Inside BabyBites, every week follows this calm batch-prep rhythm.",
      cardW - 14,
    ),
    bx8 + 7,
    by8 + 33,
  );
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.4);
  setText(SAGE_DEEP);
  doc.text("Explore BabyBites ->", bx8 + 7, by8 + 49);
  doc.link(bx8, by8, cardW, cardH, { url: BABYBITES_JOIN_URL });

  /* ------------------------------------------------------------------ */
  /* PAGE 6: DAYS 3–7 HIGHLIGHTS & RESERVED SLOTS                       */
  /* ------------------------------------------------------------------ */
  const restWeek = dailyPreparations.filter(
    (r) => !r.featured && !r.id.startsWith("mon-") && !r.id.startsWith("tue-"),
  );
  doc.addPage();
  drawChrome("DAYS 3–7 · HIGHLIGHTS");
  y = TOP + 1;
  doc.setFont("times", "bold");
  doc.setFontSize(20);
  setText(SAGE_DEEP);
  doc.text("Midweek & Weekend Highlights", M, y + 2);
  y += 7;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  setText(MUTED);
  doc.text("Five nourishing recipes from Wednesday through Sunday—ready whenever you are.", M, y);
  y += 6;

  restWeek.forEach((recipe, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    drawCompactCard(
      M + col * (cardW + 6),
      y + row * (cardH + 5),
      cardW,
      cardH,
      recipe,
      SKY_DARK,
      SKY_TINT,
    );
  });

  // 6th slot card listing reserved dinner/snack teasers gently
  const rx = M + cardW + 6;
  const ry = y + 2 * (cardH + 5);
  setFill(SAGE_TINT);
  setDraw(SAGE_SOFT);
  doc.setLineWidth(0.3);
  doc.roundedRect(rx, ry, cardW, cardH, 3, 3, "FD");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.2);
  setText(SAGE_DARK);
  doc.text("RESERVED IN BABYBITES", rx + 5.5, ry + 8);
  doc.setFont("times", "bold");
  doc.setFontSize(12);
  setText(SAGE_DEEP);
  doc.text("8 More Ideas Waiting", rx + 5.5, ry + 15.5);
  let ty = ry + 22.5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.1);
  reservedSlotsNote.forEach((n) => {
    setText(SAGE_DEEP);
    doc.setFont("helvetica", "bold");
    doc.text(`${n.dayLabel} (${n.slot}):`, rx + 5.5, ty);
    doc.setFont("helvetica", "normal");
    setText(MUTED);
    doc.text(n.hint, rx + 5.5, ty + 3.2);
    ty += 6.7;
  });
  doc.link(rx, ry, cardW, cardH, { url: BABYBITES_JOIN_URL });

  // Clean bottom calm band
  y = ry + cardH + 10;
  setFill(WHITE);
  setDraw(LINE);
  doc.roundedRect(M, y, CW, 28, 3.5, 3.5, "FD");
  doc.setFont("times", "bold");
  doc.setFontSize(13);
  setText(SAGE_DEEP);
  doc.text("Ready for Weeks 2 through 12?", M + 8, y + 10.5);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.2);
  setText(MUTED);
  doc.text(
    "Unlock every stage (6–9m, 9–12m & 12m+), auto-sorted shopping lists, and 250+ recipes inside BabyBites.",
    M + 8,
    y + 17.5,
  );
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  setText(SAGE_DARK);
  doc.text("join.babybites.space ->", PW - M - 8, y + 14.5, { align: "right" });
  doc.link(M, y, CW, 28, { url: BABYBITES_JOIN_URL });

  /* ------------------------------------------------------------------ */
  /* PAGE 7: ELEGANT CLOSING PAGE & APP INVITATION                      */
  /* ------------------------------------------------------------------ */
  doc.addPage();
  setFill(SAGE_DEEP);
  doc.rect(0, 0, PW, PH, "F");

  // Soft decorative circles on deep sage background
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
  doc.text(
    "You already have Week 1 in your hands. Whenever you're ready for effortless",
    PW / 2,
    75,
    { align: "center" },
  );
  doc.text("weekly planning all year long, we'd love to welcome you inside BabyBites.", PW / 2, 81, {
    align: "center",
  });

  if (showcasePhoto) {
    setFill(WHITE);
    doc.roundedRect((PW - 118) / 2, 92, 118, 134, 5, 5, "F");
    drawFittedImage(doc, showcasePhoto, (PW - 112) / 2, 95, 112, 128, "contain");
  }

  // CTA Button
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
  doc.save("BabyBites-Week1-Salmon-Spinach-Quinoa-Meal-Planner.pdf");
}
