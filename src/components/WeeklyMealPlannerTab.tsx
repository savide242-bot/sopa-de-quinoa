import { useState } from "react";
import babybitesAppShowcaseImg from "@/assets/babybites-app-showcase.jpg";
import {
  BABYBITES_JOIN_URL,
  dailyPreparations,
  reservedSlotsNote,
  shoppingByRecipe,
  weeklyPlanRows,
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

const MealSlot = ({ cell }: { cell: MealCell }) => {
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
        className="flex flex-col justify-between rounded-xl bg-[#FAF7F1] border border-dashed border-[#D8CFC0] px-2.5 py-2 min-w-0 active:scale-[0.99] transition-transform"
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
        cell.highlight
          ? "bg-[#FFF5DF] border-[#E5C17A]"
          : "bg-white/95 border-[#E6EAE3]"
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
          <span>Download Week 1 PDF (7 Pages)</span>
        </>
      )}
    </button>
  );

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-6 pt-5 pb-10 space-y-9">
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
      {/* EDITORIAL MEAL PLANNER SHEET (Matching the Uploaded Screenshot)   */}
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
          {/* Hairline Top Meta Header (Matches Screenshot) */}
          <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase text-[#7A807C] pb-2.5 border-b border-[#DEDAD0]">
            <span>Baby Meal Planner</span>
            <span>6+ Months &middot; Week 1</span>
          </div>

          {/* Title & Subtitle */}
          <div className="mt-5 mb-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-4xl font-serif font-bold text-[#24392C] tracking-tight leading-tight">
                Week 1 Meal Planner
              </h1>
              <p className="text-xs sm:text-sm text-[#636B65] mt-2 max-w-xl leading-relaxed">
                Real <strong>6+ months food</strong>—not just purees! Fluffy{" "}
                <strong>pancakes, nourishing soups, BLW finger foods</strong>, and family-style
                bites. <strong>Monday &amp; Tuesday are 100% complete</strong>, with 2 to 3 meals
                open every day through Sunday.
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap flex-shrink-0">
              <span className="inline-flex items-center gap-1.5 bg-white/90 border border-[#DCE4DA] px-3 py-1.5 rounded-full text-[10.5px] font-bold text-[#3F5944] shadow-2xs">
                <CalendarDays className="w-3.5 h-3.5" />
                <span>20 of 28 Meals Open</span>
              </span>
            </div>
          </div>

          {/* Mobile-First PDF Sheet Cards (< md) — ZERO horizontal scrolling */}
          <div className="md:hidden space-y-2.5">
            {weeklyPlanRows.map((row, idx) => (
              <div
                key={row.day}
                className={`rounded-2xl overflow-hidden border border-[#DDE4DA] shadow-xs ${
                  idx % 2 === 0 ? "bg-white" : "bg-[#EEF3EC]"
                }`}
              >
                {/* Sage Day Header Bar */}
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
                      {row.shortDay === "Day 3" || row.shortDay === "Day 4"
                        ? "3 meals open"
                        : "2 meals open"}
                    </span>
                  )}
                </div>

                {/* Clean 2x2 Grid Fits Every Phone Width */}
                <div className="p-2.5 grid grid-cols-2 gap-2">
                  <MobileMealItem label="Breakfast" cell={row.breakfast} />
                  <MobileMealItem label="Lunch" cell={row.lunch} />
                  <MobileMealItem label="Dinner" cell={row.dinner} />
                  <MobileMealItem label="Snack" cell={row.snack} />
                </div>
              </div>
            ))}
          </div>

          {/* Desktop & Tablet Editorial Table (>= md) — Matches Uploaded Screenshot */}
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
                    <MealSlot cell={row.breakfast} />
                  </div>
                  <div className="px-2 py-2 border-l border-[#E6E4DC]">
                    <MealSlot cell={row.lunch} />
                  </div>
                  <div className="px-2 py-2 border-l border-[#E6E4DC]">
                    <MealSlot cell={row.dinner} />
                  </div>
                  <div className="px-2 py-2 border-l border-[#E6E4DC]">
                    <MealSlot cell={row.snack} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-[11px] text-[#737B75]">
              Want this formatted beautifully on your phone or fridge? Save all 7 magazine-style
              pages as a printable PDF.
            </p>
            {renderDownloadButton("subtle")}
          </div>

          {/* Tasteful, Warm Persuasive Invitation */}
          <div className="mt-7 rounded-2xl bg-white border border-[#DCE5D9] p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-xl">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.12em] text-[#4E6B54]">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Ready for effortless weeks ahead?</span>
              </span>
              <h2 className="text-lg sm:text-xl font-serif font-bold text-[#24392C] leading-snug">
                Want all 12 weeks, every dinner &amp; snack, and automatic grocery lists?
              </h2>
              <p className="text-xs sm:text-[13px] text-[#5F6862] leading-relaxed">
                This printable Week 1 preview gives you 20 open meals to try today. Inside{" "}
                <strong className="text-[#24392C]">BabyBites</strong>, the few reserved slots plus
                Weeks 2–12, stage-by-stage textures, and allergen trackers are all waiting for you.
              </p>
            </div>

            <a
              href={BABYBITES_JOIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 flex-shrink-0 bg-[#244032] hover:bg-[#192F24] text-white font-bold uppercase tracking-wider text-[11px] px-6 py-3.5 rounded-full shadow-sm hover:shadow transition-all whitespace-nowrap"
            >
              <span>Explore BabyBites</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SHOPPING LIST BY RECIPE                                           */}
      {/* ================================================================= */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 px-1">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.12em] text-[#4E6B54]">
              <ShoppingBasket className="w-3.5 h-3.5" />
              <span>Organized by Recipe &amp; Included in PDF by Aisle</span>
            </span>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#24392C] tracking-tight mt-0.5">
              Week 1 Shopping List
            </h2>
            <p className="text-xs sm:text-sm text-[#636B65] mt-1 max-w-xl leading-relaxed">
              Tap items as you shop. Shared staples like rolled oats, pears, and sweet potato keep
              your weekly grocery bill light and waste-free.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {shoppingByRecipe.map((group) => (
            <div
              key={group.id}
              className="bg-white rounded-2xl border border-[#DCE5D9] shadow-xs overflow-hidden flex flex-col"
            >
              <div className="bg-[#EAF0E8] px-4 py-2.5 border-b border-[#DCE5D9] flex items-center justify-between gap-2">
                <div>
                  <p className="text-[9.5px] font-extrabold uppercase tracking-wider text-[#4E6B54]">
                    {group.dayMeal}
                  </p>
                  <h3 className="text-sm font-extrabold text-[#24392C] leading-snug">
                    {group.recipeName}
                  </h3>
                </div>
                <span className="text-[9px] font-bold bg-white/85 text-[#4E6B54] px-2 py-0.5 rounded-full border border-[#D4DFD1] flex-shrink-0">
                  {group.category}
                </span>
              </div>

              <div className="p-3.5 space-y-1.5 flex-1">
                {group.items.map((item, idx) => {
                  const key = `${group.id}-${idx}`;
                  const checked = !!checkedGrocery[key];
                  return (
                    <button
                      type="button"
                      key={key}
                      onClick={() => toggleGrocery(key)}
                      className="w-full text-left flex items-start gap-2.5 py-1 px-1 rounded-lg hover:bg-[#F7FAF6] transition-colors"
                    >
                      <span
                        className={`w-4 h-4 mt-0.5 rounded flex items-center justify-center flex-shrink-0 transition-all ${
                          checked ? "bg-[#5D7A63] text-white" : "border border-[#C8D0C6] bg-white"
                        }`}
                      >
                        {checked && <Check className="w-3 h-3 stroke-[3]" />}
                      </span>
                      <span
                        className={`text-xs leading-snug ${
                          checked ? "line-through text-gray-400" : "text-[#2D312E] font-medium"
                        }`}
                      >
                        {item}
                      </span>
                    </button>
                  );
                })}
              </div>

              {group.bonusHint && (
                <div className="px-4 py-2 bg-[#FBF8F3] border-t border-[#EFE9DD] flex items-center justify-between gap-2">
                  <p className="text-[10px] text-[#6B645A] leading-snug">{group.bonusHint}</p>
                  <a
                    href={BABYBITES_JOIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] font-bold text-[#3F5944] hover:underline whitespace-nowrap flex-shrink-0"
                  >
                    See more →
                  </a>
                </div>
              )}
            </div>
          ))}

          {/* Calm PDF + BabyBites Smart List Card */}
          <div className="rounded-2xl bg-gradient-to-br from-[#FBF8F3] to-[#EEF4EC] border border-[#CFDDCB] p-5 flex flex-col justify-between shadow-xs">
            <div>
              <span className="text-[9.5px] font-black uppercase tracking-[0.12em] text-[#4E6B54]">
                Bonus Inside PDF &amp; App
              </span>
              <h3 className="text-lg font-serif font-bold text-[#24392C] mt-1 leading-snug">
                Prefer everything sorted by supermarket aisle?
              </h3>
              <p className="text-xs text-[#59635C] mt-2 leading-relaxed">
                Page 3 of the printable PDF gives you the complete aisle-by-aisle checklist for
                this week. Inside BabyBites, your list updates automatically whenever you swap a
                meal.
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {renderDownloadButton("primary")}
              <a
                href={BABYBITES_JOIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-bold text-[#244032] hover:underline px-2"
              >
                Try BabyBites →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* DAY-BY-DAY PREPARATION GUIDE                                      */}
      {/* ================================================================= */}
      <section className="space-y-4">
        <div className="px-1">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.12em] text-[#4E6B54]">
            <Utensils className="w-3.5 h-3.5" />
            <span>Step-by-Step Method &middot; Days 1–7</span>
          </span>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#24392C] tracking-tight mt-0.5">
            How to Prepare Each Meal
          </h2>
          <p className="text-xs sm:text-sm text-[#636B65] mt-1 max-w-2xl leading-relaxed">
            Follow every <strong>6+ months meal</strong> from Monday and Tuesday in full, plus our
            favorite real-food pancakes, soups, baked fish, meatballs &amp; soft pasta through
            Sunday.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {dailyPreparations.map((prep) => (
            <article
              key={prep.id}
              className={`rounded-2xl border overflow-hidden shadow-xs flex flex-col ${
                prep.featured
                  ? "md:col-span-2 bg-white border-2 border-[#E3BE76] shadow-md"
                  : "bg-white border-[#DCE5D9]"
              }`}
            >
              {/* Header */}
              <div
                className={`px-4 py-3 border-b flex flex-wrap items-center justify-between gap-2 ${
                  prep.featured
                    ? "bg-gradient-to-r from-[#FFF6E2] to-[#FFFDF8] border-[#EFE0BF]"
                    : "bg-[#F3F7F2] border-[#E0E8DE]"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`text-[9.5px] font-black uppercase tracking-[0.09em] px-2.5 py-0.5 rounded-full ${
                        prep.featured ? "bg-[#C28426] text-white" : "bg-[#5D7A63] text-white"
                      }`}
                    >
                      {prep.dayLabel} &middot; {prep.mealLabel}
                    </span>
                    {prep.featured && (
                      <span className="text-[9.5px] font-bold text-[#7B450C] bg-amber-100 px-2 py-0.5 rounded-full">
                        Featured Recipe
                      </span>
                    )}
                    {prep.isReheat && (
                      <span className="text-[9.5px] font-bold text-[#3F5944] bg-[#DCE7DA] px-2 py-0.5 rounded-full">
                        Batch Leftover
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-serif font-bold text-[#24392C] mt-1 leading-snug">
                    {prep.recipeName}
                  </h3>
                </div>

                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#566159] bg-white/90 border border-[#E2E6DF] rounded-full px-2.5 py-1">
                  <Clock className="w-3 h-3 text-[#5D7A63]" />
                  {prep.prepTime} prep &middot; {prep.cookTime} cook
                </span>
              </div>

              {/* Body */}
              <div className="p-4 space-y-3 flex-1 flex flex-col">
                <p className="text-xs text-[#535A55] leading-relaxed">{prep.summary}</p>

                <div className="rounded-xl bg-[#FBF8F3] border border-[#EDE7DA] p-3">
                  <p className="text-[9.5px] font-black uppercase tracking-wider text-[#4E6B54] mb-1.5">
                    Ingredients
                  </p>
                  <ul className="space-y-1">
                    {prep.ingredients.map((ing, i) => (
                      <li key={i} className="text-[11.5px] text-[#2D312E] flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#5D7A63] mt-1.5 flex-shrink-0" />
                        <span>{ing}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ol className="space-y-2 flex-1">
                  {prep.steps.map((step, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[#5D7A63] text-white text-[10px] font-black flex items-center justify-center flex-shrink-0 mt-0.5">
                        {sIdx + 1}
                      </span>
                      <p className="text-[11.5px] text-[#4C544E] leading-relaxed">
                        <strong className="text-[#24392C]">{step.title}:</strong> {step.detail}
                      </p>
                    </li>
                  ))}
                </ol>

                <div className="pt-2 border-t border-[#ECEAE3] flex flex-wrap items-center justify-between gap-2 text-[10.5px] text-[#636B65]">
                  <span>
                    <strong className="text-[#3F5944]">Tip:</strong> {prep.servingTip}
                  </span>
                  {prep.featured && (
                    <button
                      type="button"
                      onClick={onOpenRecipe}
                      className="text-[10.5px] font-bold text-[#244032] underline underline-offset-2 hover:text-[#5D7A63]"
                    >
                      Open full interactive recipe →
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}

          {/* Calm Reserved Dinners & Snacks Summary Card */}
          <div className="rounded-2xl bg-[#EAF0E8] border border-[#CFDDCB] p-5 flex flex-col justify-between shadow-xs">
            <div>
              <span className="text-[9.5px] font-black uppercase tracking-[0.12em] text-[#4E6B54]">
                Reserved for BabyBites
              </span>
              <h3 className="text-lg font-serif font-bold text-[#24392C] mt-1">
                8 Extra Meals Waiting Inside the App
              </h3>
              <p className="text-xs text-[#546257] mt-1 leading-relaxed">
                Alongside Weeks 2–12, these gentle final slots round out Week 1 inside BabyBites:
              </p>

              <ul className="mt-3 space-y-1.5">
                {reservedSlotsNote.map((item) => (
                  <li
                    key={`${item.dayLabel}-${item.slot}`}
                    className="flex flex-col xs:flex-row sm:flex-row sm:items-center justify-between gap-0.5 sm:gap-2 bg-white/80 rounded-lg px-3 py-2 text-[11px] border border-[#DCE5D9]"
                  >
                    <span className="font-bold text-[#24392C]">
                      {item.dayLabel} <span className="font-normal text-[#636B65]">({item.slot})</span>
                    </span>
                    <span className="text-[10px] text-[#5D7A63] font-medium sm:text-right">
                      {item.hint}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={BABYBITES_JOIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-2 w-full bg-[#244032] hover:bg-[#192F24] text-white font-bold uppercase tracking-wider text-[11px] px-4 py-3 rounded-full shadow-xs transition-all"
            >
              <span>Unlock Complete BabyBites Library</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* FINAL DOWNLOAD + BABYBITES APP SHOWCASE                           */}
      {/* ================================================================= */}
      <section className="pt-2 space-y-5">
        <div className="rounded-3xl bg-[#FBF8F3] border border-[#E4DFD3] px-5 py-6 text-center shadow-xs">
          <h3 className="text-lg sm:text-xl font-serif font-bold text-[#24392C]">
            Take this Week 1 Meal Planner to your kitchen
          </h3>
          <p className="text-xs text-[#636B65] mt-1 mb-4 max-w-md mx-auto leading-relaxed">
            Includes the magazine cover, Week 1 table, aisle-sorted shopping list, featured soup
            spread, and every open recipe across 7 beautifully designed printable pages.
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
              Simple, nourishing meals for every stage.
            </h2>
            <p className="text-xs sm:text-sm text-[#4B5B52] mt-1.5 mb-4 max-w-lg mx-auto leading-relaxed">
              Continue beyond Week 1 with 12 complete weekly planners, auto-sorted shopping lists,
              250+ age-adapted recipes, and our warm community of moms inside BabyBites.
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
