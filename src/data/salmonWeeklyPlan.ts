export const BABYBITES_JOIN_URL = "https://join.babybites.space/";

export interface MealCell {
  title: string;
  reserved?: boolean;
  highlight?: boolean;
  sublabel?: string;
}

export interface PlannerRow {
  day: string;
  shortDay: string;
  fullDay?: boolean;
  breakfast: MealCell;
  lunch: MealCell;
  dinner: MealCell;
  snack: MealCell;
}

export interface RecipeShoppingGroup {
  id: string;
  dayMeal: string;
  recipeName: string;
  category: string;
  items: string[];
  bonusHint?: string;
}

export interface AisleShoppingGroup {
  aisle: string;
  items: string[];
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
  featured?: boolean;
  isReheat?: boolean;
  summary: string;
  ingredients: string[];
  steps: { title: string; detail: string }[];
  servingTip: string;
  storageTip: string;
}

export interface ReservedTeaser {
  dayLabel: string;
  slot: string;
  hint: string;
}

// 100% 6+ Months real food: pancakes, nourishing soups, soft BLW finger foods & family-style bites
// 2 FULL days (Monday & Tuesday — all 4 meals open)
// Wed & Thu: 3 meals open, 1 reserved
// Fri, Sat & Sun: 2 meals open, 2 reserved
// Total: 20 of 28 slots openly available
export const weeklyPlanRows: PlannerRow[] = [
  {
    day: "Monday",
    shortDay: "Day 1",
    fullDay: true,
    breakfast: { title: "Banana Oat Mini Pancakes", sublabel: "Pancakes" },
    lunch: {
      title: "Salmon, Spinach & Quinoa Soup",
      highlight: true,
      sublabel: "Featured Soup",
    },
    dinner: { title: "Soft Broccoli & Cheddar Tots", sublabel: "Finger Food" },
    snack: { title: "Steamed Soft Apple Spears", sublabel: "BLW Snack" },
  },
  {
    day: "Tuesday",
    shortDay: "Day 2",
    fullDay: true,
    breakfast: { title: "Egg & Spinach Mini Muffins", sublabel: "Finger Food" },
    lunch: { title: "Avocado Toast Strips", sublabel: "Finger Food" },
    dinner: {
      title: "Salmon, Spinach & Quinoa Soup",
      sublabel: "Soup Leftover",
    },
    snack: { title: "Greek Yogurt & Soft Pear", sublabel: "Snack" },
  },
  {
    day: "Wednesday",
    shortDay: "Day 3",
    breakfast: { title: "Pumpkin & Ricotta Pancakes", sublabel: "Pancakes" },
    lunch: { title: "Roasted Sweet Potato Wedges", sublabel: "Finger Food" },
    dinner: {
      title: "Salmon, Spinach & Quinoa Soup",
      sublabel: "Freezer Cube",
    },
    snack: { title: "In BabyBites", reserved: true },
  },
  {
    day: "Thursday",
    shortDay: "Day 4",
    breakfast: { title: "Scrambled Egg Strips & Berry", sublabel: "Finger Food" },
    lunch: { title: "Creamy Lentil & Carrot Soup", sublabel: "Soup" },
    dinner: { title: "Soft Zucchini & Cheese Fingers", sublabel: "Finger Food" },
    snack: { title: "In BabyBites", reserved: true },
  },
  {
    day: "Friday",
    shortDay: "Day 5",
    breakfast: { title: "Spinach & Banana Pancakes", sublabel: "Pancakes" },
    lunch: { title: "Baked Soft Cod Fingers", sublabel: "Finger Food" },
    dinner: { title: "In BabyBites", reserved: true },
    snack: { title: "In BabyBites", reserved: true },
  },
  {
    day: "Saturday",
    shortDay: "Day 6",
    breakfast: { title: "Banana Oat Mini Pancakes", sublabel: "Pancakes" },
    lunch: { title: "Turkey & Veggie Mini Meatballs", sublabel: "Finger Food" },
    dinner: { title: "In BabyBites", reserved: true },
    snack: { title: "In BabyBites", reserved: true },
  },
  {
    day: "Sunday",
    shortDay: "Day 7",
    breakfast: { title: "Oat & Blueberry Waffles", sublabel: "Finger Food" },
    lunch: { title: "Soft Penne with Tomato-Lentil", sublabel: "Real Meal" },
    dinner: { title: "In BabyBites", reserved: true },
    snack: { title: "In BabyBites", reserved: true },
  },
];

export const shoppingByRecipe: RecipeShoppingGroup[] = [
  {
    id: "shop-salmon-soup",
    dayMeal: "Mon Lunch • Tue & Wed Dinner",
    recipeName: "Salmon, Spinach & Quinoa Soup",
    category: "Featured Soup",
    items: [
      "150 g (5 oz) skinless wild salmon fillet",
      "1 cup fresh organic baby spinach leaves",
      "1/4 cup white or tri-color quinoa",
      "1.5 cups no-salt-added vegetable broth",
      "1/3 cup full-fat coconut milk or whole milk",
      "1 tbsp extra virgin olive oil & pinch of dill",
    ],
  },
  {
    id: "shop-mon-meals",
    dayMeal: "Day 1 • Pancakes, Tots & Snack",
    recipeName: "Monday Essentials",
    category: "Full Day Ready",
    items: [
      "2 ripe bananas (pancakes & Friday batch)",
      "1 cup rolled oats (blended into oat flour)",
      "1 cup fresh broccoli florets & 1/3 cup mild cheddar",
      "1 egg & 3 tbsp breadcrumbs (for soft tots)",
      "1 sweet red apple (steamed into soft spears)",
    ],
    bonusHint: "Includes safe 6m+ two-finger BLW cutting guide inside BabyBites.",
  },
  {
    id: "shop-tue-meals",
    dayMeal: "Day 2 • Muffins, Toast & Snack",
    recipeName: "Tuesday Essentials",
    category: "Full Day Ready",
    items: [
      "3 pasture-raised eggs (mini muffins & Thu strips)",
      "1/2 cup baby spinach (shared from salmon soup)",
      "1 slice whole-grain bread & 1/2 ripe avocado",
      "3 tbsp plain whole-milk Greek yogurt & 1 ripe pear",
    ],
    bonusHint: "Allergen exposure logs & dairy-free swaps inside BabyBites.",
  },
  {
    id: "shop-midweek",
    dayMeal: "Days 3–4 • Pancakes, Soup & Fingers",
    recipeName: "Wednesday & Thursday",
    category: "Real Variety",
    items: [
      "1/2 cup pure pumpkin puree & 1/2 cup ricotta cheese",
      "1 medium sweet potato & 1 medium zucchini",
      "1/4 cup red lentils & 1 medium carrot",
      "Small handful fresh blueberries (for Thu plate)",
    ],
  },
  {
    id: "shop-weekend",
    dayMeal: "Days 5–7 • Cod, Meatballs & Pasta",
    recipeName: "Weekend Family-Style Meals",
    category: "6+ Months BLW",
    items: [
      "150 g skinless cod fillet (baked fingers)",
      "150 g ground turkey & grated carrot/zucchini",
      "1/2 cup large penne pasta (rigatoni or fusilli)",
      "1/2 cup no-salt crushed tomato sauce",
    ],
    bonusHint: "Plus 8 reserved dinner/snack picks & Weeks 2–12 inside BabyBites.",
  },
];

export const aisleShoppingList: AisleShoppingGroup[] = [
  {
    aisle: "Vegetables & Fresh Herbs",
    items: [
      "Organic baby spinach (2 cups total)",
      "Broccoli florets (1 cup fresh)",
      "Sweet potato (1 medium)",
      "Carrots (2 medium)",
      "Zucchini (1 medium)",
      "Fresh dill & Ceylon cinnamon",
    ],
  },
  {
    aisle: "Fresh Fruits",
    items: [
      "Ripe spotted bananas (2–3)",
      "Sweet red apple (1)",
      "Ripe Bartlett pear (1)",
      "Hass avocado (1/2 ripe)",
      "Fresh blueberries (small handful)",
    ],
  },
  {
    aisle: "Proteins, Fish & Meat",
    items: [
      "Wild skinless salmon fillet (150 g)",
      "Skinless cod fillet (150 g)",
      "Lean ground turkey (150 g)",
      "Pasture-raised eggs (6 large)",
      "Dried red lentils (1/4 cup)",
    ],
  },
  {
    aisle: "Dairy & Creamy Bases",
    items: [
      "Whole-milk ricotta cheese (1/2 cup)",
      "Low-sodium shredded cheddar (1/2 cup)",
      "Plain whole-milk Greek yogurt (3 tbsp)",
      "Full-fat coconut milk or whole milk",
    ],
  },
  {
    aisle: "Grains, Pasta & Pantry",
    items: [
      "Quinoa (1/4 cup) & rolled oats (1.5 cups)",
      "Whole-grain toast bread (1–2 slices)",
      "Large penne or fusilli pasta (1/2 cup)",
      "No-salt veggie broth & crushed tomatoes",
      "Pure pumpkin puree (1/2 cup)",
      "Extra virgin olive oil & soft breadcrumbs",
    ],
  },
];

// Full real-food 6+ month recipes: Day 1 (all 4 meals), Day 2 (all 4 meals) + Days 3–7 highlights
export const dailyPreparations: PrepRecipeEntry[] = [
  // ---- DAY 1 (ALL 4 MEALS) ----
  {
    id: "mon-breakfast",
    dayLabel: "Day 1 • Monday",
    mealLabel: "Breakfast • Pancakes",
    recipeName: "Banana Oat Mini Pancakes",
    age: "6+ Months",
    prepTime: "4 min",
    cookTime: "8 min",
    textureNote: "Pillowy soft mini rounds easy for palmar grasp",
    summary:
      "Naturally sweet, egg-and-oat mini pancakes with zero added sugar—tender enough for toothless gums and ideal for little hands.",
    ingredients: [
      "1 ripe spotted banana, mashed smooth",
      "1 large pasture-raised egg",
      "1/3 cup rolled oats (ground fine into flour)",
      "Pinch of Ceylon cinnamon & 1 tsp unsalted butter",
    ],
    steps: [
      {
        title: "Whisk the Batter",
        detail:
          "Mash the banana until smooth, whisk in the egg, then fold in oat flour and cinnamon until glossy with no dry streaks.",
      },
      {
        title: "Cook Low & Slow",
        detail:
          "Warm butter in a non-stick skillet over medium-low heat. Drop 1.5 tbsp batter per mini pancake and cook 2 minutes per side until lightly golden and puffed.",
      },
      {
        title: "Cool & Serve Whole",
        detail: "Cool to lukewarm. Offer whole mini rounds or two wide strips for easy 6m+ scooping.",
      },
    ],
    servingTip: "Always run the squish test—pancakes should compress softly between two fingers.",
    storageTip: "Refrigerate up to 3 days or freeze between parchment squares up to 3 months.",
  },
  {
    id: "mon-lunch",
    dayLabel: "Day 1 • Monday",
    mealLabel: "Lunch • Featured Soup",
    recipeName: "Salmon, Spinach & Quinoa Soup",
    age: "6+ Months",
    prepTime: "10 min",
    cookTime: "18 min",
    textureNote: "Velvety creamy soup (smooth for 6m, soft quinoa pearls for 9m+)",
    featured: true,
    summary:
      "The centerpiece of Week 1! Wild omega-3 salmon, iron-rich baby spinach, and pillowy quinoa simmered in creamy milk—cook once and enjoy effortlessly on Tuesday and Wednesday dinners too.",
    ingredients: [
      "150 g (5 oz) skinless wild salmon fillet, bone-checked",
      "1 cup fresh baby spinach leaves, finely chopped",
      "1/4 cup quinoa, thoroughly rinsed",
      "1.5 cups no-salt-added vegetable broth or water",
      "1/3 cup full-fat unsweetened coconut milk or whole milk",
      "1 tbsp extra virgin olive oil & pinch of dill",
    ],
    steps: [
      {
        title: "Rinse Quinoa & Bone-Check Salmon",
        detail:
          "Rinse quinoa 30 seconds in a fine-mesh strainer. Sweep fingertips across raw salmon to confirm zero pin bones remain, then cut into 1-inch cubes.",
      },
      {
        title: "Simmer Quinoa Until Tender",
        detail:
          "Warm olive oil with a pinch of dill, add quinoa and broth, cover, and simmer 12 minutes until soft and translucent.",
      },
      {
        title: "Poach Salmon & Wilt Spinach",
        detail:
          "Add salmon cubes and cover 4 to 5 minutes until flaky opaque pink. Stir in finely chopped spinach during the final 2 minutes until bright green.",
      },
      {
        title: "Blend Creamy & Cool",
        detail:
          "Swirl in coconut or whole milk off the heat and blend to your baby's stage. Cool to lukewarm and test on your inner wrist before offering.",
      },
    ],
    servingTip: "Serve with a pre-loaded soft silicone spoon so baby can self-feed right alongside you.",
    storageTip: "Refrigerate Day 2's portion up to 48 hours and freeze Day 3's portion in 3 oz silicone cubes up to 3 months.",
  },
  {
    id: "mon-dinner",
    dayLabel: "Day 1 • Monday",
    mealLabel: "Dinner • Finger Food",
    recipeName: "Soft Broccoli & Cheddar Tots",
    age: "6+ Months",
    prepTime: "10 min",
    cookTime: "18 min",
    textureNote: "Tender baked logs that squish cleanly between gums",
    summary:
      "Savory, handheld green veggie tots loaded with calcium and Vitamin C—a fun real-food dinner babies love picking up.",
    ingredients: [
      "1 cup finely steamed broccoli florets (tender tops)",
      "1/3 cup finely grated low-sodium mild cheddar",
      "1 large egg & 3 tbsp soft breadcrumbs (or oat flour)",
      "Pinch of garlic powder (zero added salt)",
    ],
    steps: [
      {
        title: "Steam & Chop Fine",
        detail: "Steam broccoli 6 minutes until very soft, squeeze gently to remove excess water, and chop finely.",
      },
      {
        title: "Shape Into Mini Logs",
        detail:
          "Mix broccoli, cheddar, egg, breadcrumbs, and garlic powder. Shape into finger-sized logs (easier to grip than small balls at 6+ months).",
      },
      {
        title: "Bake Soft Golden",
        detail: "Bake at 190°C (375°F) on parchment for 16 to 18 minutes, flipping halfway. Cool before serving.",
      },
    ],
    servingTip: "Log shapes prevent rolling and help babies scoop comfortably with their full palm.",
    storageTip: "Fridge up to 3 days; freezes wonderfully up to 2 months.",
  },
  {
    id: "mon-snack",
    dayLabel: "Day 1 • Monday",
    mealLabel: "Snack • BLW Finger Food",
    recipeName: "Steamed Soft Apple Spears",
    age: "6+ Months",
    prepTime: "4 min",
    cookTime: "7 min",
    textureNote: "Squish-test soft spears (never raw hard apple)",
    summary: "Sweet, aromatic finger-food spears that build safe early chewing and confident grasping.",
    ingredients: [
      "1/2 sweet red apple, peeled, cored & cut into thick finger-width spears",
      "Pinch of Ceylon cinnamon",
    ],
    steps: [
      {
        title: "Cut Thick Spears",
        detail: "Peel completely and slice into thick spears roughly the width of two adult fingers.",
      },
      {
        title: "Steam Until Easily Squished",
        detail: "Steam 6 to 8 minutes until easily squishable between thumb and forefinger with zero snap.",
      },
    ],
    servingTip: "Cool fully until lukewarm and test firmness before handing to baby.",
    storageTip: "Keep chilled airtight up to 2 days.",
  },

  // ---- DAY 2 (ALL 4 MEALS) ----
  {
    id: "tue-breakfast",
    dayLabel: "Day 2 • Tuesday",
    mealLabel: "Breakfast • Finger Food",
    recipeName: "Egg & Spinach Mini Muffins",
    age: "6+ Months",
    prepTime: "5 min",
    cookTime: "15 min",
    textureNote: "Soft, spongy savory egg bites rich in choline & iron",
    summary:
      "Make-ahead protein-packed mini egg muffins with tender baby spinach—zero mess and effortless for busy mornings.",
    ingredients: [
      "2 large pasture-raised eggs",
      "1/4 cup fresh baby spinach, finely minced",
      "2 tbsp whole milk & 2 tbsp finely grated mild cheddar",
    ],
    steps: [
      {
        title: "Whisk & Fold Greens",
        detail: "Whisk eggs with milk, then stir in minced spinach and mild cheddar.",
      },
      {
        title: "Bake Soft",
        detail: "Pour into greased silicone mini muffin cups and bake at 180°C (350°F) for 13 to 15 minutes until gently set.",
      },
      {
        title: "Serve Quartered or in Strips",
        detail: "Cool fully and offer halved vertically for easy 6m+ gripping.",
      },
    ],
    servingTip: "Silicone muffin molds release cleanly with zero crisp tough edges.",
    storageTip: "Refrigerate up to 3 days or freeze up to 2 months.",
  },
  {
    id: "tue-lunch",
    dayLabel: "Day 2 • Tuesday",
    mealLabel: "Lunch • Finger Food",
    recipeName: "Avocado Toast Strips",
    age: "6+ Months",
    prepTime: "4 min",
    cookTime: "2 min",
    textureNote: "Lightly toasted bread fingers smeared with creamy healthy fat",
    summary:
      "A classic Baby-Led Weaning favorite delivering brain-building fats on easy-to-hold whole-grain strips.",
    ingredients: [
      "1 slice whole-grain bread, lightly toasted",
      "1/2 ripe Hass avocado, mashed gently",
      "Tiny sprinkle of hemp hearts (optional, for grip & iron)",
    ],
    steps: [
      {
        title: "Lightly Toast & Cut",
        detail: "Toast bread until just firm (not hard or crunchy) and cut into two-finger-wide strips.",
      },
      {
        title: "Spread Avocado",
        detail: "Spread a thin layer of mashed avocado over each strip and press on a pinch of hemp hearts.",
      },
    ],
    servingTip: "Offer two strips at a time so baby can chew one while holding the other.",
    storageTip: "Serve immediately for the best texture.",
  },
  {
    id: "tue-dinner",
    dayLabel: "Day 2 • Tuesday",
    mealLabel: "Dinner • Soup Leftover",
    recipeName: "Salmon, Spinach & Quinoa Soup (Batch Leftover)",
    age: "6+ Months",
    prepTime: "1 min",
    cookTime: "3 min",
    textureNote: "Same velvety comforting bowl from Monday's batch",
    isReheat: true,
    summary:
      "Cook once, serve joyfully twice! Warm a single fridge portion for an instant omega-3 dinner with zero extra dishes.",
    ingredients: ["3 to 4 oz chilled soup from Monday's batch", "1 tbsp warm water or milk"],
    steps: [
      {
        title: "Warm Gently",
        detail:
          "Simmer on low heat 3 minutes with 1 tbsp warm water or milk until silky. Stir well and wrist-test before serving.",
      },
    ],
    servingTip: "Serve alongside a soft strip of lightly toasted bread for cozy dipping.",
    storageTip: "Use chilled batch leftovers within 48 hours of cooking.",
  },
  {
    id: "tue-snack",
    dayLabel: "Day 2 • Tuesday",
    mealLabel: "Snack • Real Bowl",
    recipeName: "Greek Yogurt & Soft Pear Spears",
    age: "6+ Months",
    prepTime: "3 min",
    cookTime: "0 min",
    textureNote: "Creamy calcium-rich dip paired with juicy ripe pear",
    summary:
      "Probiotic whole-milk Greek yogurt served beside soft peeled pear spears so baby practices dipping and self-feeding.",
    ingredients: [
      "3 tbsp plain unsweetened whole-milk Greek yogurt",
      "1/2 very ripe soft Bartlett pear, peeled & cut in spears",
    ],
    steps: [
      {
        title: "Prepare Soft Pear",
        detail: "Peel and slice ripe pear into thick spears (steam 3 minutes if slightly firm).",
      },
      {
        title: "Serve Side by Side",
        detail: "Offer pear spears next to a shallow bowl of thick yogurt with a pre-loaded silicone spoon.",
      },
    ],
    servingTip: "Roll slippery pear spears in a dusting of ground oats for effortless baby grip.",
    storageTip: "Best enjoyed fresh within 1 day.",
  },

  // ---- DAYS 3–7 REAL FOOD HIGHLIGHTS ----
  {
    id: "wed-breakfast",
    dayLabel: "Day 3 • Wednesday",
    mealLabel: "Breakfast • Pancakes",
    recipeName: "Pumpkin & Ricotta Mini Pancakes",
    age: "6+ Months",
    prepTime: "5 min",
    cookTime: "10 min",
    textureNote: "Ultra-moist, fluffy Vitamin A pancakes",
    summary: "Velvety whole-milk ricotta keeps these golden pumpkin mini pancakes pillowy and easy to gum.",
    ingredients: [
      "1/2 cup pure pumpkin puree & 1/2 cup ricotta cheese",
      "1 egg, 1/3 cup oat flour & 1/2 tsp baking powder",
      "Pinch of Ceylon cinnamon & unsalted butter for pan",
    ],
    steps: [
      {
        title: "Mix & Rest",
        detail: "Whisk wet ingredients smooth, fold in oat flour, baking powder, and cinnamon, and rest 2 minutes.",
      },
      {
        title: "Cook Mini Rounds",
        detail: "Cook 1.5 tbsp dollops over medium-low heat 2 to 3 minutes per side until puffed and golden.",
      },
    ],
    servingTip: "Serve whole mini rounds for palmar grasp at 6+ months.",
    storageTip: "Freeze flat up to 3 months for instant mornings.",
  },
  {
    id: "wed-lunch",
    dayLabel: "Day 3 • Wednesday",
    mealLabel: "Lunch • Finger Food",
    recipeName: "Roasted Soft Sweet Potato Wedges",
    age: "6+ Months",
    prepTime: "5 min",
    cookTime: "25 min",
    textureNote: "Caramelized soft finger wedges",
    summary: "Oven-roasted sweet potato spears tossed in olive oil—one of the very best starter BLW finger foods.",
    ingredients: [
      "1 medium sweet potato, peeled & cut into thick wedges",
      "1 tbsp extra virgin olive oil & pinch of thyme",
    ],
    steps: [
      {
        title: "Roast Until Tender",
        detail: "Toss wedges with olive oil and thyme. Roast at 200°C (400°F) for 22 to 25 minutes until completely fork-soft.",
      },
      {
        title: "Cool Before Serving",
        detail: "Let cool until comfortably warm inside and pass the squish test.",
      },
    ],
    servingTip: "Avoid thick crispy edges—flip halfway for even tenderness.",
    storageTip: "Refrigerate up to 3 days.",
  },
  {
    id: "thu-lunch",
    dayLabel: "Day 4 • Thursday",
    mealLabel: "Lunch • Soup",
    recipeName: "Creamy Lentil & Carrot Soup",
    age: "6+ Months",
    prepTime: "6 min",
    cookTime: "18 min",
    textureNote: "Hearty velvety soup rich in plant iron",
    summary: "Sweet tender carrots and red lentils simmered into a bright orange soup babies devour with toast dippers.",
    ingredients: [
      "1/4 cup red lentils, rinsed well",
      "1 medium carrot, chopped & 1 cup no-salt broth",
      "1 tbsp olive oil & 2 tbsp full-fat coconut milk",
    ],
    steps: [
      {
        title: "Simmer Tender",
        detail: "Simmer lentils, carrot, and broth 15 to 18 minutes until soft and creamy.",
      },
      {
        title: "Swirl & Blend",
        detail: "Blend with olive oil and coconut milk to a thick, spoon-clinging soup.",
      },
    ],
    servingTip: "Serve thick so babies can scoop it easily with a pre-loaded silicone spoon.",
    storageTip: "Freezes smoothly up to 3 months.",
  },
  {
    id: "fri-lunch",
    dayLabel: "Day 5 • Friday",
    mealLabel: "Lunch • Finger Food",
    recipeName: "Baked Soft Cod Fingers",
    age: "6+ Months",
    prepTime: "8 min",
    cookTime: "14 min",
    textureNote: "Delicate flaky white fish in soft golden coat",
    summary: "Mild, boneless cod baked into two-finger strips that flake effortlessly between baby gums.",
    ingredients: [
      "150 g skinless boneless cod fillet, cut in thick strips",
      "1 egg (beaten) & 1/3 cup finely ground oats or breadcrumbs",
      "Pinch of mild paprika & drizzle of olive oil",
    ],
    steps: [
      {
        title: "Coat Gently",
        detail: "Sweep fish for bones, dip strips in beaten egg, then press lightly into oat crumbs.",
      },
      {
        title: "Bake Flaky",
        detail: "Drizzle with olive oil and bake at 190°C (375°F) for 12 to 14 minutes until opaque and flaky.",
      },
    ],
    servingTip: "Always serve white fish slightly cooled and gently tested for any pin bones.",
    storageTip: "Best fresh or chilled up to 24 hours.",
  },
  {
    id: "sat-lunch",
    dayLabel: "Day 6 • Saturday",
    mealLabel: "Lunch • Finger Food",
    recipeName: "Turkey & Veggie Mini Meatballs",
    age: "6+ Months",
    prepTime: "10 min",
    cookTime: "18 min",
    textureNote: "Juicy baked soft veggie-packed meatballs",
    summary: "Hidden grated carrot and zucchini keep these savory turkey meatballs moist, tender, and iron-rich.",
    ingredients: [
      "150 g lean ground turkey",
      "2 tbsp finely grated zucchini & 2 tbsp grated carrot",
      "1 tbsp oat flour & pinch of dried oregano",
    ],
    steps: [
      {
        title: "Mix & Shape",
        detail: "Squeeze excess moisture from grated zucchini, mix with turkey, carrot, oat flour, and oregano, and shape into soft ovals.",
      },
      {
        title: "Bake Moist",
        detail: "Bake at 190°C (375°F) for 16 to 18 minutes until cooked through and juicy. Serve halved lengthwise.",
      },
    ],
    servingTip: "Offer juicy oval strips or mashed slightly with soft tomato sauce.",
    storageTip: "Freeze cooked meatballs up to 3 months.",
  },
  {
    id: "sun-lunch",
    dayLabel: "Day 7 • Sunday",
    mealLabel: "Lunch • Real Meal",
    recipeName: "Soft Penne with Tomato-Lentil Sauce",
    age: "6+ Months",
    prepTime: "5 min",
    cookTime: "15 min",
    textureNote: "Overcooked soft large pasta shapes easy to hold",
    summary: "Real family pasta adapted for tiny hands using large penne simmered extra-tender in iron-rich tomato-lentil sauce.",
    ingredients: [
      "1/2 cup large penne or fusilli pasta",
      "1/2 cup no-salt crushed tomato sauce",
      "2 tbsp cooked red lentils & 1 tsp olive oil",
    ],
    steps: [
      {
        title: "Boil Extra Tender",
        detail: "Cook large pasta 2 to 3 minutes past package directions so it squishes easily between fingers.",
      },
      {
        title: "Toss in Rich Sauce",
        detail: "Blend crushed tomatoes with soft lentils and olive oil, toss warm pasta gently, and cool.",
      },
    ],
    servingTip: "Large ridged shapes like penne or rigatoni are easiest for 6m+ hands to hold.",
    storageTip: "Refrigerate up to 2 days.",
  },
];

export const reservedSlotsNote: ReservedTeaser[] = [
  { dayLabel: "Wednesday", slot: "Snack", hint: "No-bake oat & banana energy finger" },
  { dayLabel: "Thursday", slot: "Snack", hint: "Soft cucumber ribbons & creamy hummus" },
  { dayLabel: "Friday", slot: "Dinner & Snack", hint: "Mini veggie pizza toast + fruit bite" },
  { dayLabel: "Saturday", slot: "Dinner & Snack", hint: "Creamy chicken noodle soup + muffin" },
  { dayLabel: "Sunday", slot: "Dinner & Snack", hint: "Soft salmon patties + Week 2 prep" },
];
