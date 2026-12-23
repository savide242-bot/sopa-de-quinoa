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
  Leaf,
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
    ornament: string;
    softBg: string;
    textAccent: string;
    bullet: string;
  }
> = {
  sage: {
    headerBg: "bg-[#5D7A63]",
    badgeBg: "bg-[#EAF0E8] text-[#244032]",
    numCircle: "bg-[#5D7A63] text-white",
    dividerBorder: "border-[#C9D8C5]",
    ornament: "text-[#5D7A63]",
    softBg: "bg-[#F3F7F2]",
    textAccent: "text-[#3F5944]",
    bullet: "bg-[#5D7A63]",
  },
  terracotta: {
    headerBg: "bg-[#A86F54]",
    badgeBg: "bg-[#FBF0E8] text-[#7D4B34]",
    numCircle: "bg-[#A86F54] text-white",
    dividerBorder: "border-[#E3C9B7]",
    ornament: "text-[#A86F54]",
    softBg: "bg-[#FDF6F1]",
    textAccent: "text-[#8C5840]",
    bullet: "bg-[#A86F54]",
  },
  sky: {
    headerBg: "bg-[#58758E]",
    badgeBg: "bg-[#ECF3F8] text-[#324D64]",
    numCircle: "bg-[#58758E] text-white",
    dividerBorder: "border-[#C2D4E3]",
    ornament: "text-[#58758E]",
    softBg: "bg-[#F3F7FA]",
    textAccent: "text-[#415E77]",
    bullet: "bg-[#58758E]",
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
          <span>Creating eBook PDF...</span>
        </>
      ) : pdfState === "done" ? (
        <>
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>eBook PDF Saved!</span>
        </>
      ) : (
        <>
          <Download className="w-3.5 h-3.5" />
          <span>Download eBook PDF (10 Pages)</span>
        </>
      )}
    </button>
  );

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-6 pt-5 pb-12 space-y-10">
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
      <section className="relative overflow-hidden rounded-3xl bg-[#FBF8F3] border border-[#E2DACB] shadow-md px-4 sm:px-9 py-7 sm:py-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#DCE6DA]/55 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#F5E9D6]/65 blur-3xl"
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] uppercase text-[#7A807C] pb-2.5 border-b border-[#DEDAD0]">
            <span>BabyBites eBook Edition</span>
            <span>6+ Months &middot; Week 1</span>
          </div>

          <div className="mt-5 mb-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-4xl font-serif font-bold text-[#24392C] tracking-tight leading-tight">
                Week 1 Meal Planner
              </h1>
              <p className="text-xs sm:text-sm text-[#636B65] mt-2 max-w-xl leading-relaxed">
                Designed like a calm printable eBook: real <strong>6+ months food</strong>{" "}
                (pancakes, soups &amp; BLW finger foods), separated cleanly into{" "}
                <strong>7 daily chapters</strong> with ingredients, simple steps, and that
                day&apos;s shopping list.
              </p>
            </div>

            <span className="inline-flex items-center self-start md:self-auto gap-1.5 bg-white/95 border border-[#DCE4DA] px-3 py-1.5 rounded-full text-[10.5px] font-bold text-[#3F5944] shadow-2xs flex-shrink-0">
              <CalendarDays className="w-3.5 h-3.5" />
              <span>7 Chapters &middot; 14 Recipes</span>
            </span>
          </div>

          {/* Mobile PDF Cards (< md) */}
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

          {/* eBook Chapter Jump Pills */}
          <div className="mt-5 pt-4 border-t border-[#E6E1D5]">
            <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#6E7771] mb-2">
              Jump to a daily chapter:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {weekDayPlans.map((d) => (
                <a
                  key={d.dayNumber}
                  href={`#day-${d.dayNumber}`}
                  className="text-[11px] font-bold bg-white hover:bg-[#5D7A63] hover:text-white text-[#244032] border border-[#D4E0D0] px-3 py-1.5 rounded-full transition-colors shadow-2xs"
                >
                  {d.chapterLabel} &middot; {d.dayName.slice(0, 3)}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* EBOOK CHAPTERS: DAY 1 TO DAY 7                                    */}
      {/* ================================================================= */}
      <div className="space-y-14">
        {weekDayPlans.map((day) => {
          const style = ACCENT_STYLES[day.accent];

          return (
            <section
              key={day.dayNumber}
              id={`day-${day.dayNumber}`}
              className="scroll-mt-20 space-y-5"
            >
              {/* Premium eBook Chapter Separator */}
              <div className="text-center pt-2 pb-1">
                <div className="flex items-center justify-center gap-3 mb-2">
                  <span className={`h-px w-12 sm:w-28 border-t ${style.dividerBorder}`} />
                  <span className={`inline-flex items-center gap-1.5 ${style.ornament}`}>
                    <Leaf className="w-3.5 h-3.5" />
                    <span className="text-[10.5px] font-black uppercase tracking-[0.24em]">
                      {day.chapterLabel}
                    </span>
                    <Leaf className="w-3.5 h-3.5 scale-x-[-1]" />
                  </span>
                  <span className={`h-px w-12 sm:w-28 border-t ${style.dividerBorder}`} />
                </div>

                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#24392C] tracking-tight leading-tight">
                  Day {day.dayNumber} — {day.dayName}
                </h2>
                <p className={`text-xs sm:text-sm font-medium mt-1 ${style.textAccent}`}>
                  {day.theme}
                </p>
                <div className="flex items-center justify-center gap-2 mt-2.5">
                  <span className="h-[2px] w-8 rounded-full bg-[#E0B86D]" />
                  <span className="w-1.5 h-1.5 rotate-45 bg-[#E0B86D]" />
                  <span className="h-[2px] w-8 rounded-full bg-[#E0B86D]" />
                </div>
              </div>

              {/* eBook Page Sheet Card */}
              <div
                className={`rounded-3xl bg-[#FFFDF9] border-2 ${style.dividerBorder} shadow-md overflow-hidden`}
              >
                {/* 1. DAY MEALS OVERVIEW */}
                <div className={`${style.softBg} px-4 sm:px-7 py-5 border-b ${style.dividerBorder}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className={`text-[10px] font-black uppercase tracking-[0.14em] ${style.textAccent}`}>
                      Today&apos;s Menu &middot; 6+ Months Real Food
                    </span>
                    {day.fullDay && (
                      <span className="rounded-full bg-[#FFF5DF] border border-[#E5C17A] text-[#7B450C] px-3 py-0.5 text-[9.5px] font-black uppercase tracking-wider">
                        Full Day Menu
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                    {day.mealsOverview.map((m) => (
                      <div
                        key={m.slot}
                        className={`rounded-xl px-3 py-2.5 border ${
                          m.status === "included"
                            ? "bg-white border-[#C8D7C4] shadow-2xs"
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
                            <span
                              className={`text-[8px] font-black uppercase px-1.5 py-0.5 rounded ${style.badgeBg}`}
                            >
                              Full Recipe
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

                {/* 2. RECIPES WITH FULL INGREDIENTS + SIMPLE STEPS */}
                <div className="px-4 sm:px-7 py-6 space-y-5">
                  <div className="flex items-center gap-2.5 pb-2.5 border-b border-[#EAE5DA]">
                    <span
                      className={`w-8 h-8 rounded-full ${style.numCircle} flex items-center justify-center flex-shrink-0 shadow-2xs`}
                    >
                      <Utensils className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="text-sm sm:text-base font-serif font-bold text-[#24392C] leading-tight">
                        Day {day.dayNumber} Recipes &mdash; Ingredients &amp; Simple Preparation
                      </h3>
                      <p className="text-[11px] text-[#68716B]">
                        2 complete, mom-friendly recipes with exact ingredients
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {day.recipes.map((recipe) => (
                      <article
                        key={recipe.id}
                        className={`rounded-2xl border overflow-hidden flex flex-col ${
                          recipe.featured
                            ? "bg-[#FFFCF4] border-2 border-[#E4BE72] shadow-sm"
                            : "bg-white border-[#E0E4DB] shadow-2xs"
                        }`}
                      >
                        {/* Card Top Header */}
                        <div
                          className={`px-4 py-3.5 border-b ${
                            recipe.featured
                              ? "bg-[#FFF5DF] border-[#EED7A5]"
                              : `${style.softBg} border-[#E6EAE2]`
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                            <span
                              className={`text-[9px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                                recipe.featured
                                  ? "bg-[#C28426] text-white"
                                  : "bg-white border border-[#DCE4DA] text-[#244032]"
                              }`}
                            >
                              {recipe.slot} &middot; {recipe.tag}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#525D56]">
                              <Clock className="w-3 h-3 text-[#5D7A63]" />
                              {recipe.timeLabel} &middot; {recipe.yieldLabel}
                            </span>
                          </div>
                          <h4 className="text-lg font-serif font-bold text-[#24392C] leading-snug">
                            {recipe.recipeName}
                          </h4>
                          <p className="text-[11.5px] text-[#5B635D] mt-1 leading-relaxed">
                            {recipe.summary}
                          </p>
                        </div>

                        <div className="p-4 flex flex-col flex-1 space-y-4">
                          {/* INGREDIENTS BLOCK */}
                          <div className="rounded-xl bg-[#FBF8F3] border border-[#EAE2D3] p-3.5">
                            <p
                              className={`text-[10px] font-black uppercase tracking-[0.14em] mb-2 ${
                                recipe.featured ? "text-[#9A5B0B]" : style.textAccent
                              }`}
                            >
                              Ingredients
                            </p>
                            <ul className="space-y-1.5">
                              {recipe.ingredients.map((ing, iIdx) => (
                                <li
                                  key={iIdx}
                                  className="text-xs text-[#2D312E] font-medium flex items-start gap-2 leading-snug"
                                >
                                  <span
                                    className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${
                                      recipe.featured ? "bg-[#C28426]" : style.bullet
                                    }`}
                                  />
                                  <span>{ing}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Editorial Thin Divider */}
                          <div className="flex items-center gap-2">
                            <span className="h-px flex-1 bg-[#E8E3D9]" />
                            <span className="text-[9.5px] font-black uppercase tracking-[0.16em] text-[#7D857E]">
                              How to Prepare
                            </span>
                            <span className="h-px flex-1 bg-[#E8E3D9]" />
                          </div>

                          {/* SIMPLE STEPS */}
                          <ol className="space-y-2.5 flex-1">
                            {recipe.steps.map((stepText, sIdx) => (
                              <li key={sIdx} className="flex items-start gap-2.5">
                                <span
                                  className={`w-5 h-5 rounded-full ${
                                    recipe.featured ? "bg-[#C28426] text-white" : style.numCircle
                                  } text-[10px] font-black flex items-center justify-center flex-shrink-0 mt-0.5`}
                                >
                                  {sIdx + 1}
                                </span>
                                <p className="text-xs text-[#343B36] leading-relaxed">{stepText}</p>
                              </li>
                            ))}
                          </ol>

                          {/* MOM TIP */}
                          <div
                            className={`rounded-xl px-3 py-2.5 text-[11px] leading-snug border ${
                              recipe.featured
                                ? "bg-[#FFF6E2] border-[#EED39B] text-[#6B410C]"
                                : `${style.softBg} border-[#E2E8DF] text-[#3F4E44]`
                            }`}
                          >
                            <strong className="font-extrabold">Mom Tip:</strong> {recipe.momTip}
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
                        </div>
                      </article>
                    ))}
                  </div>
                </div>

                {/* Decorative Mid-Page eBook Divider */}
                <div className="px-4 sm:px-7">
                  <div className="flex items-center gap-3">
                    <span className={`h-px flex-1 border-t border-dashed ${style.dividerBorder}`} />
                    <span className={`text-[9.5px] font-black uppercase tracking-[0.18em] ${style.textAccent}`}>
                      &bull; Daily Checklist &bull;
                    </span>
                    <span className={`h-px flex-1 border-t border-dashed ${style.dividerBorder}`} />
                  </div>
                </div>

                {/* 3. SHOPPING LIST FOR DAY X RECIPES */}
                <div className="px-4 sm:px-7 py-5">
                  <div className={`rounded-2xl ${style.softBg} border ${style.dividerBorder} p-4 sm:p-5`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`w-8 h-8 rounded-full bg-white border ${style.dividerBorder} flex items-center justify-center flex-shrink-0 shadow-2xs`}
                        >
                          <ShoppingBasket className={`w-4 h-4 ${style.textAccent}`} />
                        </span>
                        <div>
                          <h3 className="text-sm sm:text-base font-serif font-bold text-[#24392C] leading-tight">
                            {day.shoppingTitle}
                          </h3>
                          <p className="text-[10.5px] text-[#667069]">
                            Tap each item to check off as you shop
                          </p>
                        </div>
                      </div>
                      <span className="text-[9.5px] font-bold bg-white/95 text-[#4E6B54] px-2.5 py-1 rounded-full border border-[#DCE5D9]">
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
                            className="w-full text-left flex items-start gap-2.5 bg-white/95 hover:bg-white rounded-xl px-3 py-2 border border-[#E3E7DF] transition-colors"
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
          <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-[#4E6B54] mb-1.5">
            <Sparkles className="w-3 h-3 text-amber-600" />
            <span>10-Page Printable eBook PDF</span>
          </span>
          <h3 className="text-lg sm:text-xl font-serif font-bold text-[#24392C]">
            Save Your Complete Week 1 eBook
          </h3>
          <p className="text-xs text-[#636B65] mt-1 mb-4 max-w-lg mx-auto leading-relaxed">
            Includes the editorial cover, Week 1 overview table, and{" "}
            <strong>7 daily chapters</strong> — each with full ingredients, easy step-by-step
            instructions, and that day&apos;s shopping checklist!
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
