import { jsPDF } from "jspdf";
import {
  BABYBITES_JOIN_URL,
  dailyPreparations,
  lockedDaysTeaser,
  lockedGroceryAisles,
  shoppingByRecipe,
  weeklyPlanRows,
} from "@/data/salmonWeeklyPlan";

const PW = 210;
const PH = 297;
const M = 18;
const CW = PW - M * 2;
const TOP = 26;
const BOTTOM = PH - 22;

type RGB = [number, number, number];

// Exact palette matching the uploaded Week 1 Meal Planner screenshot
const CREAM: RGB = [251, 248, 243];
const WHITE: RGB = [255, 255, 255];
const INK: RGB = [45, 49, 46];
const MUTED: RGB = [115, 121, 118];
const LINE: RGB = [224, 222, 214];
const SAGE_DARK: RGB = [93, 122, 99]; // #5D7A63 - table header & day labels
const SAGE_TINT: RGB = [234, 240, 232]; // alternating soft sage row tint
const SAGE_SOFT: RGB = [209, 222, 208];
const AMBER_BG: RGB = [255, 247, 232];
const AMBER_BORDER: RGB = [236, 178, 92];
const AMBER_TEXT: RGB = [138, 70, 4];

export function buildSalmonWeeklyPlannerPdf(): jsPDF {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  let y = TOP;

  const setFill = (c: RGB) => doc.setFillColor(c[0], c[1], c[2]);
  const setDraw = (c: RGB) => doc.setDrawColor(c[0], c[1], c[2]);
  const setText = (c: RGB) => doc.setTextColor(c[0], c[1], c[2]);
  const wrap = (text: string, w: number) => doc.splitTextToSize(text, w) as string[];

  const drawPageChrome = (rightLabel = "6–9 MONTHS · WEEK 1") => {
    setFill(CREAM);
    doc.rect(0, 0, PW, PH, "F");

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    setText(MUTED);
    doc.text("BABY MEAL PLANNER", M, 14);
    doc.text(rightLabel.toUpperCase(), PW - M, 14, { align: "right" });

    setDraw(LINE);
    doc.setLineWidth(0.25);
    doc.line(M, 17, PW - M, 17);

    // Subtle footer with clickable CTA link
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    setText(MUTED);
    doc.text("Preview Edition  ·  Unlock all 12 weeks & 250+ recipes at", M, PH - 10);
    doc.setFont("helvetica", "bold");
    setText(SAGE_DARK);
    const linkX = M + 74;
    const linkText = "join.babybites.space";
    doc.text(linkText, linkX, PH - 10);
    doc.link(linkX, PH - 13.5, 36, 5, { url: BABYBITES_JOIN_URL });

    const pageNum = doc.getNumberOfPages();
    doc.setFont("helvetica", "normal");
    setText(MUTED);
    doc.text(`Page ${pageNum}`, PW - M, PH - 10, { align: "right" });
  };

  const newPage = (rightLabel = "6–9 MONTHS · WEEK 1") => {
    doc.addPage();
    drawPageChrome(rightLabel);
    y = TOP;
  };

  const ensureSpace = (h: number, rightLabel = "6–9 MONTHS · WEEK 1") => {
    if (y + h > BOTTOM) newPage(rightLabel);
  };

  const drawCtaBanner = (title: string, subtitle: string, buttonText: string) => {
    ensureSpace(34);
    setFill(AMBER_BG);
    setDraw(AMBER_BORDER);
    doc.setLineWidth(0.35);
    doc.roundedRect(M, y, CW, 30, 3, 3, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    setText(AMBER_TEXT);
    doc.text(title, PW / 2, y + 8.5, { align: "center" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.2);
    setText([110, 71, 32]);
    const lines = wrap(subtitle, CW - 18);
    doc.text(lines.slice(0, 2), PW / 2, y + 13.8, { align: "center" });

    const bw = 96;
    const bh = 8.2;
    const bx = (PW - bw) / 2;
    const by = y + 19.5;
    setFill(SAGE_DARK);
    doc.roundedRect(bx, by, bw, bh, 4, 4, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    setText(WHITE);
    doc.text(buttonText.toUpperCase(), PW / 2, by + 5.4, { align: "center" });
    doc.link(bx, by, bw, bh, { url: BABYBITES_JOIN_URL });

    y += 37;
  };

  /* ------------------------------------------------------------------ */
  /* PAGE 1: Week 1 Meal Planner Table (Matching Uploaded Screenshot)   */
  /* ------------------------------------------------------------------ */
  drawPageChrome("6–9 MONTHS · WEEK 1");
  y = TOP + 3;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  setText(INK);
  doc.text("Week 1 Meal Planner", M, y);
  y += 8;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  setText(MUTED);
  const introLines = wrap(
    "This sample week introduces Salmon, Spinach & Quinoa Soup alongside gentle first mashes to help your baby explore nourishing tastes with confidence. Locked slots are available inside the full BabyBites App.",
    CW - 10,
  );
  doc.text(introLines, M, y);
  y += introLines.length * 4.7 + 7;

  // Table matching screenshot proportions
  const cols = [26, (CW - 26) / 4, (CW - 26) / 4, (CW - 26) / 4, (CW - 26) / 4];
  const heads = ["DAY", "BREAKFAST", "LUNCH", "DINNER", "SNACK"];

  // Rounded dark sage header row
  setFill(SAGE_DARK);
  doc.roundedRect(M, y, CW, 11, 2.2, 2.2, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.2);
  setText(WHITE);
  let hx = M;
  heads.forEach((h, i) => {
    doc.text(h, hx + 3.5, y + 7);
    hx += cols[i];
  });
  y += 11;

  // Rows
  weeklyPlanRows.forEach((row, idx) => {
    const rowH = 20;
    setFill(idx % 2 === 0 ? WHITE : SAGE_TINT);
    doc.rect(M, y, CW, rowH, "F");

    setDraw(LINE);
    doc.setLineWidth(0.2);
    doc.line(M, y + rowH, M + CW, y + rowH);

    // Day column
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.8);
    setText(SAGE_DARK);
    doc.text(row.day, M + 3.5, y + 10.5);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.8);
    setText(MUTED);
    doc.text(row.shortDay.toUpperCase(), M + 3.5, y + 14.5);

    const meals = [row.breakfast, row.lunch, row.dinner, row.snack];
    let cx = M + cols[0];
    meals.forEach((m, mi) => {
      setDraw([228, 226, 219]);
      doc.line(cx, y, cx, y + rowH);

      if (m.locked) {
        doc.setFont("helvetica", "italic");
        doc.setFontSize(7.1);
        setText([152, 130, 96]);
        doc.text("Locked Preview", cx + 3.2, y + 9.2);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(6.8);
        setText(SAGE_DARK);
        doc.text("Unlock in BabyBites ->", cx + 3.2, y + 13.4);
        doc.link(cx, y, cols[mi + 1], rowH, { url: BABYBITES_JOIN_URL });
      } else {
        if (m.highlight) {
          setFill([255, 244, 220]);
          doc.roundedRect(cx + 1.4, y + 1.8, cols[mi + 1] - 2.8, rowH - 3.6, 1.5, 1.5, "F");
        }
        doc.setFont("helvetica", m.highlight ? "bold" : "normal");
        doc.setFontSize(7.6);
        setText(m.highlight ? AMBER_TEXT : INK);
        const lines = wrap(m.title, cols[mi + 1] - 6);
        const startY = lines.length > 2 ? y + 6.5 : y + 9.2;
        lines.slice(0, 3).forEach((ln, li) => {
          doc.text(ln, cx + 3.2, startY + li * 3.6);
        });
        if (m.sublabel) {
          doc.setFont("helvetica", "bold");
          doc.setFontSize(6.2);
          setText(SAGE_DARK);
          doc.text(m.sublabel.toUpperCase(), cx + 3.2, y + rowH - 3);
        }
      }
      cx += cols[mi + 1];
    });
    y += rowH;
  });

  // Outer soft bottom frame line
  setDraw(SAGE_SOFT);
  doc.setLineWidth(0.35);
  doc.line(M, y, M + CW, y);
  y += 10;

  // Persuasive conversion callout right below the Week 1 table
  drawCtaBanner(
    "Want Every Single Day, Snack & Exact Portion Unlocked?",
    "Stop wondering what to feed your baby every morning. Get all 12 weekly planners, allergen schedules, and 250+ pediatrician-guided recipes inside BabyBites.",
    "Unlock Full Meal Plan at BabyBites",
  );

  // Small value summary row
  const perks = [
    ["12 Complete Weeks", "6-9m, 9-12m & 12m+ stages"],
    ["Zero-Waste Grocery Lists", "Sorted cleanly by aisle"],
    ["250+ Real Recipes", "Iron, omega-3 & BLW ready"],
  ];
  const pw = (CW - 8) / 3;
  perks.forEach(([title, sub], i) => {
    const px = M + i * (pw + 4);
    setFill(WHITE);
    setDraw(LINE);
    doc.roundedRect(px, y, pw, 16, 2, 2, "FD");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.2);
    setText(SAGE_DARK);
    doc.text(title, px + pw / 2, y + 6.8, { align: "center" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.1);
    setText(MUTED);
    doc.text(sub, px + pw / 2, y + 11.8, { align: "center" });
  });

  /* ------------------------------------------------------------------ */
  /* PAGE 2: Partial Shopping List by Recipe                            */
  /* ------------------------------------------------------------------ */
  newPage("WEEK 1 · SHOPPING LIST PREVIEW");
  y = TOP + 2;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  setText(INK);
  doc.text("Shopping List by Recipe (Preview)", M, y);
  y += 7;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  setText(MUTED);
  const shopIntro = wrap(
    "Check off the starter ingredients for each unlocked meal below. Exact ratios, iron boosters, and groceries for Days 3 to 7 are locked inside BabyBites to keep your weekly shop fast and waste-free.",
    CW,
  );
  doc.text(shopIntro, M, y);
  y += shopIntro.length * 4.4 + 6;

  shoppingByRecipe.forEach((group) => {
    const boxH = 15 + group.visibleItems.length * 4.8 + Math.min(group.lockedItems.length, 2) * 4.6 + 6;
    ensureSpace(boxH + 4, "WEEK 1 · SHOPPING LIST PREVIEW");

    setFill(WHITE);
    setDraw(LINE);
    doc.setLineWidth(0.25);
    doc.roundedRect(M, y, CW, boxH, 2.5, 2.5, "FD");

    // Card header bar
    setFill(SAGE_TINT);
    doc.roundedRect(M, y, CW, 10, 2.5, 2.5, "F");
    setFill(WHITE);
    doc.rect(M, y + 8, CW, 2.2, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    setText(SAGE_DARK);
    doc.text(group.recipeName, M + 4, y + 6.5);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.2);
    setText(MUTED);
    doc.text(group.dayMeal.toUpperCase(), PW - M - 4, y + 6.5, { align: "right" });

    let iy = y + 14.8;
    group.visibleItems.forEach((item) => {
      setDraw([190, 188, 180]);
      doc.setLineWidth(0.25);
      doc.roundedRect(M + 4, iy - 2.6, 2.6, 2.6, 0.5, 0.5, "S");
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      setText(INK);
      doc.text(wrap(item, CW - 16)[0], M + 9, iy);
      iy += 4.8;
    });

    // Show locked remainder cleanly
    doc.setFont("helvetica", "italic");
    doc.setFontSize(7.5);
    setText([152, 118, 68]);
    const extraCount = group.lockedItems.length;
    doc.text(`+ ${extraCount} locked ingredient(s) & exact quantities: unlock in BabyBites`, M + 9, iy + 0.6);
    doc.link(M + 4, iy - 3, CW - 8, 5, { url: BABYBITES_JOIN_URL });

    y += boxH + 4.5;
  });

  // Locked aisles card
  ensureSpace(34, "WEEK 1 · SHOPPING LIST PREVIEW");
  setFill(SAGE_TINT);
  setDraw(SAGE_SOFT);
  doc.roundedRect(M, y, CW, 26, 2.5, 2.5, "FD");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  setText(SAGE_DARK);
  doc.text("Locked Grocery Aisles for Days 3–7 (24+ Items)", M + 5, y + 7);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.8);
  setText(INK);
  lockedGroceryAisles.forEach((a, i) => {
    const colX = i % 2 === 0 ? M + 5 : M + CW / 2 + 2;
    const rowY = y + 13.5 + Math.floor(i / 2) * 5.6;
    doc.text(`• ${a.aisle} (${a.count})`, colX, rowY);
  });
  y += 32;

  drawCtaBanner(
    "Unlock the Complete Auto-Sorted Grocery List",
    "One calm trip to the store. Zero forgotten ingredients. Zero wilted baby veggies at the bottom of your fridge.",
    "Get My Full Shopping List",
  );

  /* ------------------------------------------------------------------ */
  /* PAGE 3+: Step-by-Step Prep Guide (Day 1, Day 2 & Teasers)          */
  /* ------------------------------------------------------------------ */
  newPage("WEEK 1 · PREPARATION GUIDE");
  y = TOP + 2;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  setText(INK);
  doc.text("Day-by-Day Preparation Guide", M, y);
  y += 7;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  setText(MUTED);
  doc.text(
    wrap(
      "Sample step-by-step instructions for Days 1 and 2, with teaser previews of the full method unlocked inside BabyBites.",
      CW,
    ),
    M,
    y,
  );
  y += 11;

  dailyPreparations.forEach((prep) => {
    const ingLines = prep.visibleIngredients.slice(0, 4);
    const estH =
      26 +
      ingLines.length * 4.2 +
      prep.visibleSteps.reduce((acc, s) => acc + wrap(s.detail, CW - 14).length * 3.9 + 6, 0) +
      (prep.lockedStepCount ? 14 : 4);
    ensureSpace(Math.min(estH, 92), "WEEK 1 · PREPARATION GUIDE");

    const top = y;
    setFill(WHITE);
    setDraw(prep.access === "featured" ? AMBER_BORDER : LINE);
    doc.setLineWidth(prep.access === "featured" ? 0.5 : 0.25);

    // Header
    setFill(prep.access === "featured" ? AMBER_BG : SAGE_TINT);
    doc.roundedRect(M, top, CW, 11.5, 2.2, 2.2, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.2);
    setText(prep.access === "featured" ? AMBER_TEXT : SAGE_DARK);
    doc.text(`${prep.dayLabel.toUpperCase()}  ·  ${prep.mealLabel.toUpperCase()}`, M + 4, top + 4.8);
    doc.setFontSize(10);
    setText(INK);
    doc.text(prep.recipeName, M + 4, top + 9.4);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    setText(MUTED);
    doc.text(`${prep.age} · Prep ${prep.prepTime} · Cook ${prep.cookTime}`, PW - M - 4, top + 6.8, {
      align: "right",
    });

    y = top + 16;

    // Visible Ingredients
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.6);
    setText(SAGE_DARK);
    doc.text("INGREDIENTS", M + 4, y);
    y += 4;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.7);
    setText(INK);
    ingLines.forEach((ing) => {
      doc.text(`• ${wrap(ing, CW - 12)[0]}`, M + 5, y);
      y += 4;
    });
    if (prep.lockedIngredientCount) {
      doc.setFont("helvetica", "italic");
      setText([152, 118, 68]);
      doc.text(`+ ${prep.lockedIngredientCount} locked ingredient(s) inside BabyBites`, M + 5, y);
      y += 4.2;
    }

    // Steps
    if (prep.visibleSteps.length > 0) {
      y += 1.5;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.6);
      setText(SAGE_DARK);
      doc.text("PREPARATION", M + 4, y);
      y += 4.2;
      prep.visibleSteps.forEach((s, idx) => {
        ensureSpace(16, "WEEK 1 · PREPARATION GUIDE");
        doc.setFont("helvetica", "bold");
        doc.setFontSize(7.8);
        setText(INK);
        doc.text(`${idx + 1}. ${s.title}`, M + 5, y);
        y += 3.8;
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.6);
        setText([75, 80, 77]);
        const dLines = wrap(s.detail, CW - 12);
        dLines.forEach((ln) => {
          ensureSpace(6, "WEEK 1 · PREPARATION GUIDE");
          doc.text(ln, M + 8, y);
          y += 3.7;
        });
        y += 1.6;
      });
    }

    // Locked step CTA row
    if (prep.lockedStepCount || prep.lockedReason) {
      ensureSpace(12, "WEEK 1 · PREPARATION GUIDE");
      setFill(AMBER_BG);
      doc.roundedRect(M + 3, y, CW - 6, 9, 1.8, 1.8, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.3);
      setText(AMBER_TEXT);
      doc.text(
        `Locked: +${prep.lockedStepCount ?? 0} remaining step(s) & texture tips. ${prep.ctaLabel} ->`,
        M + 6,
        y + 5.7,
      );
      doc.link(M + 3, y, CW - 6, 9, { url: BABYBITES_JOIN_URL });
      y += 11.5;
    } else {
      y += 2;
    }

    setDraw(LINE);
    doc.setLineWidth(0.25);
    doc.line(M, y, M + CW, y);
    y += 6;
  });

  // Locked Days 3-7 Teaser
  ensureSpace(46, "WEEK 1 · PREPARATION GUIDE");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  setText(INK);
  doc.text("Locked: Days 3 to 7 Complete Recipes", M, y);
  y += 6;

  lockedDaysTeaser.forEach((day) => {
    ensureSpace(18, "WEEK 1 · PREPARATION GUIDE");
    setFill(SAGE_TINT);
    doc.roundedRect(M, y, CW, 14, 2, 2, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.2);
    setText(SAGE_DARK);
    doc.text(`${day.dayLabel} — ${day.subtitle}`, M + 4, y + 5.5);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.2);
    setText(MUTED);
    const mealList = day.meals.map((m) => `${m.slot}: ${m.name}`).join("  ·  ");
    doc.text(wrap(mealList, CW - 10)[0], M + 4, y + 10.6);
    y += 17;
  });

  y += 4;
  drawCtaBanner(
    "Ready to End Mealtime Stress for Good?",
    "Join thousands of happy mamas inside BabyBites for 250+ recipes, 12 full weekly planners, smart grocery lists, and our supportive moms community.",
    "Discover the BabyBites App",
  );

  return doc;
}

export function downloadSalmonWeeklyPlannerPdf() {
  const doc = buildSalmonWeeklyPlannerPdf();
  doc.save("BabyBites-Week1-Salmon-Spinach-Quinoa-Meal-Planner.pdf");
}
