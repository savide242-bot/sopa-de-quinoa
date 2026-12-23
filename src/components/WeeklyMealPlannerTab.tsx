import { useState } from "react";
import babybitesAppShowcaseImg from "@/assets/babybites-app-showcase.jpg";
import {
  BABYBITES_JOIN_URL,
  weekDayPlans,
  weeklyPlanRows,
  type DayPlanSection,
  type MealCell,
} from "@/data/salmonWeeklyPlan";
import { downloadSalmonWeeklyPlannerPdf } from "@/lib/salmonWeeklyPlannerPdf";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Download,
  Loader2,
  ShoppingBasket,
  Sparkles,
  Utensils,
} from "lucide-react";

interface WeeklyMealPlannerTabProps {
  onOpenRecipe: () => void;
}

const ACCENT_STYLES: Record<
  DayPlanSection["accent"],
  {
    headerBg: string;
    badgeBg: string;
    numCircle: string;
    dividerBorder: string;
    softBg: string;
    textAccent: string;
  }
> = {
  sage: {
    headerBg: "bg-[#5D7A63]",
    badgeBg: "bg-[#EAF0E8] text-[#244032]",
    numCircle: "bg-[#5D7A63] text-white",
    dividerBorder: "border-[#D4E0D0]",
    softBg: "bg-[#F3F7F2]",
    textAccent: "text-[#3F5944]",
  },
  terracotta: {
    headerBg: "bg-[#A86F54]",
    badgeBg: "bg-[#FBF0E8] text-[#7D4B34]",
    numCircle: "bg-[#A86F54] text-white",
    dividerBorder: "border-[#EAD6C8]",
    softBg: "bg-[#FDF6F1]",
    textAccent: "text-[#8C5840]",
  },
  sky: {
    headerBg: "bg-[#58758E]",
    badgeBg: "bg-[#ECF3F8] text-[#324D64]",
    numCircle: "bg-[#58758E] text-white",
    dividerBorder: "border-[#CDDCE8]",
    softBg: "bg-[#F3F7FA]",
    textAccent: "text-[#415E77]",
  },
};

const DesktopMealSlot = ({ cell }: { cell: MealCell }) => {
  if (cell.reserved) {
    return (
      <a
        href={BABYBITES_JOIN_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-col justify-center h-full min-h-[48px] px-1.5 py-1 rounded-lg bg-[#FAF7F1] border border-dashed border-[#DDD5C7] hover:border-[#5D7A63]/60 transition-colors"
      >
        <span className="text-[10.5px] font-medium italic text-[#8A7F70] group-hover:text-[#3F5944]">
          Reserved in
        </span>
        <span className="text-[10px] font-bold text-[#5D7A63] group-hover:underline">
          BabyBites App →
        </span>
      </a>
    );
  }

  return (
    <div
      className={`flex flex-col justify-center h-full min-h-[48px] rounded-lg px-1.5 py-1 ${
        cell.highlight ? "bg-[#FFF5DF] border border-[#E5C17A]/90 shadow-2xs" : ""
      }`}
    >
      <span
        className={`text-[11px] sm:text-xs leading-snug ${
          cell.highlight ? "font-extrabold text-[#7B450C]" : "font-medium text-[#2D312E]"
        }`}
      >
        {cell.title}
      </span>
      {cell.sublabel && (
        <span className="mt-0.5 inline-flex w-fit items-center rounded bg-[#5D7A63]/14 px-1.5 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider text-[#3F5944]">
          {cell.sublabel}
        </span>
      )}
    </div>
  );
};

const MobileMealItem = ({ label, cell }: { label: string; cell: MealCell }) => {
  if (cell.reserved) {
    return (
      <a
        href={BABYBITES_JOIN_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col justify-between rounded-xl bg-[#FAF7F1] border border-dashed border-[#D8CFC0] px-2.5 py-2 min-w-0"
      >
        <span className="text-[9px] font-extrabold uppercase tracking-[0.08em] text-[#7D857E]">
          {label}
        </span>
        <span className="text-[11px] font-medium italic text-[#8A7F70] mt-1 leading-tight">
          Reserved in
        </span>
        <span className="text-[10.5px] font-bold text-[#5D7A63] mt-0.5 leading-tight">
          BabyBites App →
        </span>
      </a>
    );
  }

  return (
    <div
      className={`flex flex-col justify-start rounded-xl px-2.5 py-2 min-w-0 border ${
        cell.highlight ? "bg-[#FFF5DF] border-[#E5C17A]" : "bg-white/95 border-[#E6EAE3]"
      }`}
    >
      <div className="flex items-center justify-between gap-1 flex-wrap">
        <span className="text-[9px] font-extrabold uppercase tracking-[0.08em] text-[#5D7A63]">
          {label}
        </span>
        {cell.sublabel && (
          <span className="inline-flex items-center rounded bg-[#5D7A63]/14 px-1.5 py-0.5 text-[7.5px] font-extrabold uppercase tracking-wider text-[#244032]">
            {cell.sublabel}
          </span>
        )}
      </div>
      <span
        className={`text-[11.5px] mt-1 leading-snug break-words ${
          cell.highlight ? "font-extrabold text-[#7B450C]" : "font-semibold text-[#2D312E]"
        }`}
      >
        {cell.title}
      </span>
    </div>
  );
};

const WeeklyMealPlannerTab = ({ onOpenRecipe }: WeeklyMealPlannerTabProps) => {
  const [checkedGrocery, setCheckedGrocery] = useState<Record<string, boolean>>({});
  const [pdfState, setPdfState] = useState<"idle" | "generating" | "done">("idle");

  const toggleGrocery = (key: string) => {
    setCheckedGrocery((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleDownloadPdf = async () => {
    if (pdfState === "generating") return;
    setPdfState("generating");
    try {
      await downloadSalmonWeeklyPlannerPdf();
      setPdfState("done");
      window.setTimeout(() => setPdfState("idle"), 3500);
    } catch {
      setPdfState("idle");
    }
  };

  const renderDownloadButton = (variant: "primary" | "subtle" = "primary") => (
    <button
      type="button"
      onClick={handleDownloadPdf}
      disabled={pdfState === "generating"}
      className={`inline-flex items-center justify-center gap-2 font-extrabold rounded-full transition-all active:scale-[0.98] disabled:opacity-75 max-w-full w-full sm:w-auto text-center ${
        variant === "primary"
          ? "text-xs text-white bg-[#5D7A63] hover:bg-[#49634E] px-5 py-2.5 shadow-sm hover:shadow"
          : "text-[11px] text-[#244032] bg-white hover:bg-[#EAF0E8] border border-[#C9D8C5] px-4 py-2 shadow-2xs"
      }`}
    >
      {pdfState === "generating" ? (
        <>
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
          <span>Creating PDF...</span>
        </>
      ) : pdfState === "done" ? (
        <>
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>PDF Saved!</span>
        </>
      ) : (
        <>
          <Download className="w-3.5 h-3.5" />
          <span>Download Week 1 PDF (10 Pages)</span>
        </>
      )}
    </button>
  );

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-6 pt-5 pb-10 space-y-10">
      {/* Top Action Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={onOpenRecipe}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3F5944] hover:text-[#244032] bg-white border border-[#DCE5D9] px-3.5 py-2 rounded-full shadow-2xs transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Salmon Soup</span>
        </button>

        {renderDownloadButton("primary")}
      </div>

      {/* ================================================================= */}
      {/* OVERVIEW: WEEK 1 MEAL PLANNER (Desktop Table + Mobile PDF Cards)  */}
      {/* ================================================================= */}
      <section className="relative overflow-hidden rounded-3xl bg-[#FBF8F3] border border-[#E6E2D8] shadow-md px-4 sm:px-9 py-7 sm:py-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#DCE6DA]/50 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#F5E9D6]/60 blur-3xl"
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase text-[#7A807C] pb-2.5 border-b border-[#DEDAD0]">
            <span>Baby Meal Planner</span>
            <span>6+ Months &middot; Week 1</span>
          </div>

          <div className="mt-5 mb-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-4xl font-serif font-bold text-[#24392C] tracking-tight leading-tight">
                Week 1 Meal Planner
              </h1>
              <p className="text-xs sm:text-sm text-[#636B65] mt-2 max-w-xl leading-relaxed">
                Real <strong>6+ months food</strong>: fluffy pancakes, nourishing soups, and soft
                BLW finger foods. Scroll down for each day&apos;s clean section:{" "}
                <strong>Meals &rarr; 2 Easy Recipes &rarr; Day Shopping List</strong>.
              </p>
            </div>

            <span className="inline-flex items-center self-start md:self-auto gap-1.5 bg-white/90 border border-[#DCE4DA] px-3 py-1.5 rounded-full text-[10.5px] font-bold text-[#3F5944] shadow-2xs flex-shrink-0">
              <CalendarDays className="w-3.5 h-3.5" />
              <span>2 Recipes + List Per Day</span>
            </span>
          </div>

          {/* Mobile PDF Cards (< md) — ZERO horizontal scrolling */}
          <div className="md:hidden space-y-2.5">
            {weeklyPlanRows.map((row, idx) => (
              <div
                key={row.day}
                className={`rounded-2xl overflow-hidden border border-[#DDE4DA] shadow-xs ${
                  idx % 2 === 0 ? "bg-white" : "bg-[#EEF3EC]"
                }`}
              >
                <div className="bg-[#5D7A63] text-white px-3.5 py-2 flex items-center justify-between gap-2">
                  <div className="flex items-baseline gap-2 min-w-0">
                    <span className="text-sm font-black tracking-tight">{row.day}</span>
                    <span className="text-[9.5px] font-semibold uppercase tracking-wider text-emerald-100/90">
                      {row.shortDay}
                    </span>
                  </div>
                  {row.fullDay ? (
                    <span className="rounded-full bg-[#FFF5DF] text-[#244032] px-2 py-0.5 text-[8.5px] font-black uppercase tracking-wider flex-shrink-0">
                      Full Day
                    </span>
                  ) : (
                    <span className="text-[9px] font-semibold text-emerald-100/90 flex-shrink-0">
                      2 recipes below
                    </span>
                  )}
                </div>

                <div className="p-2.5 grid grid-cols-2 gap-2">
                  <MobileMealItem label="Breakfast" cell={row.breakfast} />
                  <MobileMealItem label="Lunch" cell={row.lunch} />
                  <MobileMealItem label="Dinner" cell={row.dinner} />
                  <MobileMealItem label="Snack" cell={row.snack} />
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table (>= md) */}
          <div className="hidden md:block rounded-xl overflow-hidden border border-[#E1E5DC] shadow-sm bg-white">
            <div className="grid grid-cols-[112px_repeat(4,1fr)] bg-[#5D7A63] text-white text-[10.5px] font-extrabold uppercase tracking-[0.08em]">
              <div className="px-3.5 py-3">Day</div>
              <div className="px-3 py-3 border-l border-white/15">Breakfast</div>
              <div className="px-3 py-3 border-l border-white/15">Lunch</div>
              <div className="px-3 py-3 border-l border-white/15">Dinner</div>
              <div className="px-3 py-3 border-l border-white/15">Snack</div>
            </div>

            <div className="divide-y divide-[#E4E2D9]">
              {weeklyPlanRows.map((row, idx) => (
                <div
                  key={row.day}
                  className={`grid grid-cols-[112px_repeat(4,1fr)] items-stretch ${
                    idx % 2 === 0 ? "bg-white" : "bg-[#EAF0E8]"
                  }`}
                >
                  <div className="px-3.5 py-2.5 flex flex-col justify-center">
                    <span className="text-xs font-extrabold text-[#4E6B54] leading-tight">
                      {row.day}
                    </span>
                    <span className="text-[9.5px] font-semibold uppercase tracking-wider text-[#8C928E] mt-0.5">
                      {row.shortDay}
                    </span>
                    {row.fullDay && (
                      <span className="mt-1 inline-flex w-fit items-center rounded-full bg-[#DCE9DA] px-1.5 py-0.5 text-[8px] font-black uppercase tracking-wider text-[#244032]">
                        Full Day
                      </span>
                    )}
                  </div>
                  <div className="px-2 py-2 border-l border-[#E6E4DC]">
                    <DesktopMealSlot cell={row.breakfast} />
                  </div>
                  <div className="px-2 py-2 border-l border-[#E6E4DC]">
                    <DesktopMealSlot cell={row.lunch} />
                  </div>
                  <div className="px-2 py-2 border-l border-[#E6E4DC]">
                    <DesktopMealSlot cell={row.dinner} />
                  </div>
                  <div className="px-2 py-2 border-l border-[#E6E4DC]">
                    <DesktopMealSlot cell={row.snack} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Jump Pills to Day 1–7 */}
          <div className="mt-5 pt-4 border-t border-[#E6E1D5]">
            <p className="text-[10px] font-black uppercase tracking-[0.12em] text-[#6E7771] mb-2">
              Jump directly to any day:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {weekDayPlans.map((d) => (
                <a
                  key={d.dayNumber}
                  href={`#day-${d.dayNumber}`}
                  className="text-[11px] font-bold bg-white hover:bg-[#5D7A63] hover:text-white text-[#244032] border border-[#D4E0D0] px-3 py-1.5 rounded-full transition-colors shadow-2xs"
                >
                  Day {d.dayNumber} &middot; {d.dayName.slice(0, 3)}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* DAY-BY-DAY SECTIONS: MEALS -> 2 EASY RECIPES -> SHOPPING LIST     */}
      {/* ================================================================= */}
      <div className="space-y-12">
        {weekDayPlans.map((day) => {
          const style = ACCENT_STYLES[day.accent];

          return (
            <section
              key={day.dayNumber}
              id={`day-${day.dayNumber}`}
              className="scroll-mt-20 space-y-5"
            >
              {/* Clear Editorial Day Separator */}
              <div className="flex items-center gap-3">
                <div className={`h-px flex-1 ${style.dividerBorder} border-t-2 border-dashed`} />
                <span
                  className={`${style.headerBg} text-white px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-[0.14em] shadow-xs whitespace-nowrap`}
                >
                  Day {day.dayNumber} &middot; {day.dayName}
                </span>
                <div className={`h-px flex-1 ${style.dividerBorder} border-t-2 border-dashed`} />
              </div>

              {/* Day Card Wrapper */}
              <div
                className={`rounded-3xl bg-white border ${style.dividerBorder} shadow-sm overflow-hidden`}
              >
                {/* 1. DAY HEADER & MEALS OVERVIEW */}
                <div className={`${style.softBg} px-4 sm:px-7 py-5 border-b ${style.dividerBorder}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div>
                      <p className={`text-[10px] font-black uppercase tracking-[0.12em] ${style.textAccent}`}>
                        6+ Months Real Food &middot; Daily Guide
                      </p>
                      <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#24392C] leading-tight mt-0.5">
                        Day {day.dayNumber}: {day.dayName} — {day.theme}
                      </h2>
                    </div>
                    {day.fullDay && (
                      <span className="rounded-full bg-[#FFF5DF] border border-[#E5C17A] text-[#7B450C] px-3 py-1 text-[10px] font-black uppercase tracking-wider">
                        Full Day Menu
                      </span>
                    )}
                  </div>

                  {/* Meals Grid for This Day */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                    {day.mealsOverview.map((m) => (
                      <div
                        key={m.slot}
                        className={`rounded-xl px-3 py-2.5 border ${
                          m.status === "included"
                            ? "bg-white border-[#CBD8C7] shadow-2xs"
                            : m.status === "no-prep"
                            ? "bg-[#FBF8F3] border-[#E7E1D5]"
                            : "bg-[#FAF7F1] border-dashed border-[#D8CFC0]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[9.5px] font-extrabold uppercase tracking-wider text-[#5D7A63]">
                            {m.slot}
                          </span>
                          {m.status === "included" && (
                            <span className={`text-[8px] font-black uppercase px-1.5 py-0.5 rounded ${style.badgeBg}`}>
                              Recipe Below
                            </span>
                          )}
                        </div>
                        <p
                          className={`text-xs mt-1 leading-snug ${
                            m.status === "reserved"
                              ? "italic text-[#8A7F70] font-medium"
                              : "font-bold text-[#24392C]"
                          }`}
                        >
                          {m.title}
                        </p>
                        {m.note && (
                          <p className="text-[10px] text-[#6F7871] mt-0.5">{m.note}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. HOW TO PREPARE (EXACTLY 2 EASY RECIPES FOR THIS DAY) */}
                <div className="px-4 sm:px-7 py-6 space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-[#ECEAE3]">
                    <span className={`w-7 h-7 rounded-full ${style.numCircle} flex items-center justify-center flex-shrink-0`}>
                      <Utensils className="w-3.5 h-3.5" />
                    </span>
                    <div>
                      <h3 className="text-sm sm:text-base font-black text-[#24392C] tracking-tight">
                        How to Prepare — Day {day.dayNumber} Recipes (2 Easy Dishes)
                      </h3>
                      <p className="text-[11px] text-[#68716B]">
                        Simple, calm steps written for busy moms
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {day.recipes.map((recipe) => (
                      <article
                        key={recipe.id}
                        className={`rounded-2xl border p-4 flex flex-col ${
                          recipe.featured
                            ? "bg-[#FFFCF4] border-2 border-[#E4BE72] shadow-sm"
                            : "bg-[#FDFCF9] border-[#E3E6DE]"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <span
                            className={`text-[9.5px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                              recipe.featured
                                ? "bg-[#C28426] text-white"
                                : style.badgeBg
                            }`}
                          >
                            {recipe.slot} &middot; {recipe.tag}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#5D665F]">
                            <Clock className="w-3 h-3 text-[#5D7A63]" />
                            {recipe.timeLabel}
                          </span>
                        </div>

                        <h4 className="text-base font-serif font-bold text-[#24392C] leading-snug">
                          {recipe.recipeName}
                        </h4>
                        <p className="text-[11.5px] text-[#5C645E] mt-1 leading-relaxed">
                          {recipe.summary}
                        </p>

                        <ol className="mt-3 space-y-2 flex-1">
                          {recipe.steps.map((stepText, sIdx) => (
                            <li key={sIdx} className="flex items-start gap-2.5">
                              <span
                                className={`w-5 h-5 rounded-full ${style.numCircle} text-[10px] font-black flex items-center justify-center flex-shrink-0 mt-0.5`}
                              >
                                {sIdx + 1}
                              </span>
                              <p className="text-xs text-[#343B36] leading-relaxed">{stepText}</p>
                            </li>
                          ))}
                        </ol>

                        <div className="mt-3 pt-2.5 border-t border-[#EAE6DC] text-[11px] text-[#4E5A52] leading-snug">
                          <strong className="text-[#244032]">Mom Tip:</strong> {recipe.momTip}
                          {recipe.featured && (
                            <button
                              type="button"
                              onClick={onOpenRecipe}
                              className="block mt-1.5 text-[11px] font-extrabold text-[#7B450C] underline underline-offset-2"
                            >
                              Open full interactive Salmon Soup guide →
                            </button>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                </div>

                {/* 3. SHOPPING LIST FOR DAY X RECIPES (DIRECTLY AFTER PREP) */}
                <div className={`px-4 sm:px-7 pb-6 pt-1`}>
                  <div className={`rounded-2xl ${style.softBg} border ${style.dividerBorder} p-4 sm:p-5`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span className={`w-7 h-7 rounded-full bg-white border ${style.dividerBorder} flex items-center justify-center flex-shrink-0`}>
                          <ShoppingBasket className={`w-3.5 h-3.5 ${style.textAccent}`} />
                        </span>
                        <div>
                          <h3 className="text-sm font-black text-[#24392C] leading-tight">
                            {day.shoppingTitle}
                          </h3>
                          <p className="text-[10.5px] text-[#667069]">
                            Tap each item as you check your kitchen or shop
                          </p>
                        </div>
                      </div>
                      <span className="text-[9.5px] font-bold bg-white/90 text-[#4E6B54] px-2.5 py-1 rounded-full border border-[#DCE5D9]">
                        {day.shoppingItems.length} items
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {day.shoppingItems.map((item, idx) => {
                        const key = `day-${day.dayNumber}-item-${idx}`;
                        const checked = !!checkedGrocery[key];
                        return (
                          <button
                            type="button"
                            key={key}
                            onClick={() => toggleGrocery(key)}
                            className="w-full text-left flex items-start gap-2.5 bg-white/90 hover:bg-white rounded-xl px-3 py-2 border border-[#E3E7DF] transition-colors"
                          >
                            <span
                              className={`w-4 h-4 mt-0.5 rounded flex items-center justify-center flex-shrink-0 transition-all ${
                                checked
                                  ? "bg-[#5D7A63] text-white"
                                  : "border border-[#C4CDC2] bg-white"
                              }`}
                            >
                              {checked && <Check className="w-3 h-3 stroke-[3]" />}
                            </span>
                            <span
                              className={`text-xs leading-snug ${
                                checked
                                  ? "line-through text-gray-400"
                                  : "text-[#2D312E] font-medium"
                              }`}
                            >
                              {item}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {day.otherMealsNote && (
                      <div className="mt-3 pt-2.5 border-t border-dashed border-[#D6DDD3] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-[#5B645E]">
                        <span>{day.otherMealsNote}</span>
                        <a
                          href={BABYBITES_JOIN_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-extrabold text-[#244032] hover:underline whitespace-nowrap flex-shrink-0"
                        >
                          See in BabyBites →
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* ================================================================= */}
      {/* CALM DOWNLOAD + BABYBITES APP SHOWCASE                            */}
      {/* ================================================================= */}
      <section className="pt-2 space-y-5">
        <div className="rounded-3xl bg-[#FBF8F3] border border-[#E4DFD3] px-5 py-6 text-center shadow-xs">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-[#4E6B54] mb-1.5">
            <Sparkles className="w-3 h-3 text-amber-600" />
            <span>10 Printable Magazine Pages</span>
          </span>
          <h3 className="text-lg sm:text-xl font-serif font-bold text-[#24392C]">
            Save Your Complete Day-by-Day Week 1 PDF
          </h3>
          <p className="text-xs text-[#636B65] mt-1 mb-4 max-w-lg mx-auto leading-relaxed">
            Includes the editorial cover, Week 1 overview table, and{" "}
            <strong>one dedicated page for every single day (Days 1–7)</strong> with 2 easy recipes
            and that day&apos;s shopping list right underneath!
          </p>
          {renderDownloadButton("primary")}
        </div>

        <div className="bg-white rounded-3xl border border-stone-200/90 p-4 sm:p-6 shadow-xl">
          <div className="rounded-2xl overflow-hidden border border-stone-100 bg-[#FAF7F0]">
            <img
              src={babybitesAppShowcaseImg}
              alt="BabyBites: Simple, nourishing meals for every stage. Real recipes, smart meal planner, and supportive moms community."
              className="w-full h-auto block"
            />
          </div>

          <div className="pt-5 pb-2 px-2 text-center">
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#1E352A] tracking-tight leading-snug">
              Want every meal &amp; all 12 weeks ready like this?
            </h2>
            <p className="text-xs sm:text-sm text-[#4B5B52] mt-1.5 mb-4 max-w-lg mx-auto leading-relaxed">
              Continue beyond Week 1 with 250+ age-adapted 6+ month recipes, smart grocery lists,
              and our supportive community of moms inside BabyBites.
            </p>

            <a
              href={BABYBITES_JOIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto sm:min-w-[340px] bg-[#244032] hover:bg-[#1a3025] text-white font-bold uppercase tracking-wider text-xs sm:text-[13px] px-7 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all transform active:scale-[0.98]"
            >
              <span>Click Here to Discover BabyBites</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WeeklyMealPlannerTab;
