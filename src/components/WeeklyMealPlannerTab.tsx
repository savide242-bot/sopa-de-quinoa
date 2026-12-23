import { useState } from "react";
import babybitesAppShowcaseImg from "@/assets/babybites-app-showcase.jpg";
import {
  BABYBITES_JOIN_URL,
  dailyPreparations,
  lockedDaysTeaser,
  lockedGroceryAisles,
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
  ChefHat,
  Clock,
  Download,
  Lock,
  ShoppingBasket,
  Sparkles,
  Utensils,
} from "lucide-react";

interface WeeklyMealPlannerTabProps {
  onOpenRecipe: () => void;
}

const MealSlot = ({ cell }: { cell: MealCell }) => {
  if (cell.locked) {
    return (
      <a
        href={BABYBITES_JOIN_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-col justify-center h-full min-h-[46px] px-1 py-0.5 text-left transition-colors"
      >
        <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-amber-800/85 group-hover:text-amber-950">
          <Lock className="w-3 h-3 flex-shrink-0 text-amber-600/90" />
          <span className="truncate">{cell.title}</span>
        </span>
        <span className="text-[9px] font-bold text-[#5D7A63] group-hover:underline mt-0.5">
          Tap to reveal in BabyBites →
        </span>
      </a>
    );
  }

  return (
    <div
      className={`flex flex-col justify-center h-full min-h-[46px] rounded-lg px-1.5 py-1 ${
        cell.highlight
          ? "bg-[#FFF4DC] border border-amber-300/80 shadow-2xs"
          : ""
      }`}
    >
      <span
        className={`text-[11px] sm:text-xs leading-snug ${
          cell.highlight ? "font-extrabold text-[#7B3D04]" : "font-medium text-[#2D312E]"
        }`}
      >
        {cell.title}
      </span>
      {cell.sublabel && (
        <span className="mt-0.5 inline-flex w-fit items-center rounded bg-[#5D7A63]/15 px-1.5 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider text-[#3F5944]">
          {cell.sublabel}
        </span>
      )}
    </div>
  );
};

const WeeklyMealPlannerTab = ({ onOpenRecipe }: WeeklyMealPlannerTabProps) => {
  const [checkedGrocery, setCheckedGrocery] = useState<Record<string, boolean>>({});
  const [pdfSaved, setPdfSaved] = useState(false);

  const toggleGrocery = (key: string) => {
    setCheckedGrocery((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleDownloadPdf = () => {
    downloadSalmonWeeklyPlannerPdf();
    setPdfSaved(true);
    window.setTimeout(() => setPdfSaved(false), 3200);
  };

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-6 pt-5 pb-10 space-y-8">
      {/* Top Action Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={onOpenRecipe}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3F5944] hover:text-[#244032] bg-white border border-[#DCE5D9] px-3 py-1.5 rounded-full shadow-2xs transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Salmon Soup Recipe</span>
        </button>

        <button
          type="button"
          onClick={handleDownloadPdf}
          className="inline-flex items-center gap-2 text-xs font-extrabold text-white bg-[#5D7A63] hover:bg-[#4B6550] px-4 py-2 rounded-full shadow-sm hover:shadow transition-all active:scale-[0.98]"
        >
          {pdfSaved ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>PDF Downloaded!</span>
            </>
          ) : (
            <>
              <Download className="w-3.5 h-3.5" />
              <span>Download Week 1 PDF</span>
            </>
          )}
        </button>
      </div>

      {/* ================================================================= */}
      {/* EDITORIAL MEAL PLANNER SHEET (Matching the Uploaded Screenshot)   */}
      {/* ================================================================= */}
      <section className="relative overflow-hidden rounded-3xl bg-[#FBF8F3] border border-[#E6E2D8] shadow-md px-4 sm:px-9 py-7 sm:py-9">
        {/* Soft subtle botanical tint glow mimicking the editorial print sheet */}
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
            <span>6–9 Months &middot; Week 1</span>
          </div>

          {/* Title & Subtitle */}
          <div className="mt-5 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-4xl font-black text-[#2F3330] tracking-tight leading-tight">
                Week 1 Meal Planner
              </h1>
              <p className="text-xs sm:text-sm text-[#6E7470] mt-2 max-w-xl leading-relaxed">
                This sample week introduces{" "}
                <strong className="text-[#2F3330]">Salmon, Spinach &amp; Quinoa Soup</strong>{" "}
                alongside gentle first mashes to help your baby fall in love with real food.
                Preview meals are open below, while remaining slots unlock inside{" "}
                <strong className="text-[#3F5944]">BabyBites</strong>.
              </p>
            </div>

            <div className="inline-flex items-center gap-1.5 self-start sm:self-auto bg-white/90 border border-[#DCE4DA] px-3 py-1.5 rounded-full text-[10.5px] font-bold text-[#3F5944] flex-shrink-0 shadow-2xs">
              <CalendarDays className="w-3.5 h-3.5" />
              <span>Preview Edition &middot; Print-Ready</span>
            </div>
          </div>

          {/* Sage Green Planner Table (Matches Screenshot Layout) */}
          <div className="overflow-x-auto -mx-2 px-2 pb-1">
            <div className="min-w-[660px] rounded-xl overflow-hidden border border-[#E1E5DC] shadow-sm bg-white">
              {/* Header Row */}
              <div className="grid grid-cols-[105px_repeat(4,1fr)] bg-[#5D7A63] text-white text-[10.5px] font-extrabold uppercase tracking-[0.08em]">
                <div className="px-3.5 py-3">Day</div>
                <div className="px-3 py-3 border-l border-white/15">Breakfast</div>
                <div className="px-3 py-3 border-l border-white/15">Lunch</div>
                <div className="px-3 py-3 border-l border-white/15">Dinner</div>
                <div className="px-3 py-3 border-l border-white/15">Snack</div>
              </div>

              {/* Body Rows */}
              <div className="divide-y divide-[#E4E2D9]">
                {weeklyPlanRows.map((row, idx) => (
                  <div
                    key={row.day}
                    className={`grid grid-cols-[105px_repeat(4,1fr)] items-stretch ${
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
                    </div>
                    <div className="px-2.5 py-2 border-l border-[#E6E4DC]">
                      <MealSlot cell={row.breakfast} />
                    </div>
                    <div className="px-2.5 py-2 border-l border-[#E6E4DC]">
                      <MealSlot cell={row.lunch} />
                    </div>
                    <div className="px-2.5 py-2 border-l border-[#E6E4DC]">
                      <MealSlot cell={row.dinner} />
                    </div>
                    <div className="px-2.5 py-2 border-l border-[#E6E4DC]">
                      <MealSlot cell={row.snack} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="text-[10.5px] text-[#7A807C] mt-3 text-center sm:text-left">
            Tip: Swipe horizontally on small screens to view all meal columns, or tap{" "}
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="font-bold text-[#4E6B54] underline underline-offset-2 hover:text-[#244032]"
            >
              Download Week 1 PDF
            </button>{" "}
            to print and stick it on your fridge!
          </p>

          {/* Strong Persuasive Conversion Block Right Below the Table */}
          <div className="mt-7 rounded-2xl bg-gradient-to-br from-[#FFF9EE] via-[#FFF6E5] to-[#F7F1E4] border-2 border-[#E9A94B]/80 p-5 sm:p-7 text-center shadow-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100/90 border border-amber-300/80 px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-[#8A4604] mb-2.5">
              <Sparkles className="w-3 h-3" />
              <span>Why Are Some Days Locked?</span>
            </span>

            <h2 className="text-xl sm:text-2xl font-black text-[#24392C] tracking-tight leading-snug max-w-xl mx-auto">
              Want a More Detailed Meal Plan With Every Single Day, Snack &amp; Exact Portion
              Unlocked?
            </h2>

            <p className="text-xs sm:text-sm text-[#574939] leading-relaxed max-w-xl mx-auto mt-2.5">
              We left Days 3 to 7 intentionally open so you can see how calm and effortless feeding
              your baby becomes when the guessing stops. Inside{" "}
              <strong className="text-[#24392C]">BabyBites</strong>, every morning is already
              planned for you: iron-rich meals, safe allergen exposures, exact textures for your
              baby&apos;s exact age, and smart leftovers that save you <strong>5+ hours every week</strong>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 max-w-2xl mx-auto mt-4 mb-5 text-left">
              {[
                {
                  title: "12 Complete Weekly Plans",
                  desc: "6–9m, 9–12m & 12m+ stages mapped day by day",
                },
                {
                  title: "Zero-Stress Grocery Lists",
                  desc: "Exact amounts sorted by aisle with zero waste",
                },
                {
                  title: "250+ Step-by-Step Recipes",
                  desc: "BLW cuts, purees, iron boosters & freezer guides",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-white/90 rounded-xl border border-amber-200/80 px-3 py-2.5"
                >
                  <p className="text-[11px] font-extrabold text-[#244032] flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#5D7A63] stroke-[3] flex-shrink-0" />
                    <span>{item.title}</span>
                  </p>
                  <p className="text-[10px] text-[#6B645A] mt-0.5 pl-5 leading-snug">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <a
              href={BABYBITES_JOIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto sm:min-w-[330px] bg-[#244032] hover:bg-[#192F24] text-white font-extrabold uppercase tracking-wider text-xs sm:text-[13px] px-7 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
            >
              <span>Unlock the Full Meal Plan in BabyBites</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <p className="text-[10px] text-[#7A6B58] mt-2">
              Instant access &middot; Works on any phone &middot; Loved by busy mamas worldwide
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* PARTIAL SHOPPING LIST BY RECIPE                                   */}
      {/* ================================================================= */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 px-1">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.12em] text-[#4E6B54]">
              <ShoppingBasket className="w-3.5 h-3.5" />
              <span>Partial Preview &middot; Shop Smart</span>
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-[#24392C] tracking-tight mt-0.5">
              Shopping List for Each Meal in Week 1
            </h2>
            <p className="text-xs sm:text-sm text-[#636B65] mt-1 max-w-xl leading-relaxed">
              Tap items to check them off as you shop. To keep your cart lean, we&apos;ve shown the
              starter items for each unlocked dish and locked the exact ratios, secret boosters,
              and remaining week inside BabyBites.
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

              <div className="p-3.5 space-y-2 flex-1">
                {/* Visible interactive checkboxes */}
                {group.visibleItems.map((item, idx) => {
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
                          checked
                            ? "bg-[#5D7A63] text-white"
                            : "border border-[#C8D0C6] bg-white"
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

                {/* Locked / Blurred Remaining Items */}
                <div className="mt-2 pt-2 border-t border-dashed border-[#E2DED4] space-y-1.5">
                  {group.lockedItems.map((lockedText, lIdx) => (
                    <div
                      key={lIdx}
                      className="flex items-center gap-2 rounded-lg bg-[#FBF8F3] px-2 py-1.5 border border-[#EFE9DD]"
                    >
                      <Lock className="w-3 h-3 text-amber-600 flex-shrink-0" />
                      <span className="text-[11px] text-[#7D6C55] select-none blur-[2px] flex-1 truncate">
                        {lockedText}
                      </span>
                      <span className="text-[9px] font-extrabold uppercase tracking-wider text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded flex-shrink-0">
                        Locked
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="px-4 py-2.5 bg-[#FFFBF3] border-t border-[#F1E7D5] flex items-center justify-between gap-2">
                <p className="text-[10px] text-[#6B5A45] leading-snug">{group.persuasionNote}</p>
                <a
                  href={BABYBITES_JOIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] font-extrabold text-[#244032] hover:underline whitespace-nowrap flex-shrink-0"
                >
                  Unlock →
                </a>
              </div>
            </div>
          ))}

          {/* Locked Days 3-7 Master Grocery Card */}
          <div className="bg-gradient-to-br from-[#244032] to-[#3B5947] text-white rounded-2xl p-5 shadow-md flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wider text-amber-200 mb-2">
                <Lock className="w-3 h-3" />
                <span>Days 3–7 Complete List</span>
              </span>
              <h3 className="text-lg font-black leading-snug">
                24+ Grocery Items Still Locked for the Rest of Week 1
              </h3>
              <p className="text-xs text-emerald-100/90 mt-1.5 leading-relaxed">
                Don&apos;t walk back and forth through the supermarket guessing quantities. Inside
                BabyBites, one tap turns your entire week into a clean, aisle-sorted checklist.
              </p>

              <ul className="mt-3.5 space-y-1.5">
                {lockedGroceryAisles.map((aisle) => (
                  <li
                    key={aisle.aisle}
                    className="flex items-center justify-between gap-2 text-[11px] bg-white/10 rounded-lg px-2.5 py-1.5"
                  >
                    <span className="flex items-center gap-1.5 text-white/95">
                      <Lock className="w-3 h-3 text-amber-300 flex-shrink-0" />
                      <span>{aisle.aisle}</span>
                    </span>
                    <span className="text-[9.5px] font-bold text-amber-200 whitespace-nowrap">
                      {aisle.count}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={BABYBITES_JOIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-2 w-full bg-[#F5B041] hover:bg-[#EA9E28] text-[#24392C] font-black uppercase tracking-wider text-[11px] px-4 py-3 rounded-full shadow transition-all"
            >
              <span>Unlock Full Grocery List</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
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
            <span>Step-by-Step Method &middot; Day by Day</span>
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-[#24392C] tracking-tight mt-0.5">
            How to Prepare Each Meal in Week 1
          </h2>
          <p className="text-xs sm:text-sm text-[#636B65] mt-1 max-w-2xl leading-relaxed">
            Follow along meal by meal—for example, <strong>Day 1: Lunch</strong> walks you through
            your featured Salmon, Spinach &amp; Quinoa Soup. Sample full steps are unlocked below;
            advanced texture charts, remaining recipes, and Days 3–7 are waiting inside BabyBites.
          </p>
        </div>

        <div className="space-y-4">
          {dailyPreparations.map((prep) => {
            const isFeatured = prep.access === "featured";
            const isLockedHeavy = prep.access === "teaser" || prep.access === "partial";

            return (
              <article
                key={prep.id}
                className={`rounded-2xl border overflow-hidden shadow-xs ${
                  isFeatured
                    ? "bg-white border-2 border-amber-300 shadow-md"
                    : "bg-white border-[#DCE5D9]"
                }`}
              >
                {/* Header */}
                <div
                  className={`px-4 sm:px-5 py-3.5 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                    isFeatured
                      ? "bg-gradient-to-r from-[#FFF6E2] to-[#FFFBF2] border-amber-200"
                      : "bg-[#F3F7F2] border-[#E0E8DE]"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`text-[9.5px] font-black uppercase tracking-[0.1em] px-2.5 py-0.5 rounded-full ${
                          isFeatured
                            ? "bg-amber-600 text-white"
                            : "bg-[#5D7A63] text-white"
                        }`}
                      >
                        {prep.dayLabel} &middot; {prep.mealLabel}
                      </span>
                      {isFeatured && (
                        <span className="text-[9.5px] font-extrabold uppercase tracking-wider text-amber-900 bg-amber-100 border border-amber-300 px-2 py-0.5 rounded-full">
                          Hero Recipe
                        </span>
                      )}
                      {prep.access === "reheat" && (
                        <span className="text-[9.5px] font-extrabold uppercase tracking-wider text-[#3F5944] bg-[#DCE7DA] px-2 py-0.5 rounded-full">
                          Smart Leftover
                        </span>
                      )}
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-[#24392C] mt-1.5 leading-snug">
                      {prep.recipeName}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 text-[10.5px] font-bold text-[#566159] flex-shrink-0">
                    <span className="inline-flex items-center gap-1 bg-white/90 border border-[#E2E6DF] rounded-full px-2.5 py-1">
                      <Clock className="w-3 h-3 text-[#5D7A63]" />
                      {prep.prepTime} prep
                    </span>
                    <span className="inline-flex items-center gap-1 bg-white/90 border border-[#E2E6DF] rounded-full px-2.5 py-1">
                      {prep.cookTime} cook
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-4 sm:p-5 space-y-4">
                  <p className="text-xs sm:text-[13px] text-[#535A55] leading-relaxed">
                    {prep.summary}{" "}
                    <span className="text-[#4E6B54] font-semibold">
                      Texture: {prep.textureNote}.
                    </span>
                  </p>

                  {/* Ingredients Preview */}
                  <div className="rounded-xl bg-[#FBF8F3] border border-[#EBE5D8] p-3.5">
                    <p className="text-[10px] font-black uppercase tracking-wider text-[#4E6B54] mb-2">
                      Ingredients
                    </p>
                    <ul className="space-y-1.5">
                      {prep.visibleIngredients.map((ing, i) => (
                        <li key={i} className="text-xs text-[#2D312E] flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#5D7A63] mt-1.5 flex-shrink-0" />
                          <span>{ing}</span>
                        </li>
                      ))}
                      {prep.lockedIngredientCount && (
                        <li className="text-xs font-bold text-amber-800 flex items-center gap-1.5 pt-1">
                          <Lock className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
                          <span>
                            + {prep.lockedIngredientCount} more ingredient(s) &amp; exact ratios
                            locked inside BabyBites
                          </span>
                        </li>
                      )}
                    </ul>
                  </div>

                  {/* Steps */}
                  {prep.visibleSteps.length > 0 && (
                    <div className="space-y-2.5">
                      <p className="text-[10px] font-black uppercase tracking-wider text-[#4E6B54]">
                        Step-by-Step Instructions
                      </p>
                      <ol className="space-y-2.5">
                        {prep.visibleSteps.map((step, sIdx) => (
                          <li key={sIdx} className="flex items-start gap-3">
                            <span className="w-6 h-6 rounded-full bg-[#5D7A63] text-white text-[11px] font-black flex items-center justify-center flex-shrink-0 mt-0.5">
                              {sIdx + 1}
                            </span>
                            <div>
                              <p className="text-xs sm:text-[13px] font-extrabold text-[#24392C]">
                                {step.title}
                              </p>
                              <p className="text-[11.5px] sm:text-xs text-[#5B625D] leading-relaxed mt-0.5">
                                {step.detail}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {/* Serving & Storage Notes for Full/Featured */}
                  {(prep.servingTip || prep.storageTip) && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                      {prep.servingTip && (
                        <div className="text-[11px] bg-emerald-50/80 border border-emerald-200/80 rounded-xl p-2.5 text-emerald-950">
                          <strong className="font-extrabold">Serving Tip:</strong> {prep.servingTip}
                        </div>
                      )}
                      {prep.storageTip && (
                        <div className="text-[11px] bg-sky-50/80 border border-sky-200/80 rounded-xl p-2.5 text-sky-950">
                          <strong className="font-extrabold">Storage &amp; Batch Tip:</strong>{" "}
                          {prep.storageTip}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Locked Remainder / Persuasion CTA */}
                  <div
                    className={`rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      isLockedHeavy
                        ? "bg-[#FFF7E6] border border-amber-300/90"
                        : "bg-[#F3F7F2] border border-[#D8E3D5]"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {isLockedHeavy ? (
                        <Lock className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
                      ) : (
                        <ChefHat className="w-4 h-4 text-[#4E6B54] flex-shrink-0 mt-0.5" />
                      )}
                      <p className="text-[11.5px] leading-snug text-[#493D2D]">
                        {prep.lockedReason ? (
                          <>
                            <strong className="text-[#7B3D04]">
                              {prep.lockedStepCount} remaining step(s) locked:
                            </strong>{" "}
                            {prep.lockedReason}
                          </>
                        ) : (
                          <>
                            <strong className="text-[#244032]">
                              Loved how clear this guide is?
                            </strong>{" "}
                            Inside BabyBites, every single breakfast, lunch, dinner &amp; snack
                            comes with this exact step-by-step clarity.
                          </>
                        )}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      {isFeatured && (
                        <button
                          type="button"
                          onClick={onOpenRecipe}
                          className="text-[10.5px] font-bold text-[#244032] bg-white border border-[#C9D6C6] hover:bg-[#EAF0E8] px-3 py-2 rounded-full whitespace-nowrap transition-colors"
                        >
                          Full Interactive Recipe
                        </button>
                      )}
                      <a
                        href={BABYBITES_JOIN_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 text-[10.5px] font-extrabold text-white bg-[#244032] hover:bg-[#192F24] px-4 py-2 rounded-full whitespace-nowrap shadow-xs transition-all"
                      >
                        <span>{prep.ctaLabel}</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ================================================================= */}
      {/* DAYS 3–7 LOCKED PREVIEW CARDS                                     */}
      {/* ================================================================= */}
      <section className="space-y-4">
        <div className="px-1">
          <h2 className="text-xl font-black text-[#24392C] tracking-tight">
            What&apos;s Waiting in Days 3 to 7?
          </h2>
          <p className="text-xs sm:text-sm text-[#636B65] mt-1">
            Peek at the locked half of Week 1 inside BabyBites, designed to keep flavors exciting
            while repeating smart pantry staples.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {lockedDaysTeaser.map((day) => (
            <div
              key={day.dayLabel}
              className="rounded-2xl bg-white border border-[#DCE5D9] p-4 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-black text-[#4E6B54]">{day.dayLabel}</span>
                  <Lock className="w-3.5 h-3.5 text-amber-600" />
                </div>
                <p className="text-[11px] font-bold text-[#24392C] mb-3">{day.subtitle}</p>

                <ul className="space-y-2">
                  {day.meals.map((m) => (
                    <li
                      key={`${day.dayLabel}-${m.slot}`}
                      className="rounded-xl bg-[#FBF8F3] border border-[#EFE9DD] px-2.5 py-2"
                    >
                      <div className="flex items-center justify-between text-[9.5px] font-extrabold uppercase tracking-wider text-[#6E7A70]">
                        <span>{m.slot}</span>
                        <span>{m.prep}</span>
                      </div>
                      <p className="text-[11.5px] font-bold text-[#2D312E] mt-0.5 leading-snug">
                        {m.name}
                      </p>
                      <p className="text-[10px] text-[#7A6B58] mt-0.5">{m.benefit}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={BABYBITES_JOIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3.5 inline-flex items-center justify-center gap-1.5 w-full text-[10.5px] font-extrabold text-[#244032] bg-[#EAF0E8] hover:bg-[#DCE6DA] px-3 py-2 rounded-full transition-colors"
              >
                <span>Unlock {day.dayLabel}</span>
                <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* FINAL CONVERSION SHOWCASE CARD                                    */}
      {/* ================================================================= */}
      <section className="pt-2">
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
              Stop guessing every single meal, mama.
            </h2>
            <p className="text-xs sm:text-sm text-[#4B5B52] mt-1.5 mb-4 max-w-lg mx-auto leading-relaxed">
              Unlock all 12 weekly meal plans, complete aisle-sorted shopping lists, 250+
              age-adapted baby recipes, and our warm moms community inside BabyBites today.
            </p>

            <a
              href={BABYBITES_JOIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto sm:min-w-[340px] bg-[#244032] hover:bg-[#1a3025] text-white font-bold uppercase tracking-wider text-xs sm:text-[13px] px-7 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all transform active:scale-[0.98]"
            >
              <span>Click Here to Unlock BabyBites</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WeeklyMealPlannerTab;
