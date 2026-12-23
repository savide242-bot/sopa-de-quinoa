import { useEffect, useState } from "react";
import salmonSpinachQuinoaImg from "@/assets/recipe-salmon-spinach-quinoa-soup.webp";
import babybitesAppShowcaseImg from "@/assets/babybites-app-showcase.jpg";
import WeeklyMealPlannerTab from "@/components/WeeklyMealPlannerTab";
import { BABYBITES_JOIN_URL } from "@/data/salmonWeeklyPlan";

import {
  Check,
  Clock,
  Sparkles,
  ShieldCheck,
  Flame,
  Snowflake,
  Users,
  ChefHat,
  Share2,
  Bookmark,
  Timer,
  HeartHandshake,
  Brain,
  Fish,
  Leaf,
  ArrowRight,
  ChevronDown,
  CalendarDays,
  BookOpen,
} from "lucide-react";

interface Step {
  title: string;
  time?: string;
  body: string;
  tip?: string;
}

const steps: Step[] = [
  {
    title: "Rinse Quinoa Thoroughly & Bone-Check Wild Salmon",
    time: "5 min",
    body: "Place 1/4 cup quinoa in a fine-mesh strainer and rinse under cool running water for 30 seconds to wash away its natural bitter coating (saponin). Finely chop 1 cup fresh baby spinach leaves. Gently sweep your fingertips across 150 g (5 oz) skinless wild salmon fillet to confirm zero stray pin bones remain, then cut into 1-inch chunks.",
    tip: "Pre-rinsing quinoa gives it a mild, delicate, slightly nutty sweetness that babies love from their very first spoonful.",
  },
  {
    title: "Warm Olive Oil & Soften Mild Aromatics",
    time: "2 min",
    body: "Warm 1 tbsp extra virgin olive oil (or unsalted grass-fed butter) in a small saucepan over medium-low heat. Add 1/4 tsp garlic powder and a tiny pinch of dried dill or thyme, stirring gently for 1 minute until softly fragrant without browning.",
    tip: "Healthy fats from olive oil help your baby absorb fat-soluble vitamins A, D, and K from the salmon and baby spinach.",
  },
  {
    title: "Simmer Quinoa Until Tender & Open",
    time: "12 min",
    body: "Stir in the rinsed quinoa and 1.5 cups no-salt-added vegetable broth (or filtered water). Bring to a gentle simmer, cover with a lid, and cook over medium-low heat for 12 minutes until the quinoa turns translucent, soft, and the tiny white spirals release.",
    tip: "Keeping the lid on traps steam so the quinoa plumps into a pillowy, easy-to-gum grain with zero dry crunch.",
  },
  {
    title: "Poach Wild Salmon & Wilt Baby Spinach",
    time: "5 min",
    body: "Nestle the bone-checked salmon cubes into the simmering quinoa broth. Cover and poach gently for 4 to 5 minutes until opaque pink and easily flaky with a fork. Stir in the finely chopped baby spinach during the final 2 minutes until bright green and tender.",
    tip: "Gentle poaching keeps salmon wonderfully buttery and delicate instead of tough or dry, making it perfect for velvety baby soups.",
  },
  {
    title: "Swirl Creamy Milk & Blend to Your Baby's Stage",
    time: "2 min",
    body: "Remove the saucepan from heat and pour in 1/3 cup full-fat unsweetened coconut milk (or whole milk). Use an immersion blender to puree completely smooth for 6+ months, or pulse 3 to 4 times for delicate soft quinoa pearls and tender salmon flakes for 9+ months.",
    tip: "Loosen with an extra tablespoon of warm water, breast milk, or formula whenever you want a lighter spoonable texture.",
  },
  {
    title: "Cool to Lukewarm & Do the Wrist Heat Test",
    time: "3 min",
    body: "Ladle into baby's bowl and rest 3 to 5 minutes, stirring well to release trapped heat beneath the creamy surface. Place a tiny drop on your inner wrist to ensure it feels comfortably lukewarm before serving on a soft silicone baby spoon.",
    tip: "Place a second pre-loaded baby spoon on the tray so your little one can explore dipping and self-feeding alongside you!",
  },
];

const baseIngredients = [
  {
    amount: 150,
    unit: "g",
    item: "skinless, boneless wild salmon fillet (approx. 5 oz, bone-checked & cubed)",
  },
  {
    amount: 1,
    unit: "cup",
    item: "fresh organic baby spinach leaves, finely chopped (tender stems removed)",
  },
  {
    amount: 0.25,
    unit: "cup",
    item: "white or tri-color quinoa, thoroughly rinsed in a fine-mesh strainer",
  },
  {
    amount: 1.5,
    unit: "cups",
    item: "no-salt-added vegetable broth or filtered water",
  },
  {
    amount: 0.33,
    unit: "cup",
    item: "full-fat unsweetened coconut milk or whole milk (for creamy texture)",
  },
  {
    amount: 1,
    unit: "tbsp",
    item: "extra virgin olive oil (or unsalted grass-fed butter)",
  },
  {
    amount: 0.25,
    unit: "tsp",
    item: "garlic powder + pinch of dried dill or thyme (zero added salt)",
  },
];

interface SalmonSpinachQuinoaSoupProps {
  initialTab?: "recipe" | "planner";
}

const SalmonSpinachQuinoaSoup = ({ initialTab = "recipe" }: SalmonSpinachQuinoaSoupProps) => {
  const [activeTab, setActiveTab] = useState<"recipe" | "planner">(initialTab);
  const [multiplier, setMultiplier] = useState<1 | 2>(1);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const switchTab = (tab: "recipe" | "planner") => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleCheck = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Salmon, Spinach & Quinoa Soup (6+ Months) + Week 1 Meal Plan",
          text: "Check out this creamy omega-3 & iron-rich Salmon, Spinach & Quinoa Soup plus a printable Week 1 baby meal planner!",
          url: window.location.href,
        });
      } catch {
        // user canceled share
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2D312E] antialiased pb-12 overflow-x-clip">
      {/* Top Banner Navigation with Dedicated Recipe / Weekly Meal Plan Tabs */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-amber-100/80 px-3 sm:px-5 py-2 shadow-xs">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-2">
          {/* Brand */}
          <button
            type="button"
            onClick={() => switchTab("recipe")}
            className="flex items-center gap-2 text-left flex-shrink-0"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-white shadow-xs">
              <ChefHat className="w-4 h-4" />
            </div>
            <div className="hidden sm:block">
              <span className="font-black text-xs tracking-tight text-amber-950 block leading-tight">
                BabyBites
              </span>
              <span className="text-[9.5px] text-muted-foreground block -mt-0.5">
                Pediatrician Guided
              </span>
            </div>
          </button>

          {/* Segmented Navbar Tabs */}
          <nav
            aria-label="Primary sections"
            className="flex items-center gap-1 bg-[#F1F5EF] p-1 rounded-full border border-[#DCE5D9]"
          >
            <button
              type="button"
              onClick={() => switchTab("recipe")}
              className={`inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] font-extrabold transition-all whitespace-nowrap ${
                activeTab === "recipe"
                  ? "bg-white text-[#244032] shadow-xs"
                  : "text-[#5D6B60] hover:text-[#244032]"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Recipe</span>
            </button>
            <button
              type="button"
              onClick={() => switchTab("planner")}
              className={`inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] font-extrabold transition-all whitespace-nowrap ${
                activeTab === "planner"
                  ? "bg-[#5D7A63] text-white shadow-xs"
                  : "text-[#5D6B60] hover:text-[#244032]"
              }`}
            >
              <CalendarDays className="w-3.5 h-3.5" />
              <span>Weekly Meal Plan</span>
            </button>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <button
              type="button"
              onClick={() => setSaved(!saved)}
              className={`p-1.5 rounded-full text-xs font-semibold flex items-center transition-all ${
                saved
                  ? "bg-amber-100 text-amber-700"
                  : "bg-gray-100 hover:bg-gray-200 text-gray-600"
              }`}
              title="Save recipe"
            >
              <Bookmark className={`w-3.5 h-3.5 ${saved ? "fill-amber-600" : ""}`} />
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="hidden sm:flex p-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 text-xs font-semibold items-center transition-all"
              title="Share recipe"
            >
              <Share2 className="w-3.5 h-3.5" />
            </button>
            <a
              href={BABYBITES_JOIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex bg-[#244032] hover:bg-[#1a3025] text-white text-[10.5px] font-bold px-3 py-1.5 rounded-full shadow-xs items-center gap-1 transition-all whitespace-nowrap"
            >
              <Sparkles className="w-3 h-3" />
              <span>BabyBites App</span>
            </a>
          </div>
        </div>
      </header>

      {activeTab === "planner" ? (
        <WeeklyMealPlannerTab onOpenRecipe={() => switchTab("recipe")} />
      ) : (
        <>
          {/* Hero Section */}
          <section className="relative max-w-2xl mx-auto">
            <div className="relative overflow-hidden sm:rounded-b-3xl shadow-sm">
              <img
                src={salmonSpinachQuinoaImg}
                alt="Creamy salmon, spinach and quinoa baby soup with delicate flakes of pink salmon, bright chopped baby spinach, and tender quinoa in a white ceramic bowl with a soft silicone spoon"
                width={900}
                height={1200}
                className="w-full h-[350px] sm:h-[440px] object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#FDFBF7] via-transparent to-black/20" />

              {/* Floating Badges */}
              <div className="absolute top-3 left-4 right-4 flex justify-between items-center">
                <span className="bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider text-amber-950 shadow-sm border border-amber-100 flex items-center gap-1">
                  <Fish className="w-3 h-3 text-amber-600" />
                  Omega-3 &amp; Iron Superfood
                </span>
                <span className="bg-[#244032] text-white px-3.5 py-1 rounded-full text-[10.5px] font-extrabold uppercase tracking-wider shadow-sm flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  6+ Months
                </span>
              </div>

              <div className="absolute bottom-2 left-4 right-4 flex items-center gap-2 flex-wrap">
                <span className="bg-amber-800/85 backdrop-blur-md text-white text-[9.5px] font-semibold px-2.5 py-0.5 rounded-md">
                  Velvety &amp; Creamy
                </span>
                <span className="bg-[#244032]/90 backdrop-blur-md text-white text-[9.5px] font-semibold px-2.5 py-0.5 rounded-md">
                  Complete Quinoa Protein
                </span>
                <span className="bg-stone-900/75 backdrop-blur-md text-white text-[9.5px] font-semibold px-2.5 py-0.5 rounded-md">
                  Zero Added Salt
                </span>
              </div>
            </div>

            {/* Title & Quick Stats Card */}
            <div className="px-4 pt-3 pb-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-black tracking-wider uppercase text-amber-800 bg-amber-100/80 px-2.5 py-0.5 rounded-full">
                  6+ Months First Spoon Meal &bull; One-Pot Iron Boost
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight leading-tight mb-1.5">
                Salmon, Spinach &amp; Quinoa Soup
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 mb-4 leading-relaxed">
                A cozy, velvety baby soup bringing together wild omega-3 salmon, iron-rich baby
                spinach, and pillowy rinsed quinoa simmered in creamy coconut or whole milk, with
                zero added salt and crafted to nourish developing brains and tummies from 6+ months.
              </p>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center mb-3">
                {[
                  { icon: Clock, label: "Prep Time", value: "10 min" },
                  { icon: Flame, label: "Cook Time", value: "18 min" },
                  {
                    icon: Users,
                    label: "Makes",
                    value: multiplier === 1 ? "4 Bowls" : "8 Bowls",
                  },
                  { icon: Snowflake, label: "Freezes", value: "3 Months" },
                ].map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="bg-white rounded-xl border border-amber-200/70 py-2.5 px-1 shadow-xs hover:border-amber-300 transition-colors"
                  >
                    <Icon className="w-4 h-4 mx-auto text-amber-600 mb-1" />
                    <p className="text-[9px] text-gray-500 font-semibold uppercase tracking-wider">
                      {label}
                    </p>
                    <p className="text-[11.5px] font-extrabold text-gray-900 mt-0.5">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Explicit Age Appropriateness Banner */}
              <div className="bg-emerald-50/80 border border-emerald-200 rounded-xl p-2.5 flex items-center gap-2.5 text-xs text-emerald-950">
                <span className="w-7 h-7 rounded-full bg-[#244032] text-white flex items-center justify-center font-black text-[10px] flex-shrink-0 shadow-2xs">
                  6m+
                </span>
                <p className="leading-snug">
                  <strong>Age Recommendation: 6+ Months &amp; Up.</strong> Ideal for babies starting
                  solids who sit upright with minimal support. Blend silky-smooth for 6 months, or
                  pulse lightly so tiny quinoa pearls build gentle chewing confidence!
                </p>
              </div>

              {/* Prominent Pointer to Separate Weekly Meal Plan Tab */}
              <button
                type="button"
                onClick={() => switchTab("planner")}
                className="mt-3 w-full group rounded-2xl bg-gradient-to-r from-[#5D7A63] to-[#3B5947] hover:from-[#4F6B55] hover:to-[#2D4738] text-white px-4 py-3.5 shadow-md flex items-center justify-between gap-3 text-left transition-all active:scale-[0.99]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
                    <CalendarDays className="w-5 h-5 text-amber-200" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.12em] text-amber-200">
                      New &bull; Printable PDF Inside
                    </p>
                    <p className="text-xs sm:text-sm font-extrabold leading-snug">
                      Access the Weekly Meal Plan Here (with Shopping List &amp; Prep Guide)
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </section>

          {/* Why it works / Health Benefits */}
          <section className="px-4 py-3 max-w-2xl mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
              {[
                {
                  icon: Brain,
                  label: "Brain & Focus",
                  desc: "Wild Salmon DHA",
                  color: "text-amber-700 bg-amber-50 border-amber-200/80",
                },
                {
                  icon: Leaf,
                  label: "Iron & Blood",
                  desc: "Tender Baby Spinach",
                  color: "text-emerald-700 bg-emerald-50 border-emerald-200/80",
                },
                {
                  icon: Sparkles,
                  label: "Complete Protein",
                  desc: "Fluffy Whole Quinoa",
                  color: "text-sky-700 bg-sky-50 border-sky-200/80",
                },
                {
                  icon: HeartHandshake,
                  label: "Happy Tummies",
                  desc: "Gentle Soluble Fiber",
                  color: "text-orange-700 bg-orange-50 border-orange-200/80",
                },
              ].map(({ icon: Icon, label, desc, color }) => (
                <div
                  key={label}
                  className={`p-2 rounded-xl border ${color} flex flex-col items-center justify-center`}
                >
                  <Icon className="w-4 h-4 mb-1" />
                  <p className="text-[10px] font-bold text-gray-800 leading-tight">
                    {label}
                  </p>
                  <p className="text-[8.5px] text-gray-500 font-medium">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Interactive Ingredients Section */}
          <section className="px-4 py-4 max-w-2xl mx-auto">
            <div className="flex items-center justify-between mb-2.5">
              <div>
                <h2 className="text-base font-extrabold text-gray-900 tracking-tight">
                  Ingredients
                </h2>
                <p className="text-[11px] text-muted-foreground">
                  Tap items to check off as you prepare
                </p>
              </div>

              {/* Batch Multiplier Toggle */}
              <div className="flex items-center gap-1 bg-amber-100/70 p-1 rounded-lg border border-amber-200 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setMultiplier(1)}
                  className={`px-2.5 py-1 rounded-md transition-all ${
                    multiplier === 1
                      ? "bg-amber-600 text-white shadow-2xs"
                      : "text-amber-800 hover:text-amber-950"
                  }`}
                >
                  1x (4 bowls)
                </button>
                <button
                  type="button"
                  onClick={() => setMultiplier(2)}
                  className={`px-2.5 py-1 rounded-md transition-all ${
                    multiplier === 2
                      ? "bg-amber-600 text-white shadow-2xs"
                      : "text-amber-800 hover:text-amber-950"
                  }`}
                >
                  2x (Freezer Batch)
                </button>
              </div>
            </div>

            {/* Ingredients List */}
            <div className="bg-white rounded-2xl border border-amber-200/70 p-3 shadow-xs divide-y divide-gray-100">
              {baseIngredients.map((item, idx) => {
                const isChecked = checkedItems[idx] || false;
                const scaledAmount = Number((item.amount * multiplier).toFixed(2));
                return (
                  <div
                    key={idx}
                    onClick={() => toggleCheck(idx)}
                    className="py-2.5 px-1.5 flex items-start gap-3 cursor-pointer group hover:bg-amber-50/40 rounded-lg transition-colors"
                  >
                    <div
                      className={`w-4 h-4 mt-0.5 rounded flex items-center justify-center transition-all ${
                        isChecked
                          ? "bg-amber-600 text-white"
                          : "border border-gray-300 group-hover:border-amber-400 bg-white"
                      }`}
                    >
                      {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>

                    <div className="flex-1 text-xs">
                      <span
                        className={`font-semibold ${
                          isChecked
                            ? "line-through text-gray-400"
                            : "text-gray-900"
                        }`}
                      >
                        {scaledAmount} {item.unit}
                      </span>{" "}
                      <span
                        className={`${
                          isChecked ? "line-through text-gray-400" : "text-gray-700"
                        }`}
                      >
                        {item.item}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Allergy & Dietary Swap Box */}
            <div className="mt-2.5 bg-amber-50 border border-amber-200 rounded-xl p-2.5 text-[11px] text-amber-900 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong>Allergen Guidance &amp; Easy Swaps:</strong>
                <span className="block text-amber-800/90 mt-0.5">
                  &bull; <strong>Dairy-free:</strong> Use full-fat canned coconut milk and extra
                  virgin olive oil for a lush, 100% dairy-free bowl.
                  <br />
                  &bull; <strong>Grain swap:</strong> Out of quinoa? Swap for white rice or soft
                  red lentils, adjusting simmer time by 2 to 3 minutes.
                  <br />
                  &bull; <strong>Allergen note:</strong> Finfish (salmon) is a top allergen: offer a
                  small spoonful earlier in the day for the first 2 to 3 exposures and observe.
                </span>
              </div>
            </div>
          </section>

          {/* ========================================================================= */}
          {/* STRATEGIC MID-PAGE CALLOUT CARD                                           */}
          {/* ========================================================================= */}
          <section className="px-4 py-4 max-w-2xl mx-auto">
            <a
              href="#babybites-app"
              className="block group rounded-2xl bg-[#FFF8EC] border-2 border-[#F39C12]/80 border-b-[4px] border-l-[4px] px-5 py-5 sm:px-7 sm:py-6 text-center shadow-sm hover:shadow-md transition-all"
            >
              <p className="text-[10.5px] sm:text-[11px] font-black uppercase tracking-[0.14em] text-[#9A5307] flex items-center justify-center gap-1.5 mb-1.5">
                <span>✨</span>
                <span>Special News for Moms</span>
                <span>✨</span>
              </p>

              <h3 className="text-lg sm:text-xl font-black text-[#8A4604] tracking-tight leading-snug mb-2">
                Mama, don&apos;t miss what&apos;s waiting at the end! 🧡
              </h3>

              <p className="text-xs sm:text-[13px] text-[#6E4720] leading-relaxed max-w-lg mx-auto">
                I&apos;ve created something special to make mealtimes with your little one easier!
                🥑 Keep scrolling after this recipe and{" "}
                <strong className="font-extrabold text-[#573411]">
                  tap the button at the bottom
                </strong>{" "}
                to discover my baby feeding app. 👶💚
              </p>

              <span className="mt-3 inline-flex items-center gap-1 text-[10.5px] font-extrabold text-[#9A5307] bg-amber-100/80 border border-amber-300/70 rounded-full px-3 py-1 group-hover:bg-amber-200/70 transition-colors">
                <span>See what&apos;s waiting below</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </span>
            </a>
          </section>

          {/* Step by Step Section */}
          <section className="px-4 py-3 max-w-2xl mx-auto">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="text-base font-extrabold text-gray-900 tracking-tight">
                  Step by Step Instructions
                </h2>
                <p className="text-[11px] text-muted-foreground">
                  Follow these simple steps for creamy, nutrient-dense baby soup
                </p>
              </div>
              <span className="text-[10px] font-bold text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <Timer className="w-3 h-3" />
                28 min total
              </span>
            </div>

            <ol className="space-y-3">
              {steps.map((step, i) => (
                <li
                  key={i}
                  className="bg-white border border-amber-100 rounded-2xl p-3.5 shadow-2xs hover:border-amber-300 transition-all"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-600 to-orange-500 text-white flex items-center justify-center text-[11px] font-black flex-shrink-0 shadow-xs mt-0.5">
                      {i + 1}
                    </span>

                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs sm:text-sm font-extrabold text-gray-900 leading-snug">
                          {step.title}
                        </p>
                        {step.time && (
                          <span className="text-[9.5px] font-semibold text-gray-400 bg-gray-50 px-2 py-0.5 rounded-md flex-shrink-0">
                            {step.time}
                          </span>
                        )}
                      </div>

                      <p className="text-[11.5px] text-gray-600 leading-relaxed mt-1">
                        {step.body}
                      </p>

                      {step.tip && (
                        <div className="mt-2 text-[10.5px] text-amber-950 bg-amber-50/80 border border-amber-200/70 rounded-lg p-2 flex items-start gap-1.5 leading-snug">
                          <span className="flex-shrink-0">💡</span>
                          <span>{step.tip}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Serving by Age & Texture Stage */}
          <section className="px-4 py-4 max-w-2xl mx-auto">
            <h2 className="text-base font-extrabold text-gray-900 tracking-tight mb-1">
              Serving by Age &amp; Texture Milestones
            </h2>
            <p className="text-[11px] text-muted-foreground mb-3">
              How to safely adapt consistency from smooth first spoonfuls through toddlerhood
            </p>

            <div className="space-y-2.5">
              {[
                {
                  age: "6–8 mo",
                  title: "Silky-Smooth Pre-Loaded Spoon",
                  badgeBg: "bg-[#244032]",
                  text: "Blend completely smooth until velvety. Dip a soft silicone baby spoon into the soup and hand it to your baby or rest it across the bowl edge to inspire independent self-feeding.",
                },
                {
                  age: "9–11 mo",
                  title: "Velvety Base with Soft Quinoa Pearls",
                  badgeBg: "bg-amber-600",
                  text: "Pulse just 3 to 4 times so tender quinoa specks and delicate salmon flakes stay suspended in the creamy broth, building confidence with gentle textured spoon meals.",
                },
                {
                  age: "12+ mo & Toddlers",
                  title: "Hearty Comfort Soup + Toast Dippers",
                  badgeBg: "bg-orange-600",
                  text: "Leave generous flakes of salmon, bright spinach flecks, and fluffy quinoa intact. Serve alongside lightly toasted whole-grain bread soldiers for cozy dipping!",
                },
              ].map((row) => (
                <div
                  key={row.age}
                  className="bg-white border border-amber-100/90 rounded-xl p-3 flex flex-col sm:flex-row sm:items-start gap-2 shadow-2xs"
                >
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span
                      className={`text-[10px] font-black text-white ${row.badgeBg} rounded-full px-2.5 py-0.5 tracking-wide`}
                    >
                      {row.age}
                    </span>
                    <span className="text-xs font-bold text-gray-800 sm:hidden">
                      {row.title}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-gray-800 hidden sm:block mb-0.5">
                      {row.title}
                    </p>
                    <p className="text-[11px] text-gray-600 leading-snug">
                      {row.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Safety Note */}
            <div className="mt-3 bg-white border border-emerald-200 rounded-xl p-3 text-[11px] text-gray-700 flex gap-2.5 shadow-2xs items-start">
              <div className="w-5 h-5 rounded-full bg-[#244032] text-white flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">
                ✓
              </div>
              <div>
                <strong className="text-gray-900 block font-bold mb-0.5">
                  6+ Months Safety Check: Bone Sweep, Quinoa Rinse &amp; Wrist Heat Test
                </strong>
                Always run your fingertips over the salmon before cooking to ensure zero pin bones
                remain, and rinse quinoa thoroughly to remove bitterness. Stir well after reheating
                and test a drop on your inner wrist before feeding.
              </div>
            </div>
          </section>

          {/* Freezing & Reheating Storage Guide */}
          <section className="px-4 py-3 max-w-2xl mx-auto">
            <h2 className="text-base font-extrabold text-gray-900 tracking-tight mb-2">
              Freezing &amp; Quick Reheating
            </h2>
            <div className="bg-white rounded-2xl border border-amber-200/80 p-3.5 space-y-2.5 shadow-2xs">
              {[
                {
                  title: "Fridge Storage",
                  text: "Store cooled soup in an airtight glass jar or baby food container in the refrigerator for up to 2 days (perfect for Day 2 Dinner in our Weekly Meal Plan!).",
                },
                {
                  title: "Portion & Freeze for Meal Prep",
                  text: "Spoon cooled soup into silicone freezer trays (2 to 4 oz cubes) and freeze 3 hours until firm, then transfer to a labeled bag for up to 3 months.",
                },
                {
                  title: "Gentle Reheat in 3 Minutes",
                  text: "Warm frozen or chilled cubes in a small saucepan over low heat with 1 to 2 tbsp warm water or milk to restore its silky texture. Stir and cool to lukewarm before serving.",
                },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs">
                  <Snowflake className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-gray-900">{item.title}:</strong>{" "}
                    <span className="text-gray-600">{item.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Secondary Indicator Card to Open Weekly Meal Plan Tab */}
          <section className="px-4 pt-4 max-w-2xl mx-auto">
            <div className="rounded-3xl bg-[#EAF0E8] border border-[#C9D8C5] p-5 text-center shadow-xs">
              <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#4E6B54] mb-1">
                Plan Your Baby&apos;s Whole Week
              </p>
              <h2 className="text-lg sm:text-xl font-black text-[#24392C] leading-snug">
                See How This Soup Fits Into a Full Week 1 Meal Plan
              </h2>
              <p className="text-xs text-[#546257] mt-1.5 max-w-md mx-auto leading-relaxed">
                Open the dedicated <strong>Weekly Meal Plan</strong> tab to view our printable Week
                1 table (2 full days + 2–3 daily meals), download the 7-page magazine PDF, and
                follow the shopping list &amp; step-by-step prep guides!
              </p>
              <button
                type="button"
                onClick={() => switchTab("planner")}
                className="mt-4 inline-flex items-center justify-center gap-2 bg-[#5D7A63] hover:bg-[#49634E] text-white font-extrabold uppercase tracking-wider text-xs px-6 py-3 rounded-full shadow-sm transition-all active:scale-[0.98]"
              >
                <CalendarDays className="w-4 h-4" />
                <span>Open Weekly Meal Plan Tab</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>

          {/* ========================================================================= */}
          {/* BABYBITES APP SHOWCASE CARD                                               */}
          {/* ========================================================================= */}
          <section id="babybites-app" className="px-4 py-8 max-w-2xl mx-auto">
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
                  Loved this recipe?
                </h2>
                <p className="text-xs sm:text-sm text-[#4B5B52] mt-1 mb-4 max-w-md mx-auto leading-relaxed">
                  Tap below to unlock 250+ baby recipes, complete weekly meal plans, and our
                  exclusive moms community.
                </p>

                <a
                  href={BABYBITES_JOIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto sm:min-w-[340px] bg-[#244032] hover:bg-[#1a3025] text-white font-bold uppercase tracking-wider text-xs sm:text-[13px] px-7 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all transform active:scale-[0.98]"
                >
                  <span>Click Here to Discover the App</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Footer */}
      <footer className="px-4 py-8 text-center border-t border-amber-100/60 mt-4">
        <div className="w-8 h-8 mx-auto mb-2 rounded-full bg-amber-100 flex items-center justify-center text-amber-800">
          <ChefHat className="w-4 h-4" />
        </div>
        <p className="text-xs font-semibold text-gray-700">BabyBites</p>
        <p className="text-[11px] text-gray-400 mt-0.5 leading-relaxed">
          Nourishing tiny bodies with whole, joyful foods. 🥣🐟
        </p>
      </footer>
    </div>
  );
};

export default SalmonSpinachQuinoaSoup;
