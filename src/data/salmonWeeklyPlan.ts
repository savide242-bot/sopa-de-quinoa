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
  featured?: boolean;
  summary: string;
  steps: string[];
  momTip: string;
}

export interface DayPlanSection {
  dayNumber: number;
  dayName: string;
  theme: string;
  accent: "sage" | "terracotta" | "sky";
  fullDay?: boolean;
  mealsOverview: {
    slot: string;
    title: string;
    status: "included" | "no-prep" | "reserved";
    note?: string;
  }[];
  recipes: [SimpleRecipe, SimpleRecipe]; // Always exactly 2 recipes per day with easy step-by-step
  shoppingTitle: string;
  shoppingItems: string[];
  otherMealsNote?: string;
}

// 100% 6+ Months real food: pancakes, soups, BLW finger foods & family-style bites
// Overview table: 2 FULL days (Mon & Tue), 3 meals on Wed & Thu, 2 meals on Fri–Sun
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

// Clean Day-by-Day Flow: Meals of the Day -> How to Make 2 Recipes -> Shopping List for Day X
export const weekDayPlans: DayPlanSection[] = [
  {
    dayNumber: 1,
    dayName: "Monday",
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
        timeLabel: "12 min total",
        summary: "Soft, naturally sweet 3-ingredient mini pancakes that squish easily on tender gums.",
        steps: [
          "Mash 1 ripe banana in a bowl until smooth and creamy.",
          "Mix in 1 egg and 1/3 cup ground oats (plus a tiny pinch of cinnamon).",
          "Warm a lightly buttered non-stick pan on low heat. Spoon in small mini rounds.",
          "Cook 2 minutes per side until soft and lightly golden. Cool before serving.",
        ],
        momTip: "Press one pancake gently between two fingers—it should squish softly with zero hard edges.",
      },
      {
        id: "d1-lunch",
        slot: "Lunch",
        tag: "Featured Soup • 6+ Months",
        recipeName: "Salmon, Spinach & Quinoa Soup",
        timeLabel: "28 min total",
        featured: true,
        summary: "Brain-boosting wild salmon, iron-rich baby spinach, and soft quinoa in a cozy creamy bowl.",
        steps: [
          "Rinse 1/4 cup quinoa well under cool water. Check 150 g salmon with your fingers to make sure zero bones remain, then cut into cubes.",
          "Warm 1 tbsp olive oil in a small pot, add quinoa and 1.5 cups no-salt broth, cover, and simmer 12 minutes until soft.",
          "Add salmon cubes and cook covered 4–5 minutes until flaky pink. Stir in 1 cup chopped baby spinach for the last 2 minutes.",
          "Turn off the heat, pour in 1/3 cup coconut or whole milk, and blend smooth (6m) or pulse lightly (9m+). Cool to lukewarm.",
        ],
        momTip: "Save extra portions for Tuesday dinner (fridge) and Wednesday dinner (freezer cube)!",
      },
    ],
    shoppingTitle: "Shopping List for Day 1 Recipes",
    shoppingItems: [
      "1 ripe spotted banana",
      "1 large egg",
      "1/3 cup rolled oats (ground into oat flour)",
      "Pinch of cinnamon & 1 tsp unsalted butter",
      "150 g skinless wild salmon fillet (bone-checked)",
      "1 cup fresh baby spinach leaves",
      "1/4 cup white or tri-color quinoa",
      "1.5 cups no-salt vegetable broth",
      "1/3 cup full-fat coconut milk or whole milk",
      "1 tbsp extra virgin olive oil",
    ],
    otherMealsNote: "Dinner (Broccoli & Cheddar Tots) and Snack (Steamed Apple Spears) step-by-step guides are available inside BabyBites.",
  },
  {
    dayNumber: 2,
    dayName: "Tuesday",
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
        timeLabel: "20 min total",
        summary: "Fluffy, protein-rich egg bites with finely chopped greens made for tiny hands.",
        steps: [
          "Heat your oven to 180°C (350°F) and lightly grease silicone mini muffin cups.",
          "Whisk 2 eggs with 2 tbsp whole milk in a bowl.",
          "Stir in 1/4 cup finely chopped baby spinach and 2 tbsp grated mild cheddar.",
          "Pour into cups and bake 13–15 minutes until puffed and softly set. Cool and slice in half.",
        ],
        momTip: "Make a double batch—these freeze easily and warm up in 20 seconds on busy mornings!",
      },
      {
        id: "d2-lunch",
        slot: "Lunch",
        tag: "Finger Food • 6+ Months",
        recipeName: "Avocado Toast Strips",
        timeLabel: "6 min total",
        summary: "Creamy healthy fats on easy-to-grip toast strips—zero stove time required.",
        steps: [
          "Lightly toast 1 slice of whole-grain bread until just slightly firm (not hard or crunchy).",
          "Slice the toast into wide strips about the width of two adult fingers.",
          "Mash 1/2 ripe avocado with a fork until smooth and spread a thin layer on each strip.",
          "Optional: sprinkle a tiny pinch of hemp hearts on top so the strips are less slippery.",
        ],
        momTip: "Hand baby one strip at a time so they can explore and chew calmly at their own pace.",
      },
    ],
    shoppingTitle: "Shopping List for Day 2 Recipes",
    shoppingItems: [
      "2 large eggs",
      "2 tbsp whole milk",
      "1/4 cup fresh baby spinach",
      "2 tbsp finely grated low-sodium mild cheddar",
      "1 slice whole-grain toast bread",
      "1/2 ripe Hass avocado",
      "Optional: pinch of hemp hearts",
    ],
    otherMealsNote: "Dinner simply reheats your chilled Monday Salmon Soup (3 min on low heat). Snack guide is inside BabyBites.",
  },
  {
    dayNumber: 3,
    dayName: "Wednesday",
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
        timeLabel: "15 min total",
        summary: "Extra-moist, pillowy pancakes packed with Vitamin A from pumpkin and calcium from ricotta.",
        steps: [
          "In one bowl, whisk together 1/2 cup pumpkin puree, 1/2 cup ricotta cheese, and 1 egg until smooth.",
          "Stir in 1/3 cup oat flour, 1/2 tsp baking powder, and a pinch of cinnamon until just combined.",
          "Spoon small 2-inch rounds onto a lightly buttered pan over medium-low heat.",
          "Cook 2–3 minutes until tiny bubbles show, flip gently, and cook 2 minutes more. Cool to warm.",
        ],
        momTip: "Keep the heat on medium-low so the inside stays fluffy without browning too fast.",
      },
      {
        id: "d3-lunch",
        slot: "Lunch",
        tag: "Finger Food • 6+ Months",
        recipeName: "Roasted Soft Sweet Potato Wedges",
        timeLabel: "30 min total",
        summary: "Naturally sweet oven-roasted spears—one of the very best beginner BLW finger foods.",
        steps: [
          "Heat oven to 200°C (400°F). Peel 1 medium sweet potato and cut into thick finger-width wedges.",
          "Toss wedges with 1 tbsp extra virgin olive oil and a tiny pinch of dried thyme.",
          "Spread in a single layer on a parchment-lined tray without overlapping.",
          "Roast 22–25 minutes, flipping halfway, until a fork glides straight through. Cool well.",
        ],
        momTip: "Wedges should bend and mash effortlessly between your thumb and forefinger before serving.",
      },
    ],
    shoppingTitle: "Shopping List for Day 3 Recipes",
    shoppingItems: [
      "1/2 cup pure unsweetened pumpkin puree",
      "1/2 cup whole-milk ricotta cheese",
      "1 large egg",
      "1/3 cup oat flour",
      "1/2 tsp aluminum-free baking powder",
      "Pinch of cinnamon & dried thyme",
      "1 medium sweet potato",
      "1 tbsp extra virgin olive oil",
    ],
    otherMealsNote: "Dinner uses a frozen cube of Monday's Salmon Soup. Wednesday snack recipe is waiting inside BabyBites.",
  },
  {
    dayNumber: 4,
    dayName: "Thursday",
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
        timeLabel: "7 min total",
        summary: "Quick omelette-style strips that are much easier for 6-month-old hands to grab than tiny crumbles.",
        steps: [
          "Whisk 1 egg with 1 tbsp whole milk in a tiny cup.",
          "Pour into a warm non-stick pan greased with butter, spreading it into a thin flat pancake.",
          "Cook gently on low heat 2 minutes until fully set, slide onto a plate, and cut into wide strips.",
          "Serve with a small handful of fresh blueberries thoroughly flattened/squished between your fingers.",
        ],
        momTip: "Always squish round berries flat for babies 6–9 months so they are safe and easy to gum.",
      },
      {
        id: "d4-lunch",
        slot: "Lunch",
        tag: "Soup • 6+ Months",
        recipeName: "Creamy Lentil & Carrot Soup",
        timeLabel: "24 min total",
        summary: "A velvety bright-orange soup rich in plant iron, gentle fiber, and natural sweetness.",
        steps: [
          "Rinse 1/4 cup red lentils in a strainer. Peel and chop 1 medium carrot into small slices.",
          "Simmer lentils, carrot, and 1 cup no-salt broth together covered for 15–18 minutes until soft.",
          "Remove from heat and add 1 tbsp olive oil plus 2 tbsp full-fat coconut milk.",
          "Blend until thick and velvety so it clings nicely to a soft baby spoon. Cool before serving.",
        ],
        momTip: "Pair with a vitamin C food (like squished berries or orange slices) to boost iron absorption.",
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
    otherMealsNote: "Dinner (Zucchini & Cheese Fingers) and Thursday's snack recipe are unlocked inside BabyBites.",
  },
  {
    dayNumber: 5,
    dayName: "Friday",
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
        timeLabel: "12 min total",
        summary: "Fun bright-green morning pancakes that taste sweet like banana while sneaking in tender greens.",
        steps: [
          "Blend 1 ripe banana, 1/2 cup baby spinach, 1 egg, and 1/3 cup rolled oats until smooth and green.",
          "Let the batter sit 2 minutes to thicken gently.",
          "Drop small mini circles onto a warm buttered non-stick skillet over medium-low heat.",
          "Cook 2 minutes per side until lightly golden and soft all the way through. Cool well.",
        ],
        momTip: "Kids call these 'dinosaur pancakes'—an effortless way to make leafy greens exciting!",
      },
      {
        id: "d5-lunch",
        slot: "Lunch",
        tag: "Finger Food • 6+ Months",
        recipeName: "Baked Soft Cod Fingers",
        timeLabel: "22 min total",
        summary: "Mild, tender white fish fingers in a soft oat coat that flake apart effortlessly in baby's mouth.",
        steps: [
          "Heat oven to 190°C (375°F). Check 150 g skinless cod for bones and slice into thick finger-width strips.",
          "Dip each fish strip into 1 beaten egg, then press lightly into 1/3 cup ground oats (with a pinch of mild paprika).",
          "Lay strips on a parchment-lined tray and drizzle lightly with olive oil.",
          "Bake 12–14 minutes until white, opaque, and easily flaky with a fork. Cool before serving.",
        ],
        momTip: "White fish is mild and soft—a great second seafood exposure after Monday's salmon.",
      },
    ],
    shoppingTitle: "Shopping List for Day 5 Recipes",
    shoppingItems: [
      "1 ripe banana",
      "1/2 cup fresh baby spinach",
      "2 large eggs (1 for pancakes, 1 for cod coating)",
      "2/3 cup rolled oats (ground fine)",
      "150 g skinless boneless cod fillet",
      "Pinch of mild paprika",
      "1 tsp unsalted butter & drizzle of olive oil",
    ],
    otherMealsNote: "Friday dinner and snack ideas (plus Weeks 2–12) are waiting inside BabyBites.",
  },
  {
    dayNumber: 6,
    dayName: "Saturday",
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
        recipeName: "Banana Oat Mini Pancakes (Weekend Batch)",
        timeLabel: "15 min total",
        summary: "Our easiest crowd-pleasing breakfast—double it so the whole family eats together!",
        steps: [
          "Mash 1 ripe banana smooth in a mixing bowl (or 2 bananas for a family batch).",
          "Whisk in 1 egg, 1/3 cup oat flour, and a tiny dash of cinnamon.",
          "Cook small mini rounds on medium-low heat in a lightly buttered skillet, 2 minutes per side.",
          "Cool slightly and serve with plain yogurt or smashed berries on the side.",
        ],
        momTip: "Freeze extra mini pancakes flat on a tray so Sunday-to-Wednesday breakfasts take 1 minute.",
      },
      {
        id: "d6-lunch",
        slot: "Lunch",
        tag: "Finger Food • 6+ Months",
        recipeName: "Turkey & Veggie Mini Meatballs",
        timeLabel: "28 min total",
        summary: "Juicy baked meatballs with finely grated zucchini and carrot to keep every bite super moist.",
        steps: [
          "Heat oven to 190°C (375°F). Squeeze excess water out of 2 tbsp finely grated zucchini.",
          "Mix 150 g ground turkey, zucchini, 2 tbsp grated carrot, 1 tbsp oat flour, and a pinch of oregano.",
          "Roll into small oval/log shapes (ovals are safer and easier for tiny hands to hold than round balls).",
          "Bake on parchment 16–18 minutes until fully cooked and juicy. Cool and cut lengthwise to serve.",
        ],
        momTip: "Serve alongside a spoonful of warm tomato sauce for fun dipping!",
      },
    ],
    shoppingTitle: "Shopping List for Day 6 Recipes",
    shoppingItems: [
      "1 ripe banana & 1 large egg",
      "1/2 cup oat flour (total for both recipes)",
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
        timeLabel: "14 min total",
        summary: "Soft, easy-to-hold berry waffles (or cook the exact same batter as pan-fried strips if you have no waffle iron!).",
        steps: [
          "Blend 1/2 cup rolled oats, 1 ripe banana, 1 egg, and 2 tbsp milk until smooth.",
          "Gently stir in a small handful of squished fresh blueberries.",
          "Pour into a lightly greased mini waffle maker (or skillet) and cook 3–4 minutes until golden and soft.",
          "Let cool and cut into wide easy-grip strips before offering.",
        ],
        momTip: "No waffle iron? Cook flat in a non-stick skillet on low heat—same soft delicious result!",
      },
      {
        id: "d7-lunch",
        slot: "Lunch",
        tag: "Real Family Meal • 6+ Months",
        recipeName: "Soft Penne with Tomato-Lentil Sauce",
        timeLabel: "20 min total",
        summary: "Real family pasta cooked extra tender and tossed in an iron-boosted tomato sauce.",
        steps: [
          "Boil 1/2 cup large penne (or fusilli) 2–3 minutes longer than the package says so it turns super soft.",
          "Blend 1/2 cup no-salt crushed tomato sauce with 2 tbsp cooked soft red lentils and 1 tsp olive oil.",
          "Drain pasta and toss warmly in the smooth red sauce until every tube is coated.",
          "Cool until comfortably warm before placing 3–4 large pieces on baby's tray.",
        ],
        momTip: "Big pasta shapes like penne or rigatoni are the easiest for 6-month-olds to pick up themselves.",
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
