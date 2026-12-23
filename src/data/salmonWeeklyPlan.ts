export const BABYBITES_JOIN_URL = "https://join.babybites.space/";

export interface MealCell {
  title: string;
  locked?: boolean;
  highlight?: boolean;
  sublabel?: string;
}

export interface PlannerRow {
  day: string;
  shortDay: string;
  breakfast: MealCell;
  lunch: MealCell;
  dinner: MealCell;
  snack: MealCell;
}

export interface RecipeShoppingPreview {
  id: string;
  dayMeal: string;
  recipeName: string;
  category: string;
  visibleItems: string[];
  lockedItems: string[];
  persuasionNote: string;
}

export interface PrepRecipeEntry {
  id: string;
  dayLabel: string;
  mealLabel: string;
  recipeName: string;
  age: string;
  prepTime: string;
  cookTime: string;
  textureNote: string;
  access: "full" | "featured" | "partial" | "teaser" | "reheat";
  summary: string;
  visibleIngredients: string[];
  lockedIngredientCount?: number;
  visibleSteps: { title: string; detail: string }[];
  lockedStepCount?: number;
  lockedReason?: string;
  ctaLabel: string;
  servingTip?: string;
  storageTip?: string;
}

export interface LockedDayTeaser {
  dayLabel: string;
  subtitle: string;
  meals: { slot: string; name: string; prep: string; benefit: string }[];
}

export const weeklyPlanRows: PlannerRow[] = [
  {
    day: "Monday",
    shortDay: "Day 1",
    breakfast: { title: "Banana Oat Porridge" },
    lunch: {
      title: "Salmon, Spinach & Quinoa Soup",
      highlight: true,
      sublabel: "Featured Recipe",
    },
    dinner: { title: "Sweet Potato & Carrot Mash" },
    snack: { title: "Unlock Snack", locked: true },
  },
  {
    day: "Tuesday",
    shortDay: "Day 2",
    breakfast: { title: "Oat Porridge with Pear" },
    lunch: { title: "Avocado & Pea Mash" },
    dinner: {
      title: "Salmon, Spinach & Quinoa Soup",
      sublabel: "Batch Leftover",
    },
    snack: { title: "Steamed Apple Sticks" },
  },
  {
    day: "Wednesday",
    shortDay: "Day 3",
    breakfast: { title: "Pear & Cinnamon Oat Mash" },
    lunch: { title: "Unlock Lunch", locked: true },
    dinner: { title: "Unlock Dinner", locked: true },
    snack: { title: "Unlock Snack", locked: true },
  },
  {
    day: "Thursday",
    shortDay: "Day 4",
    breakfast: { title: "Unlock Breakfast", locked: true },
    lunch: { title: "Unlock Lunch", locked: true },
    dinner: {
      title: "Salmon, Spinach & Quinoa Soup",
      sublabel: "Freezer Cube",
    },
    snack: { title: "Unlock Snack", locked: true },
  },
  {
    day: "Friday",
    shortDay: "Day 5",
    breakfast: { title: "Unlock Breakfast", locked: true },
    lunch: { title: "Unlock Lunch", locked: true },
    dinner: { title: "Unlock Dinner", locked: true },
    snack: { title: "Unlock Snack", locked: true },
  },
  {
    day: "Saturday",
    shortDay: "Day 6",
    breakfast: { title: "Unlock Breakfast", locked: true },
    lunch: { title: "Soft Lentil & Carrot Mash" },
    dinner: { title: "Unlock Dinner", locked: true },
    snack: { title: "Unlock Snack", locked: true },
  },
  {
    day: "Sunday",
    shortDay: "Day 7",
    breakfast: { title: "Unlock Breakfast", locked: true },
    lunch: { title: "Unlock Lunch", locked: true },
    dinner: { title: "Unlock Dinner", locked: true },
    snack: { title: "Unlock Snack", locked: true },
  },
];

export const shoppingByRecipe: RecipeShoppingPreview[] = [
  {
    id: "shop-salmon-soup",
    dayMeal: "Day 1 Lunch • Day 2 & 4 Batch",
    recipeName: "Salmon, Spinach & Quinoa Soup",
    category: "Core Protein & Greens",
    visibleItems: [
      "Wild skinless salmon fillet (bone-checked)",
      "Fresh organic baby spinach leaves",
      "White or tri-color quinoa (rinsed well)",
      "No-salt-added vegetable broth",
    ],
    lockedItems: [
      "Exact creaminess booster & healthy fat ratio",
      "Baby-safe aromatic veggie base for natural sweetness",
      "Gentle iron-absorption pairing ingredient",
    ],
    persuasionNote:
      "See the complete measured list on the Recipe tab, or unlock smart portion scaling in BabyBites.",
  },
  {
    id: "shop-banana-oats",
    dayMeal: "Day 1 Breakfast",
    recipeName: "Banana Oat Porridge",
    category: "Morning Grains & Fruit",
    visibleItems: [
      "1 ripe spotted banana",
      "3 tbsp rolled oats (quick or old-fashioned)",
    ],
    lockedItems: [
      "Optional iron-fortifying seed booster",
      "Exact cooking liquid & milk swap chart",
      "Zero-sugar warm spice pairing",
    ],
    persuasionNote:
      "BabyBites pairs breakfast iron boosters with fruits that double absorption naturally.",
  },
  {
    id: "shop-sweet-potato",
    dayMeal: "Day 1 Dinner",
    recipeName: "Sweet Potato & Carrot Mash",
    category: "Root Veggies",
    visibleItems: [
      "1 medium sweet potato",
      "1 tender orange carrot",
    ],
    lockedItems: [
      "Vitamin A absorption fat amount",
      "Gentle herb finish (zero salt needed)",
      "Freezer cube yield guide for 3 meals",
    ],
    persuasionNote:
      "Never guess how many veggies to buy again: BabyBites totals your exact weekly quantities.",
  },
  {
    id: "shop-pear-oats",
    dayMeal: "Day 2 Breakfast",
    recipeName: "Oat Porridge with Pear",
    category: "Gentle Digestion",
    visibleItems: [
      "1 soft ripe Bartlett pear",
      "Rolled oats (shared from Day 1)",
    ],
    lockedItems: [
      "Whole milk or dairy-free calcium swap",
      "Digestive comfort add-in for 6+ months",
    ],
    persuasionNote:
      "Notice how BabyBites reuses oats across multiple days so nothing goes to waste!",
  },
  {
    id: "shop-avocado-pea",
    dayMeal: "Day 2 Lunch",
    recipeName: "Avocado & Pea Mash",
    category: "Healthy Fats & Fiber",
    visibleItems: [
      "1/2 ripe Hass avocado",
    ],
    lockedItems: [
      "Exact pea-to-avocado smoothing ratio",
      "Fresh citrus trick to prevent browning",
      "Texture modifier for 6m vs 9m stages",
    ],
    persuasionNote:
      "Unlock the exact ratios and anti-browning prep trick inside BabyBites.",
  },
];

export const lockedGroceryAisles = [
  { aisle: "Produce & Fresh Herbs (Days 3–7)", count: "9 items locked" },
  { aisle: "Iron-Rich Proteins & Fish (Days 3–7)", count: "4 items locked" },
  { aisle: "Baby-Safe Pantry & Healthy Fats", count: "5 items locked" },
  { aisle: "Whole Grains & Quick Snacks", count: "6 items locked" },
];

export const dailyPreparations: PrepRecipeEntry[] = [
  {
    id: "prep-day1-breakfast",
    dayLabel: "Day 1 • Monday",
    mealLabel: "Breakfast",
    recipeName: "Banana Oat Porridge",
    age: "6+ Months",
    prepTime: "3 min",
    cookTime: "8 min",
    textureNote: "Silky-soft mash with tiny tender oat flecks",
    access: "full",
    summary:
      "A naturally sweet, comforting morning bowl that keeps tiny tummies full and energized with gentle soluble fiber and slow-release oats.",
    visibleIngredients: [
      "3 tbsp rolled oats (pulsed briefly in a dry blender for smoother 6m texture)",
      "1/2 ripe spotted banana, finely mashed",
      "1/2 cup filtered water",
      "2 tbsp whole milk, breast milk, or formula",
    ],
    visibleSteps: [
      {
        title: "Simmer the Oats Gently",
        detail:
          "Place the rolled oats and water in a small saucepan over medium-low heat. Bring to a gentle simmer and cook for 5 to 6 minutes, stirring often so the oats turn soft and creamy without sticking.",
      },
      {
        title: "Loosen with Warm Milk",
        detail:
          "Reduce heat to low and stir in the milk. Cook 1 minute more until the porridge reaches a glossy, spoon-coating consistency.",
      },
      {
        title: "Fold in Mashed Banana & Cool",
        detail:
          "Remove from heat and fold in the finely mashed ripe banana. Stir thoroughly to sweeten naturally without added sugar, then cool to lukewarm before offering on a pre-loaded silicone spoon.",
      },
    ],
    servingTip:
      "Offer on a soft silicone baby spoon and leave a tiny bowl edge steady for happy self-feeding practice.",
    storageTip:
      "Best enjoyed fresh; keep leftovers covered in the fridge up to 24 hours and thin with warm milk when reheating.",
    ctaLabel: "Unlock 45+ Quick 5-Minute Baby Breakfasts",
  },
  {
    id: "prep-day1-lunch",
    dayLabel: "Day 1 • Monday",
    mealLabel: "Lunch",
    recipeName: "Salmon, Spinach & Quinoa Soup",
    age: "6+ Months",
    prepTime: "10 min",
    cookTime: "18 min",
    textureNote: "Velvety creamy soup (smooth for 6m, flaky soft quinoa for 9m+)",
    access: "featured",
    summary:
      "The star of Week 1! Wild omega-3 salmon, iron-rich baby spinach, and soft rinsed quinoa simmered into a cozy, nutrient-dense soup you can batch-freeze for Days 2 and 4.",
    visibleIngredients: [
      "150 g (5 oz) skinless wild salmon fillet, bone-checked",
      "1 cup fresh baby spinach leaves, finely chopped",
      "1/4 cup quinoa, thoroughly rinsed in a fine mesh strainer",
      "1.5 cups no-salt-added vegetable broth or filtered water",
      "1/3 cup full-fat unsweetened coconut milk or whole milk",
    ],
    visibleSteps: [
      {
        title: "Rinse Quinoa & Cook Until Tender",
        detail:
          "Rinse quinoa thoroughly under cool water to remove its natural bitter coating. Simmer in broth for 12 minutes until the little spirals open and turn soft and plump.",
      },
      {
        title: "Poach Wild Salmon & Wilt Baby Spinach",
        detail:
          "Slide bone-checked salmon cubes into the gentle simmer for 4 to 5 minutes until opaque pink and flaky. Stir in finely chopped baby spinach during the final 2 minutes until bright green and tender.",
      },
      {
        title: "Swirl Creamy Milk & Blend to Your Baby's Stage",
        detail:
          "Remove from heat, swirl in coconut or whole milk, and blend smooth for 6 to 8 months or pulse gently for a delicate spoonable texture at 9+ months. Cool completely to lukewarm before serving.",
      },
    ],
    servingTip:
      "Always sweep fingertips across raw salmon before cooking to confirm zero pin bones remain, and test temperature on your inner wrist.",
    storageTip:
      "Portion extra into 3 oz silicone freezer cubes so Day 2 Dinner and Day 4 Dinner are ready in under 3 minutes!",
    ctaLabel: "Get 250+ Iron & Omega-3 Baby Meals in BabyBites",
  },
  {
    id: "prep-day1-dinner",
    dayLabel: "Day 1 • Monday",
    mealLabel: "Dinner",
    recipeName: "Sweet Potato & Carrot Mash",
    age: "6+ Months",
    prepTime: "5 min",
    cookTime: "15 min",
    textureNote: "Silky, naturally sweet orange mash",
    access: "partial",
    summary:
      "A soothing, Vitamin A-packed evening meal designed to settle gently on developing tummies before bedtime.",
    visibleIngredients: [
      "1 medium sweet potato, peeled and cut into 1/2-inch cubes",
      "1 medium carrot, peeled and sliced thin",
    ],
    lockedIngredientCount: 3,
    visibleSteps: [
      {
        title: "Steam Until Fork-Tender",
        detail:
          "Place diced sweet potato and sliced carrot in a steamer basket over gently boiling water. Cover tightly and steam for 12 to 15 minutes until a fork slides through with zero resistance.",
      },
      {
        title: "Reserve Warm Steam Water",
        detail:
          "Scoop out 3 tablespoons of the vitamin-rich steaming water before transferring the veggies to a warm bowl.",
      },
    ],
    lockedStepCount: 2,
    lockedReason:
      "Exact healthy fat pairing, stage-by-stage texture chart, and freezer reheating secret are unlocked inside BabyBites.",
    ctaLabel: "Unlock the Rest of Day 1 Dinner in BabyBites",
  },
  {
    id: "prep-day2-breakfast",
    dayLabel: "Day 2 • Tuesday",
    mealLabel: "Breakfast",
    recipeName: "Oat Porridge with Pear",
    age: "6+ Months",
    prepTime: "5 min",
    cookTime: "8 min",
    textureNote: "Gentle creamy mash with delicate sweet pear",
    access: "partial",
    summary:
      "A classic constipation-friendly breakfast pairing juicy ripe pear with warm comforting oats.",
    visibleIngredients: [
      "1 small ripe pear, peeled, cored, and finely diced",
      "3 tbsp rolled oats",
    ],
    lockedIngredientCount: 2,
    visibleSteps: [
      {
        title: "Soften the Oats First",
        detail:
          "Simmer oats in water over low heat for 5 minutes until creamy and softened.",
      },
    ],
    lockedStepCount: 3,
    lockedReason:
      "See the pear softening timing, gentle spice option, and calcium swap chart inside BabyBites.",
    ctaLabel: "Unlock Complete Day 2 Breakfast Steps",
  },
  {
    id: "prep-day2-lunch",
    dayLabel: "Day 2 • Tuesday",
    mealLabel: "Lunch",
    recipeName: "Avocado & Pea Mash",
    age: "6+ Months",
    prepTime: "6 min",
    cookTime: "4 min",
    textureNote: "Fluffy bright-green brain-healthy mash",
    access: "teaser",
    summary:
      "No-fuss healthy fats and sweet green peas blended into a velvety midday boost packed with folate and gentle fiber.",
    visibleIngredients: ["1/2 ripe Hass avocado"],
    lockedIngredientCount: 3,
    visibleSteps: [],
    lockedStepCount: 4,
    lockedReason:
      "Unlock the full pea-steaming method, exact smoothing ratio, and citrus anti-browning hack in BabyBites.",
    ctaLabel: "Unlock Day 2 Lunch Recipe Now",
  },
  {
    id: "prep-day2-dinner",
    dayLabel: "Day 2 • Tuesday",
    mealLabel: "Dinner",
    recipeName: "Salmon, Spinach & Quinoa Soup (Batch Leftover)",
    age: "6+ Months",
    prepTime: "1 min",
    cookTime: "3 min",
    textureNote: "Same velvety comforting texture from Monday's batch",
    access: "reheat",
    summary:
      "Cook once, serve joyfully twice! This is the exact smart meal-prep strategy inside BabyBites that cuts kitchen time in half.",
    visibleIngredients: ["Chilled Monday batch portion (3 to 4 oz)"],
    visibleSteps: [
      {
        title: "Warm Gently & Refresh Creaminess",
        detail:
          "Reheat in a small saucepan over low heat for 3 minutes, stirring in 1 tablespoon warm water or milk so it returns to its silky spoon-coating texture. Stir well and do the wrist heat test before serving.",
      },
    ],
    ctaLabel: "See How BabyBites Plans Your Leftovers Automatically",
  },
  {
    id: "prep-day2-snack",
    dayLabel: "Day 2 • Tuesday",
    mealLabel: "Snack",
    recipeName: "Steamed Soft Apple Sticks",
    age: "6+ Months",
    prepTime: "4 min",
    cookTime: "6 min",
    textureNote: "Squish-test soft finger food (never raw hard apple!)",
    access: "teaser",
    summary:
      "A gentle early finger food that builds confident palmar grasping and safe self-feeding skills.",
    visibleIngredients: ["1/2 sweet red apple, peeled & cored"],
    lockedIngredientCount: 1,
    visibleSteps: [],
    lockedStepCount: 3,
    lockedReason:
      "Includes exact safe cutting width, squish-test firmness check, and choking-prevention guidance inside BabyBites.",
    ctaLabel: "Unlock Safe BLW Snack & Cutting Guides",
  },
];

export const lockedDaysTeaser: LockedDayTeaser[] = [
  {
    dayLabel: "Day 3 • Wednesday",
    subtitle: "Gentle Iron & Green Veggie Boost",
    meals: [
      { slot: "Breakfast", name: "Pear & Cinnamon Oat Mash", prep: "8 min", benefit: "Fiber + gentle digestion" },
      { slot: "Lunch", name: "Locked Iron-Rich Puree", prep: "15 min", benefit: "Brain oxygen & growth" },
      { slot: "Dinner", name: "Locked Creamy Comfort Bowl", prep: "18 min", benefit: "Vitamin K + healthy fats" },
      { slot: "Snack", name: "Locked Soft Finger Food", prep: "5 min", benefit: "Grip motor skills" },
    ],
  },
  {
    dayLabel: "Day 4 • Thursday",
    subtitle: "Smart Freezer Rotation Day",
    meals: [
      { slot: "Breakfast", name: "Locked Protein Morning Bowl", prep: "7 min", benefit: "Choline + steady energy" },
      { slot: "Lunch", name: "Locked Colorful Veggie Trio", prep: "12 min", benefit: "Antioxidants + flavor" },
      { slot: "Dinner", name: "Salmon, Spinach & Quinoa Soup (Cube)", prep: "3 min", benefit: "Zero extra cooking!" },
      { slot: "Snack", name: "Locked Dairy-Free Bite", prep: "5 min", benefit: "Calcium & soft chew" },
    ],
  },
  {
    dayLabel: "Days 5–7 • Fri to Sun",
    subtitle: "Complete Weekend Rotation + Early Allergen Check",
    meals: [
      { slot: "Friday", name: "4 Balanced Meals + Safe Exposure Guide", prep: "15 min max", benefit: "Zero dinner stress" },
      { slot: "Saturday", name: "Soft Lentil & Carrot Mash + 3 Locked Meals", prep: "18 min max", benefit: "Family-friendly prep" },
      { slot: "Sunday", name: "Batch-Prep Roadmap for Week 2", prep: "45 min total", benefit: "Save 5+ hours weekly" },
    ],
  },
];
