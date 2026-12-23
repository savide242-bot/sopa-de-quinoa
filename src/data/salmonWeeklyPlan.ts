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

export interface SimpleRecipe {
  id: string;
  slot: string;
  tag: string;
  recipeName: string;
  timeLabel: string;
  yieldLabel: string;
  featured?: boolean;
  summary: string;
  ingredients: string[];
  steps: string[];
  momTip: string;
}

export interface DayPlanSection {
  dayNumber: number;
  dayName: string;
  chapterLabel: string;
  theme: string;
  accent: "sage" | "terracotta" | "sky";
  fullDay?: boolean;
  mealsOverview: {
    slot: string;
    title: string;
    status: "included" | "no-prep" | "reserved";
    note?: string;
  }[];
  recipes: [SimpleRecipe, SimpleRecipe]; // Always exactly 2 complete recipes per day
  shoppingTitle: string;
  shoppingItems: string[];
  otherMealsNote?: string;
}

export const weeklyPlanRows: PlannerRow[] = [
  {
    day: "Monday",
    shortDay: "Day 1",
    fullDay: true,
    breakfast: { title: "Banana Oat Mini Pancakes", sublabel: "Recipe Inside" },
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
    breakfast: { title: "Egg & Spinach Mini Muffins", sublabel: "Recipe Inside" },
    lunch: { title: "Avocado Toast Strips", sublabel: "Recipe Inside" },
    dinner: {
      title: "Salmon, Spinach & Quinoa Soup",
      sublabel: "Leftover",
    },
    snack: { title: "Greek Yogurt & Soft Pear", sublabel: "Snack" },
  },
  {
    day: "Wednesday",
    shortDay: "Day 3",
    breakfast: { title: "Pumpkin & Ricotta Pancakes", sublabel: "Recipe Inside" },
    lunch: { title: "Roasted Sweet Potato Wedges", sublabel: "Recipe Inside" },
    dinner: {
      title: "Salmon, Spinach & Quinoa Soup",
      sublabel: "Freezer Cube",
    },
    snack: { title: "In BabyBites", reserved: true },
  },
  {
    day: "Thursday",
    shortDay: "Day 4",
    breakfast: { title: "Scrambled Egg Strips & Berry", sublabel: "Recipe Inside" },
    lunch: { title: "Creamy Lentil & Carrot Soup", sublabel: "Recipe Inside" },
    dinner: { title: "Soft Zucchini & Cheese Fingers", sublabel: "Finger Food" },
    snack: { title: "In BabyBites", reserved: true },
  },
  {
    day: "Friday",
    shortDay: "Day 5",
    breakfast: { title: "Spinach & Banana Pancakes", sublabel: "Recipe Inside" },
    lunch: { title: "Baked Soft Cod Fingers", sublabel: "Recipe Inside" },
    dinner: { title: "In BabyBites", reserved: true },
    snack: { title: "In BabyBites", reserved: true },
  },
  {
    day: "Saturday",
    shortDay: "Day 6",
    breakfast: { title: "Banana Oat Mini Pancakes", sublabel: "Recipe Inside" },
    lunch: { title: "Turkey & Veggie Mini Meatballs", sublabel: "Recipe Inside" },
    dinner: { title: "In BabyBites", reserved: true },
    snack: { title: "In BabyBites", reserved: true },
  },
  {
    day: "Sunday",
    shortDay: "Day 7",
    breakfast: { title: "Oat & Blueberry Waffles", sublabel: "Recipe Inside" },
    lunch: { title: "Soft Penne with Tomato-Lentil", sublabel: "Recipe Inside" },
    dinner: { title: "In BabyBites", reserved: true },
    snack: { title: "In BabyBites", reserved: true },
  },
];

export const weekDayPlans: DayPlanSection[] = [
  {
    dayNumber: 1,
    dayName: "Monday",
    chapterLabel: "Chapter 01",
    theme: "Gentle Start & Omega-3 Hero Soup",
    accent: "sage",
    fullDay: true,
    mealsOverview: [
      { slot: "Breakfast", title: "Banana Oat Mini Pancakes", status: "included", note: "Prep below" },
      { slot: "Lunch", title: "Salmon, Spinach & Quinoa Soup", status: "included", note: "Hero recipe below" },
      { slot: "Dinner", title: "Soft Broccoli & Cheddar Tots", status: "no-prep", note: "Full recipe in BabyBites" },
      { slot: "Snack", title: "Steamed Soft Apple Spears", status: "no-prep", note: "Full guide in BabyBites" },
    ],
    recipes: [
      {
        id: "d1-breakfast",
        slot: "Breakfast",
        tag: "Pancakes • 6+ Months",
        recipeName: "Banana Oat Mini Pancakes",
        timeLabel: "12 min",
        yieldLabel: "6 mini cakes",
        summary: "Soft, naturally sweet mini pancakes that squish easily on tender gums.",
        ingredients: [
          "1 ripe spotted banana",
          "1 large pasture-raised egg",
          "1/3 cup ground rolled oats",
          "Pinch of Ceylon cinnamon",
          "1 tsp unsalted butter (pan)",
        ],
        steps: [
          "Mash the banana in a bowl until smooth and creamy.",
          "Whisk in the egg, ground oats, and cinnamon until no dry streaks remain.",
          "Spoon small rounds onto a lightly buttered pan over low heat.",
          "Cook 2 minutes per side until soft and lightly golden. Cool before serving.",
        ],
        momTip: "Press one pancake gently between two fingers—it should squish softly with zero hard edges.",
      },
      {
        id: "d1-lunch",
        slot: "Lunch",
        tag: "Featured Soup • 6+ Months",
        recipeName: "Salmon, Spinach & Quinoa Soup",
        timeLabel: "28 min",
        yieldLabel: "4 bowls",
        featured: true,
        summary: "Brain-boosting wild salmon, iron-rich baby spinach, and soft quinoa in a creamy bowl.",
        ingredients: [
          "150 g wild skinless salmon",
          "1 cup fresh baby spinach",
          "1/4 cup quinoa, rinsed well",
          "1.5 cups no-salt veggie broth",
          "1/3 cup coconut or whole milk",
          "1 tbsp extra virgin olive oil",
        ],
        steps: [
          "Check salmon with fingertips for zero bones, then cut into small cubes.",
          "Warm olive oil in a pot, add quinoa and broth, cover, and simmer 12 minutes.",
          "Add salmon for 4–5 minutes until flaky pink. Stir in chopped spinach the last 2 minutes.",
          "Remove from heat, add milk, and blend smooth (6m) or lightly textured (9m+). Cool.",
        ],
        momTip: "Save extra portions for Tuesday dinner (fridge) and Wednesday dinner (freezer cube)!",
      },
    ],
    shoppingTitle: "Shopping List for Day 1 Recipes",
    shoppingItems: [
      "1 ripe spotted banana",
      "1 large egg",
      "1/3 cup rolled oats (ground fine)",
      "Pinch of cinnamon & 1 tsp unsalted butter",
      "150 g skinless wild salmon fillet",
      "1 cup fresh baby spinach leaves",
      "1/4 cup white or tri-color quinoa",
      "1.5 cups no-salt vegetable broth",
      "1/3 cup full-fat coconut or whole milk",
      "1 tbsp extra virgin olive oil",
    ],
    otherMealsNote: "Dinner (Broccoli & Cheddar Tots) and Snack (Steamed Apple Spears) guides are inside BabyBites.",
  },
  {
    dayNumber: 2,
    dayName: "Tuesday",
    chapterLabel: "Chapter 02",
    theme: "Easy Handhelds & Leftover Relief",
    accent: "terracotta",
    fullDay: true,
    mealsOverview: [
      { slot: "Breakfast", title: "Egg & Spinach Mini Muffins", status: "included", note: "Prep below" },
      { slot: "Lunch", title: "Avocado Toast Strips", status: "included", note: "Prep below" },
      { slot: "Dinner", title: "Salmon, Spinach & Quinoa Soup", status: "no-prep", note: "Reheat Monday's batch" },
      { slot: "Snack", title: "Greek Yogurt & Soft Pear Spears", status: "no-prep", note: "Full guide in BabyBites" },
    ],
    recipes: [
      {
        id: "d2-breakfast",
        slot: "Breakfast",
        tag: "Finger Food • 6+ Months",
        recipeName: "Egg & Spinach Mini Muffins",
        timeLabel: "20 min",
        yieldLabel: "6 mini muffins",
        summary: "Fluffy, protein-rich egg bites with finely chopped greens made for tiny hands.",
        ingredients: [
          "2 large pasture-raised eggs",
          "2 tbsp whole milk",
          "1/4 cup finely chopped spinach",
          "2 tbsp mild grated cheddar",
        ],
        steps: [
          "Preheat oven to 180°C (350°F) and lightly grease silicone mini muffin cups.",
          "Whisk eggs and whole milk smoothly together in a bowl.",
          "Stir in finely chopped baby spinach and grated mild cheddar.",
          "Bake 13–15 minutes until gently set. Cool and slice vertically in half.",
        ],
        momTip: "Double this batch—these freeze easily and warm in 20 seconds on busy mornings!",
      },
      {
        id: "d2-lunch",
        slot: "Lunch",
        tag: "Finger Food • 6+ Months",
        recipeName: "Avocado Toast Strips",
        timeLabel: "6 min",
        yieldLabel: "4 strips",
        summary: "Creamy healthy fats on easy-to-grip toast strips—zero stove time needed.",
        ingredients: [
          "1 slice whole-grain bread",
          "1/2 ripe Hass avocado",
          "Pinch of hemp hearts (optional)",
        ],
        steps: [
          "Lightly toast the bread until just firm (soft inside, never hard or crispy).",
          "Slice into wide strips roughly the width of two adult fingers.",
          "Mash avocado smoothly with a fork and spread a thin layer over each strip.",
          "Top with a tiny pinch of hemp hearts so little fingers grip easily.",
        ],
        momTip: "Hand baby one strip at a time so they can explore and chew calmly.",
      },
    ],
    shoppingTitle: "Shopping List for Day 2 Recipes",
    shoppingItems: [
      "2 large eggs",
      "2 tbsp whole milk",
      "1/4 cup fresh baby spinach",
      "2 tbsp low-sodium mild cheddar",
      "1 slice whole-grain toast bread",
      "1/2 ripe Hass avocado",
      "Optional: pinch of hemp hearts",
    ],
    otherMealsNote: "Dinner reheats Monday's chilled Salmon Soup (3 min on low heat). Snack guide is in BabyBites.",
  },
  {
    dayNumber: 3,
    dayName: "Wednesday",
    chapterLabel: "Chapter 03",
    theme: "Golden Pancakes & Cozy Wedges",
    accent: "sky",
    mealsOverview: [
      { slot: "Breakfast", title: "Pumpkin & Ricotta Mini Pancakes", status: "included", note: "Prep below" },
      { slot: "Lunch", title: "Roasted Soft Sweet Potato Wedges", status: "included", note: "Prep below" },
      { slot: "Dinner", title: "Salmon, Spinach & Quinoa Soup", status: "no-prep", note: "From freezer cube" },
      { slot: "Snack", title: "Reserved in BabyBites", status: "reserved" },
    ],
    recipes: [
      {
        id: "d3-breakfast",
        slot: "Breakfast",
        tag: "Pancakes • 6+ Months",
        recipeName: "Pumpkin & Ricotta Mini Pancakes",
        timeLabel: "15 min",
        yieldLabel: "8 mini cakes",
        summary: "Ultra-moist, pillowy pancakes rich in Vitamin A and creamy calcium.",
        ingredients: [
          "1/2 cup pure pumpkin puree",
          "1/2 cup whole-milk ricotta",
          "1 large egg",
          "1/3 cup oat flour",
          "1/2 tsp baking powder & cinnamon",
        ],
        steps: [
          "Whisk pumpkin puree, ricotta, and egg in one bowl until velvety smooth.",
          "Fold in oat flour, baking powder, and a pinch of cinnamon until combined.",
          "Drop small 2-inch rounds onto a lightly buttered pan over medium-low heat.",
          "Cook 2–3 minutes until bubbles form, flip gently, and cook 2 minutes more.",
        ],
        momTip: "Low-and-steady heat keeps centers pillowy without tough brown edges.",
      },
      {
        id: "d3-lunch",
        slot: "Lunch",
        tag: "Finger Food • 6+ Months",
        recipeName: "Roasted Soft Sweet Potato Wedges",
        timeLabel: "30 min",
        yieldLabel: "10–12 wedges",
        summary: "Naturally sweet roasted spears—one of the very best starter BLW finger foods.",
        ingredients: [
          "1 medium sweet potato, peeled",
          "1 tbsp extra virgin olive oil",
          "Tiny pinch of dried thyme",
        ],
        steps: [
          "Preheat oven to 200°C (400°F). Cut sweet potato into thick finger-width wedges.",
          "Toss wedges evenly with olive oil and a tiny pinch of dried thyme.",
          "Arrange in a single layer on a parchment-lined baking tray.",
          "Roast 22–25 minutes, flipping halfway, until fork-soft. Cool well.",
        ],
        momTip: "Each wedge should bend and mash effortlessly between thumb and forefinger.",
      },
    ],
    shoppingTitle: "Shopping List for Day 3 Recipes",
    shoppingItems: [
      "1/2 cup pure pumpkin puree",
      "1/2 cup whole-milk ricotta cheese",
      "1 large egg",
      "1/3 cup oat flour",
      "1/2 tsp aluminum-free baking powder",
      "Pinch of cinnamon & dried thyme",
      "1 medium sweet potato",
      "1 tbsp extra virgin olive oil",
    ],
    otherMealsNote: "Dinner uses a frozen cube of Monday's Salmon Soup. Wednesday snack is inside BabyBites.",
  },
  {
    dayNumber: 4,
    dayName: "Thursday",
    chapterLabel: "Chapter 04",
    theme: "Iron-Rich Soup & Morning Protein",
    accent: "sage",
    mealsOverview: [
      { slot: "Breakfast", title: "Soft Scrambled Egg Strips & Berry", status: "included", note: "Prep below" },
      { slot: "Lunch", title: "Creamy Lentil & Carrot Soup", status: "included", note: "Prep below" },
      { slot: "Dinner", title: "Soft Zucchini & Cheese Fingers", status: "no-prep", note: "Full recipe in BabyBites" },
      { slot: "Snack", title: "Reserved in BabyBites", status: "reserved" },
    ],
    recipes: [
      {
        id: "d4-breakfast",
        slot: "Breakfast",
        tag: "Finger Food • 6+ Months",
        recipeName: "Soft Scrambled Egg Strips & Berries",
        timeLabel: "7 min",
        yieldLabel: "4 strips",
        summary: "Omelette-style strips that are much easier for 6m+ hands to hold than crumbles.",
        ingredients: [
          "1 large egg",
          "1 tbsp whole milk",
          "1 tsp unsalted butter",
          "Small handful fresh blueberries",
        ],
        steps: [
          "Whisk egg and milk together in a small cup until uniform.",
          "Pour into a warm buttered non-stick pan, spreading into a thin circle.",
          "Cook gently on low heat 2 minutes until fully set, then slice into wide strips.",
          "Serve beside blueberries thoroughly flattened/squished between your fingers.",
        ],
        momTip: "Always squish round berries flat for babies 6–9 months so they are safe to gum.",
      },
      {
        id: "d4-lunch",
        slot: "Lunch",
        tag: "Soup • 6+ Months",
        recipeName: "Creamy Lentil & Carrot Soup",
        timeLabel: "24 min",
        yieldLabel: "3 bowls",
        summary: "Velvety bright-orange soup rich in plant iron, fiber, and gentle sweetness.",
        ingredients: [
          "1/4 cup dried red lentils, rinsed",
          "1 medium carrot, chopped",
          "1 cup no-salt veggie broth",
          "1 tbsp extra virgin olive oil",
          "2 tbsp full-fat coconut milk",
        ],
        steps: [
          "Place rinsed lentils, chopped carrot, and broth in a small pot.",
          "Cover and simmer gently for 15–18 minutes until completely soft.",
          "Turn off the heat and add olive oil plus creamy coconut milk.",
          "Blend until thick and velvety so it clings neatly to a soft baby spoon.",
        ],
        momTip: "Serving with vitamin C berries boosts plant iron absorption naturally!",
      },
    ],
    shoppingTitle: "Shopping List for Day 4 Recipes",
    shoppingItems: [
      "1 large egg & 1 tbsp whole milk",
      "1 tsp unsalted butter",
      "Small handful fresh blueberries",
      "1/4 cup dried red lentils",
      "1 medium carrot",
      "1 cup no-salt vegetable broth",
      "1 tbsp extra virgin olive oil",
      "2 tbsp full-fat coconut milk",
    ],
    otherMealsNote: "Dinner (Zucchini & Cheese Fingers) and Thursday's snack are unlocked inside BabyBites.",
  },
  {
    dayNumber: 5,
    dayName: "Friday",
    chapterLabel: "Chapter 05",
    theme: "Green Pancakes & Flaky White Fish",
    accent: "terracotta",
    mealsOverview: [
      { slot: "Breakfast", title: "Spinach & Banana Mini Pancakes", status: "included", note: "Prep below" },
      { slot: "Lunch", title: "Baked Soft Cod Fingers", status: "included", note: "Prep below" },
      { slot: "Dinner", title: "Reserved in BabyBites", status: "reserved" },
      { slot: "Snack", title: "Reserved in BabyBites", status: "reserved" },
    ],
    recipes: [
      {
        id: "d5-breakfast",
        slot: "Breakfast",
        tag: "Pancakes • 6+ Months",
        recipeName: "Spinach & Banana Mini Pancakes",
        timeLabel: "12 min",
        yieldLabel: "6 mini cakes",
        summary: "Bright green mini pancakes that taste sweet like banana with tender hidden greens.",
        ingredients: [
          "1 ripe spotted banana",
          "1/2 cup fresh baby spinach",
          "1 large egg",
          "1/3 cup rolled oats",
          "1 tsp unsalted butter (pan)",
        ],
        steps: [
          "Blend banana, spinach, egg, and oats together until smooth and bright green.",
          "Let the batter rest 2 minutes so the oats hydrate and thicken slightly.",
          "Spoon small rounds onto a warm buttered non-stick skillet over low heat.",
          "Cook 2 minutes per side until soft and cooked through. Cool before serving.",
        ],
        momTip: "Kids love calling these 'dinosaur pancakes'—greens made fun from day one!",
      },
      {
        id: "d5-lunch",
        slot: "Lunch",
        tag: "Finger Food • 6+ Months",
        recipeName: "Baked Soft Cod Fingers",
        timeLabel: "22 min",
        yieldLabel: "6 fingers",
        summary: "Mild, tender white fish fingers in a soft oat coat that flake cleanly.",
        ingredients: [
          "150 g skinless cod fillet",
          "1 large egg (beaten)",
          "1/3 cup ground rolled oats",
          "Pinch of mild paprika",
          "Drizzle of olive oil",
        ],
        steps: [
          "Heat oven to 190°C (375°F). Check cod for bones and cut into thick strips.",
          "Dip each strip in beaten egg, then press lightly into oat crumbs and paprika.",
          "Place on a parchment-lined baking tray and drizzle lightly with olive oil.",
          "Bake 12–14 minutes until opaque white and flaky with a fork. Cool well.",
        ],
        momTip: "Mild white fish is a wonderful second seafood exposure after Monday's salmon.",
      },
    ],
    shoppingTitle: "Shopping List for Day 5 Recipes",
    shoppingItems: [
      "1 ripe banana",
      "1/2 cup fresh baby spinach",
      "2 large eggs (1 batter, 1 cod coating)",
      "2/3 cup rolled oats (ground fine)",
      "150 g skinless boneless cod fillet",
      "Pinch of mild paprika",
      "1 tsp butter & drizzle of olive oil",
    ],
    otherMealsNote: "Friday dinner and snack ideas (plus Weeks 2–12) are waiting inside BabyBites.",
  },
  {
    dayNumber: 6,
    dayName: "Saturday",
    chapterLabel: "Chapter 06",
    theme: "Weekend Favorites & Soft Meatballs",
    accent: "sky",
    mealsOverview: [
      { slot: "Breakfast", title: "Banana Oat Mini Pancakes", status: "included", note: "Prep below" },
      { slot: "Lunch", title: "Turkey & Veggie Mini Meatballs", status: "included", note: "Prep below" },
      { slot: "Dinner", title: "Reserved in BabyBites", status: "reserved" },
      { slot: "Snack", title: "Reserved in BabyBites", status: "reserved" },
    ],
    recipes: [
      {
        id: "d6-breakfast",
        slot: "Breakfast",
        tag: "Pancakes • 6+ Months",
        recipeName: "Banana Oat Mini Pancakes",
        timeLabel: "15 min",
        yieldLabel: "6 mini cakes",
        summary: "Our easiest weekend favorite—double it so the whole family eats together!",
        ingredients: [
          "1 ripe spotted banana",
          "1 large egg",
          "1/3 cup oat flour",
          "Pinch of Ceylon cinnamon",
          "1 tsp unsalted butter",
        ],
        steps: [
          "Mash ripe banana smoothly in a mixing bowl.",
          "Whisk in egg, oat flour, and a tiny dash of cinnamon.",
          "Cook small rounds on medium-low heat in a buttered skillet, 2 minutes per side.",
          "Cool slightly and offer with plain yogurt or smashed berries.",
        ],
        momTip: "Freeze extra pancakes flat so weekday mornings take under 60 seconds!",
      },
      {
        id: "d6-lunch",
        slot: "Lunch",
        tag: "Finger Food • 6+ Months",
        recipeName: "Turkey & Veggie Mini Meatballs",
        timeLabel: "28 min",
        yieldLabel: "8 soft ovals",
        summary: "Juicy baked turkey meatballs packed with grated zucchini and sweet carrot.",
        ingredients: [
          "150 g lean ground turkey",
          "2 tbsp finely grated zucchini",
          "2 tbsp finely grated carrot",
          "1 tbsp oat flour",
          "Pinch of dried oregano",
        ],
        steps: [
          "Heat oven to 190°C (375°F). Squeeze excess water out of grated zucchini.",
          "Mix turkey, zucchini, carrot, oat flour, and oregano gently together.",
          "Shape into soft ovals (safer and easier to hold than round balls).",
          "Bake on parchment 16–18 minutes until cooked and juicy. Slice lengthwise to serve.",
        ],
        momTip: "Offer alongside a tiny spoonful of warm no-salt tomato sauce for dipping!",
      },
    ],
    shoppingTitle: "Shopping List for Day 6 Recipes",
    shoppingItems: [
      "1 ripe banana & 1 large egg",
      "1/2 cup oat flour (total both recipes)",
      "Pinch of cinnamon & dried oregano",
      "150 g lean ground turkey",
      "2 tbsp finely grated zucchini",
      "2 tbsp finely grated carrot",
      "1 tsp unsalted butter (for pan)",
    ],
    otherMealsNote: "Saturday dinner and snack ideas are waiting inside BabyBites.",
  },
  {
    dayNumber: 7,
    dayName: "Sunday",
    chapterLabel: "Chapter 07",
    theme: "Cozy Waffles & Family-Style Pasta",
    accent: "sage",
    mealsOverview: [
      { slot: "Breakfast", title: "Oat & Blueberry Mini Waffles", status: "included", note: "Prep below" },
      { slot: "Lunch", title: "Soft Penne with Tomato-Lentil Sauce", status: "included", note: "Prep below" },
      { slot: "Dinner", title: "Reserved in BabyBites", status: "reserved" },
      { slot: "Snack", title: "Reserved in BabyBites", status: "reserved" },
    ],
    recipes: [
      {
        id: "d7-breakfast",
        slot: "Breakfast",
        tag: "Finger Food • 6+ Months",
        recipeName: "Oat & Blueberry Mini Waffles",
        timeLabel: "14 min",
        yieldLabel: "4 mini waffles",
        summary: "Soft berry waffles easy to grip—no waffle iron? Cook flat in a skillet!",
        ingredients: [
          "1/2 cup rolled oats",
          "1 ripe banana",
          "1 large egg",
          "2 tbsp whole milk",
          "Small handful blueberries",
        ],
        steps: [
          "Blend rolled oats, banana, egg, and whole milk until completely smooth.",
          "Fold in fresh blueberries squished flat with your fingers.",
          "Pour into a greased mini waffle maker (or skillet) for 3–4 minutes until soft.",
          "Cool well and cut into wide easy-grip strips before serving.",
        ],
        momTip: "Waffle strips freeze beautifully for grab-and-go morning snacks.",
      },
      {
        id: "d7-lunch",
        slot: "Lunch",
        tag: "Real Family Meal • 6+ Months",
        recipeName: "Soft Penne with Tomato-Lentil Sauce",
        timeLabel: "20 min",
        yieldLabel: "2–3 bowls",
        summary: "Family pasta cooked extra-tender and coated in iron-rich tomato-lentil sauce.",
        ingredients: [
          "1/2 cup large penne or fusilli",
          "1/2 cup no-salt crushed tomato",
          "2 tbsp cooked red lentils",
          "1 tsp extra virgin olive oil",
        ],
        steps: [
          "Boil large pasta 2–3 minutes past package directions so it turns very soft.",
          "Blend crushed tomatoes, soft red lentils, and olive oil until silky smooth.",
          "Drain pasta and toss warmly until every tube is coated in rich sauce.",
          "Cool comfortably before offering 3–4 large pieces on baby's tray.",
        ],
        momTip: "Large ridged shapes like penne or rigatoni are easiest for 6m+ hands to hold.",
      },
    ],
    shoppingTitle: "Shopping List for Day 7 Recipes",
    shoppingItems: [
      "1/2 cup rolled oats",
      "1 ripe banana & 1 large egg",
      "2 tbsp whole milk",
      "Small handful fresh blueberries",
      "1/2 cup large penne or fusilli pasta",
      "1/2 cup no-salt crushed tomato sauce",
      "2 tbsp cooked red lentils",
      "1 tsp extra virgin olive oil",
    ],
    otherMealsNote: "Sunday dinner, snack, and your complete Weeks 2–12 roadmap are waiting inside BabyBites.",
  },
];
