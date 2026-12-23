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
  optionalNote?: string;
}

export interface ReservedTeaser {
  dayLabel: string;
  slot: string;
  hint: string;
}

// 2 FULL days (Monday & Tuesday — all 4 meals unlocked)
// Wed & Thu: 3 meals unlocked, 1 reserved
// Fri, Sat & Sun: 2 meals unlocked, 2 reserved
// Total: 20 of 28 slots openly available (generous, high-trust preview)
export const weeklyPlanRows: PlannerRow[] = [
  {
    day: "Monday",
    shortDay: "Day 1",
    fullDay: true,
    breakfast: { title: "Banana Oat Porridge" },
    lunch: {
      title: "Salmon, Spinach & Quinoa Soup",
      highlight: true,
      sublabel: "Featured",
    },
    dinner: { title: "Sweet Potato & Carrot Mash" },
    snack: { title: "Steamed Soft Apple Sticks" },
  },
  {
    day: "Tuesday",
    shortDay: "Day 2",
    fullDay: true,
    breakfast: { title: "Oat Porridge with Pear" },
    lunch: { title: "Avocado & Pea Mash" },
    dinner: {
      title: "Salmon, Spinach & Quinoa Soup",
      sublabel: "Leftover",
    },
    snack: { title: "Yogurt with Mashed Pear" },
  },
  {
    day: "Wednesday",
    shortDay: "Day 3",
    breakfast: { title: "Pear & Cinnamon Oat Mash" },
    lunch: { title: "Broccoli & Potato Mash" },
    dinner: {
      title: "Salmon, Spinach & Quinoa Soup",
      sublabel: "Freezer Cube",
    },
    snack: { title: "In BabyBites", reserved: true },
  },
  {
    day: "Thursday",
    shortDay: "Day 4",
    breakfast: { title: "Soft Egg Yolk & Avocado" },
    lunch: { title: "Carrot & Lentil Mash" },
    dinner: {
      title: "Sweet Potato & Carrot Mash",
      sublabel: "Leftover",
    },
    snack: { title: "In BabyBites", reserved: true },
  },
  {
    day: "Friday",
    shortDay: "Day 5",
    breakfast: { title: "Baby Rice with Milk & Pear" },
    lunch: { title: "Pumpkin & Pea Mash" },
    dinner: { title: "In BabyBites", reserved: true },
    snack: { title: "In BabyBites", reserved: true },
  },
  {
    day: "Saturday",
    shortDay: "Day 6",
    breakfast: { title: "Banana Oat Porridge" },
    lunch: { title: "Soft Chicken & Carrot Mash" },
    dinner: { title: "In BabyBites", reserved: true },
    snack: { title: "In BabyBites", reserved: true },
  },
  {
    day: "Sunday",
    shortDay: "Day 7",
    breakfast: { title: "Oat Porridge with Blueberry" },
    lunch: { title: "Avocado & Banana Mash" },
    dinner: { title: "In BabyBites", reserved: true },
    snack: { title: "In BabyBites", reserved: true },
  },
];

export const shoppingByRecipe: RecipeShoppingGroup[] = [
  {
    id: "shop-salmon-soup",
    dayMeal: "Mon Lunch • Tue & Wed Batch",
    recipeName: "Salmon, Spinach & Quinoa Soup",
    category: "Omega-3 & Iron",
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
    id: "shop-mon-rest",
    dayMeal: "Day 1 • Breakfast, Dinner & Snack",
    recipeName: "Monday Essentials",
    category: "Full Day Ready",
    items: [
      "1 ripe spotted banana (for Banana Oat Porridge)",
      "3 tbsp rolled oats",
      "1 medium sweet potato & 1 tender carrot",
      "1 sweet red apple (steamed into soft sticks)",
    ],
    bonusHint: "Optional iron seed booster & spice pairings inside BabyBites.",
  },
  {
    id: "shop-tue-rest",
    dayMeal: "Day 2 • Breakfast, Lunch & Snack",
    recipeName: "Tuesday Essentials",
    category: "Full Day Ready",
    items: [
      "2 ripe soft Bartlett pears (breakfast & snack)",
      "1/2 ripe Hass avocado & 1/4 cup green peas",
      "3 tbsp plain whole-milk Greek yogurt",
      "Rolled oats (reused from Monday)",
    ],
    bonusHint: "Dairy-free calcium swaps & stage charts inside BabyBites.",
  },
  {
    id: "shop-midweek",
    dayMeal: "Days 3–4 • Midweek Meals",
    recipeName: "Wednesday & Thursday",
    category: "Veggies & Plant Protein",
    items: [
      "1/2 cup broccoli florets & 1 small potato",
      "2 tbsp dried red lentils & 1 extra carrot",
      "1 pasture-raised egg & 1/2 avocado",
      "Pinch of Ceylon cinnamon",
    ],
  },
  {
    id: "shop-weekend",
    dayMeal: "Days 5–7 • Fri to Sun",
    recipeName: "Weekend Favorites",
    category: "Gentle Variety",
    items: [
      "2 tbsp baby rice cereal & milk of choice",
      "1/2 cup pumpkin cubes & 1/4 cup green peas",
      "60 g boneless chicken breast",
      "Small handful fresh blueberries (mashed)",
    ],
    bonusHint: "Plus 6 reserved dinner/snack picks & Weeks 2–12 auto-totaled in BabyBites.",
  },
];

export const aisleShoppingList: AisleShoppingGroup[] = [
  {
    aisle: "Vegetables & Greens",
    items: [
      "Baby spinach (1 cup fresh)",
      "Sweet potato (1 medium)",
      "Carrots (3 medium)",
      "Broccoli florets (1/2 cup)",
      "Potato (1 small)",
      "Pumpkin (1/2 cup cubed)",
      "Green peas (1/2 cup)",
    ],
  },
  {
    aisle: "Fresh Fruits",
    items: [
      "Ripe bananas (2)",
      "Ripe Bartlett pears (3)",
      "Hass avocados (1.5)",
      "Sweet red apple (1)",
      "Fresh blueberries (small handful)",
    ],
  },
  {
    aisle: "Proteins & Fish",
    items: [
      "Wild skinless salmon fillet (150 g)",
      "Chicken breast (60 g, boneless)",
      "Red lentils (2 tbsp)",
      "Pasture-raised egg (1)",
    ],
  },
  {
    aisle: "Grains & Pantry",
    items: [
      "White or tri-color quinoa (1/4 cup)",
      "Rolled oats (1 cup total)",
      "Baby rice cereal (2 tbsp)",
      "No-salt vegetable broth (1.5 cups)",
      "Extra virgin olive oil",
      "Ceylon cinnamon & dried dill",
    ],
  },
  {
    aisle: "Dairy & Creamy Bases",
    items: [
      "Full-fat coconut milk or whole milk",
      "Plain whole-milk Greek yogurt (3 tbsp)",
    ],
  },
];

// Full detailed guides for Day 1 (all 4 meals), Day 2 (all 4 meals), plus key highlights from Days 3-7
export const dailyPreparations: PrepRecipeEntry[] = [
  // ---- DAY 1 (ALL 4 MEALS) ----
  {
    id: "mon-breakfast",
    dayLabel: "Day 1 • Monday",
    mealLabel: "Breakfast",
    recipeName: "Banana Oat Porridge",
    age: "6+ Months",
    prepTime: "3 min",
    cookTime: "8 min",
    textureNote: "Silky creamy porridge with gentle oat flecks",
    summary:
      "A naturally sweet, warm morning bowl packed with slow-release energy and soluble fiber for tiny tummies.",
    ingredients: [
      "3 tbsp rolled oats",
      "1/2 ripe spotted banana, finely mashed",
      "1/2 cup filtered water",
      "2 tbsp whole milk, breast milk, or formula",
    ],
    steps: [
      {
        title: "Simmer Oats Gently",
        detail:
          "Cook oats and water in a small saucepan over medium-low heat for 5 to 6 minutes, stirring frequently until plump and soft.",
      },
      {
        title: "Swirl in Warm Milk",
        detail:
          "Lower the heat, stir in the milk, and cook 1 minute more until glossy and smooth.",
      },
      {
        title: "Sweeten Naturally & Cool",
        detail:
          "Remove from heat and fold in finely mashed banana. Cool to lukewarm before serving on a pre-loaded silicone spoon.",
      },
    ],
    servingTip: "Serve warm with a tiny drizzle of thinned nut butter once exposed safely.",
    storageTip: "Best fresh; refrigerate leftovers up to 24 hours and thin with warm milk.",
  },
  {
    id: "mon-lunch",
    dayLabel: "Day 1 • Monday",
    mealLabel: "Lunch",
    recipeName: "Salmon, Spinach & Quinoa Soup",
    age: "6+ Months",
    prepTime: "10 min",
    cookTime: "18 min",
    textureNote: "Velvety creamy soup (blend smooth at 6m, tiny quinoa pearls at 9m+)",
    featured: true,
    summary:
      "The centerpiece of Week 1! Wild omega-3 salmon, iron-rich baby spinach, and pillowy quinoa simmered in creamy milk—make once and enjoy effortlessly on Tuesday and Wednesday too.",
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
        title: "Rinse Quinoa & Check Salmon",
        detail:
          "Rinse quinoa for 30 seconds in a fine-mesh strainer. Sweep fingertips over raw salmon to confirm zero pin bones remain, then cut into 1-inch cubes.",
      },
      {
        title: "Simmer Quinoa Until Tender",
        detail:
          "Warm olive oil with a pinch of dill, add quinoa and broth, cover, and simmer 12 minutes until the little spirals open and turn soft.",
      },
      {
        title: "Poach Salmon & Wilt Spinach",
        detail:
          "Add salmon cubes and cover 4 to 5 minutes until flaky opaque pink. Stir in finely chopped spinach for the final 2 minutes until bright green.",
      },
      {
        title: "Blend Creamy & Cool",
        detail:
          "Swirl in coconut or whole milk off the heat and blend to your baby's stage. Cool to lukewarm and test a drop on your inner wrist.",
      },
    ],
    servingTip: "Offer with a pre-loaded silicone baby spoon so little hands can practice dipping.",
    storageTip: "Keep Day 2's portion in the fridge (up to 2 days) and freeze Day 3's portion in 3 oz silicone cubes (up to 3 months).",
  },
  {
    id: "mon-dinner",
    dayLabel: "Day 1 • Monday",
    mealLabel: "Dinner",
    recipeName: "Sweet Potato & Carrot Mash",
    age: "6+ Months",
    prepTime: "5 min",
    cookTime: "15 min",
    textureNote: "Smooth, naturally sweet velvet mash",
    summary:
      "A soothing orange duo rich in beta-carotene (Vitamin A) that is wonderfully gentle before bedtime.",
    ingredients: [
      "1 medium sweet potato, peeled & cubed",
      "1 medium carrot, peeled & thinly sliced",
      "2 to 3 tbsp reserved steaming water or milk",
      "1 tsp extra virgin olive oil",
    ],
    steps: [
      {
        title: "Steam Until Fork-Tender",
        detail:
          "Steam sweet potato and carrot over gentle boiling water for 12 to 15 minutes until a fork slides through effortlessly.",
      },
      {
        title: "Mash With Healthy Fat",
        detail:
          "Transfer to a bowl with 2 tbsp warm steam water and 1 tsp olive oil. Mash or blend until completely silky (save half for Thursday dinner).",
      },
      {
        title: "Cool & Test Heat",
        detail: "Stir well to release trapped steam and confirm it feels comfortably lukewarm.",
      },
    ],
    servingTip: "Olive oil boosts absorption of fat-soluble Vitamin A naturally.",
    storageTip: "Refrigerate airtight up to 3 days or freeze in silicone cubes up to 2 months.",
  },
  {
    id: "mon-snack",
    dayLabel: "Day 1 • Monday",
    mealLabel: "Snack",
    recipeName: "Steamed Soft Apple Sticks",
    age: "6+ Months",
    prepTime: "4 min",
    cookTime: "7 min",
    textureNote: "Squish-test soft finger food (never serve raw hard apple)",
    summary:
      "A gentle early self-feeding snack that encourages confident palmar grasping and safe gum mashing.",
    ingredients: [
      "1/2 sweet red apple, peeled, cored & cut into finger-width sticks",
      "Tiny pinch of ground Ceylon cinnamon (optional)",
    ],
    steps: [
      {
        title: "Slice Into Thick Spears",
        detail: "Peel completely and cut into thick sticks about the width of two adult fingers.",
      },
      {
        title: "Steam Until Easily Squishable",
        detail:
          "Steam 6 to 8 minutes until an apple stick squishes smoothly between your thumb and forefinger with zero snap.",
      },
      {
        title: "Dust Lightly & Cool",
        detail: "Transfer to a plate, let cool fully until lukewarm, and dust lightly with cinnamon.",
      },
    ],
    servingTip: "Always run the squish test before handing a spear to your baby.",
    storageTip: "Store chilled up to 2 days and offer cool or lightly warmed.",
  },

  // ---- DAY 2 (ALL 4 MEALS) ----
  {
    id: "tue-breakfast",
    dayLabel: "Day 2 • Tuesday",
    mealLabel: "Breakfast",
    recipeName: "Oat Porridge with Pear",
    age: "6+ Months",
    prepTime: "4 min",
    cookTime: "8 min",
    textureNote: "Creamy mash with soft sweet pear bits",
    summary:
      "Gentle, constipation-friendly breakfast combining juicy ripe pear with comforting rolled oats.",
    ingredients: [
      "3 tbsp rolled oats",
      "1 small ripe Bartlett pear, peeled & finely diced",
      "1/2 cup water",
      "2 tbsp whole milk, breast milk, or formula",
    ],
    steps: [
      {
        title: "Simmer Oats & Pear",
        detail: "Cook oats in water 5 minutes, then stir in diced pear for 2 to 3 minutes until silky soft.",
      },
      {
        title: "Finish & Mash",
        detail: "Stir in milk off the heat and mash lightly with a fork to match your baby's texture stage.",
      },
      {
        title: "Cool Before Serving",
        detail: "Test warmth carefully and serve in a small bowl.",
      },
    ],
    servingTip: "Pear brings natural sweetness and gentle hydration for smooth digestion.",
    storageTip: "Refrigerate up to 2 days or freeze in small portions up to 1 month.",
  },
  {
    id: "tue-lunch",
    dayLabel: "Day 2 • Tuesday",
    mealLabel: "Lunch",
    recipeName: "Avocado & Pea Mash",
    age: "6+ Months",
    prepTime: "5 min",
    cookTime: "4 min",
    textureNote: "Fluffy bright-green creamy mash",
    summary:
      "Healthy omega-rich fats meet sweet green peas for an effortless, no-oven midday bowl packed with folate and fiber.",
    ingredients: [
      "1/2 ripe Hass avocado",
      "1/4 cup green peas (fresh or frozen)",
      "1 to 2 tbsp warm water or milk",
    ],
    steps: [
      {
        title: "Steam Peas Tender",
        detail: "Steam or simmer peas for 4 minutes until bright green and easily squished.",
      },
      {
        title: "Blend or Mash Smooth",
        detail: "Mash avocado and warm peas together with 1 to 2 tbsp liquid until airy and uniform.",
      },
    ],
    servingTip: "Serve immediately or add 1 tiny drop of fresh lemon juice to keep it vibrant green.",
    storageTip: "Best served fresh; refrigerate tightly covered with film pressed onto surface for up to 1 day.",
  },
  {
    id: "tue-dinner",
    dayLabel: "Day 2 • Tuesday",
    mealLabel: "Dinner",
    recipeName: "Salmon, Spinach & Quinoa Soup (Batch Leftover)",
    age: "6+ Months",
    prepTime: "1 min",
    cookTime: "3 min",
    textureNote: "Same velvety comforting texture from Monday's batch",
    isReheat: true,
    summary:
      "Cook once, serve calmly twice! This smart repetition keeps Week 1 stress-free and cuts kitchen time in half.",
    ingredients: ["3 to 4 oz chilled soup from Monday's batch", "1 tbsp warm water or milk"],
    steps: [
      {
        title: "Warm Gently",
        detail:
          "Warm in a small saucepan over low heat for 3 minutes, stirring in 1 tbsp warm water or milk until silky. Stir thoroughly and wrist-test before serving.",
      },
    ],
    servingTip: "Reheat only the single portion your baby will eat in one sitting.",
    storageTip: "Use fridge leftovers within 48 hours of cooking.",
  },
  {
    id: "tue-snack",
    dayLabel: "Day 2 • Tuesday",
    mealLabel: "Snack",
    recipeName: "Plain Yogurt with Mashed Pear",
    age: "6+ Months",
    prepTime: "3 min",
    cookTime: "0 min",
    textureNote: "Cool, velvety spoonable snack",
    summary:
      "Probiotic-rich whole-milk yogurt swirled with silky ripe pear for calcium and gentle afternoon fullness.",
    ingredients: [
      "3 tbsp plain unsweetened whole-milk Greek yogurt",
      "1/2 very ripe soft pear, peeled & mashed",
    ],
    steps: [
      {
        title: "Mash Pear Smooth",
        detail: "Fork-mash a ripe soft pear (or briefly steam 3 minutes if firm).",
      },
      {
        title: "Swirl & Serve",
        detail: "Fold mashed pear into Greek yogurt and offer on a pre-loaded spoon.",
      },
    ],
    servingTip: "Plain full-fat yogurt delivers calcium and healthy brain fats with zero added sugar.",
    storageTip: "Enjoy fresh within 1 day in the refrigerator.",
  },

  // ---- DAYS 3–7 KEY HIGHLIGHTS ----
  {
    id: "wed-lunch",
    dayLabel: "Day 3 • Wednesday",
    mealLabel: "Lunch",
    recipeName: "Broccoli & Potato Mash",
    age: "6+ Months",
    prepTime: "6 min",
    cookTime: "14 min",
    textureNote: "Creamy mash with tender green flecks",
    summary:
      "Mild white potato balances earthy broccoli tops beautifully, making greens an instant favorite.",
    ingredients: [
      "1 small potato, peeled & cubed",
      "1/2 cup fresh broccoli florets (tender tops)",
      "1 tsp olive oil & 2 tbsp warm milk or water",
    ],
    steps: [
      {
        title: "Steam Potato First",
        detail: "Steam diced potato 9 minutes, add broccoli tops, and steam 5 minutes more until both mash effortlessly.",
      },
      {
        title: "Mash Creamy",
        detail: "Mash with olive oil and warm liquid to your baby's preferred smoothness.",
      },
    ],
    servingTip: "Skip tough woody stems at 6 to 8 months for a velvety texture.",
    storageTip: "Refrigerate up to 2 days.",
  },
  {
    id: "thu-lunch",
    dayLabel: "Day 4 • Thursday",
    mealLabel: "Lunch",
    recipeName: "Carrot & Lentil Mash",
    age: "6+ Months",
    prepTime: "6 min",
    cookTime: "15 min",
    textureNote: "Hearty, smooth plant-protein puree",
    summary:
      "An iron-rich, budget-friendly classic combining naturally sweet carrot with gentle red lentils.",
    ingredients: [
      "1 medium carrot, peeled & chopped",
      "2 tbsp red lentils, rinsed well",
      "1/2 cup water & 1 tsp olive oil",
    ],
    steps: [
      {
        title: "Simmer Together",
        detail: "Cook rinsed lentils and chopped carrot in water 12 to 15 minutes until completely soft.",
      },
      {
        title: "Blend & Enrich",
        detail: "Blend or mash with olive oil and a splash of cooking liquid until smooth.",
      },
    ],
    servingTip: "Red lentils cook twice as fast as brown lentils and stay wonderfully creamy.",
    storageTip: "Refrigerate up to 2 days or freeze up to 1 month.",
  },
  {
    id: "fri-lunch",
    dayLabel: "Day 5 • Friday",
    mealLabel: "Lunch",
    recipeName: "Pumpkin & Pea Mash",
    age: "6+ Months",
    prepTime: "6 min",
    cookTime: "12 min",
    textureNote: "Bright velvety orange-green mash",
    summary: "Sweet comforting pumpkin paired with folate-rich peas in one quick steamer basket.",
    ingredients: [
      "1/2 cup pumpkin chunks",
      "1/4 cup green peas",
      "2 tbsp cooking water & 1 tsp olive oil",
    ],
    steps: [
      {
        title: "Steam Soft",
        detail: "Steam pumpkin and peas 10 to 12 minutes until fork-tender.",
      },
      {
        title: "Puree Smooth",
        detail: "Mash or blend with reserved water and olive oil until glossy.",
      },
    ],
    servingTip: "Use fresh pumpkin or pure unsweetened pumpkin puree to save time.",
    storageTip: "Freezes cleanly up to 2 months in ice-cube trays.",
  },
  {
    id: "sat-lunch",
    dayLabel: "Day 6 • Saturday",
    mealLabel: "Lunch",
    recipeName: "Soft Chicken & Carrot Mash",
    age: "6+ Months",
    prepTime: "6 min",
    cookTime: "16 min",
    textureNote: "Savory smooth protein mash",
    summary:
      "A gentle first poultry meal loaded with bioavailable iron and sweet tender carrots.",
    ingredients: [
      "60 g boneless skinless chicken breast, diced small",
      "1 medium carrot, peeled & sliced",
      "1/2 cup water & 1 tsp olive oil",
    ],
    steps: [
      {
        title: "Poach Gently",
        detail: "Simmer diced chicken and carrot in water for 14 to 16 minutes until chicken is cooked through and carrot is soft.",
      },
      {
        title: "Blend Silky",
        detail: "Transfer with 3 tbsp warm broth and 1 tsp olive oil to a blender and puree until velvety.",
      },
    ],
    servingTip: "Extra cooking broth stops poultry purees from feeling dry.",
    storageTip: "Refrigerate up to 2 days or freeze in 2 oz cubes up to 2 months.",
  },
  {
    id: "sun-breakfast",
    dayLabel: "Day 7 • Sunday",
    mealLabel: "Breakfast",
    recipeName: "Oat Porridge with Blueberry",
    age: "6+ Months",
    prepTime: "3 min",
    cookTime: "8 min",
    textureNote: "Fun purple antioxidant swirl",
    summary: "Sweet burst blueberries turn everyday oats into a colorful weekend favorite packed with vitamin C.",
    ingredients: [
      "3 tbsp rolled oats",
      "Small handful fresh blueberries (squished/mashed flat)",
      "1/2 cup water & 2 tbsp milk",
    ],
    steps: [
      {
        title: "Cook Oats & Swirl Berries",
        detail: "Simmer oats 5 minutes, add squished blueberries for 2 minutes until they burst into a rosy swirl, then finish with milk.",
      },
    ],
    servingTip: "Always crush or flatten blueberries thoroughly for babies 6 to 9 months.",
    storageTip: "Best enjoyed warm and fresh.",
  },
];

export const reservedSlotsNote: ReservedTeaser[] = [
  { dayLabel: "Wednesday", slot: "Snack", hint: "No-cook soft finger food idea" },
  { dayLabel: "Thursday", slot: "Snack", hint: "Calcium-rich afternoon bite" },
  { dayLabel: "Friday", slot: "Dinner & Snack", hint: "20-min family-friendly bowl + snack" },
  { dayLabel: "Saturday", slot: "Dinner & Snack", hint: "Cozy weekend dish + BLW bite" },
  { dayLabel: "Sunday", slot: "Dinner & Snack", hint: "Week 2 batch-prep starter" },
];
