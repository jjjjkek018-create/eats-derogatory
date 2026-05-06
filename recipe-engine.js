// recipe-engine.js — drop this into every recipe page
(function() {
  const recipeId = document.querySelector('meta[name="recipe-id"]')?.content || 
                   document.body.dataset.recipeId ||
                   window.location.pathname.split('/').pop().replace('.html', '');

  const allRecipes = {
    'bean-noodle-soup': {
      baseServings: 1,
      ingredients: {
        en: [
          { name: "Mung bean vermicelli (glass noodles)", amount: 1, unit: "bundle", scale: false },
          { name: "Chicken broth cubes", amount: 3, unit: "", scale: false },
          { name: "Butter", amount: 4, unit: "knobs", scale: true },
          { name: "Onion, large", amount: 1, unit: "", scale: false },
          { name: "Garlic cloves", amount: 4, unit: "", scale: false },
          { name: "Stewed rooster meat, cooked and soft", amount: 150, unit: "g", scale: true },
          { name: "Sun-dried tomatoes", amount: 1, unit: "handful", scale: false },
          { name: "Tomato paste", amount: 1.5, unit: "tbsp", scale: true },
          { name: "Cumin", amount: 0.5, unit: "tsp", scale: false },
          { name: "Coriander", amount: 0.5, unit: "tsp", scale: false },
          { name: "Smoked paprika", amount: 0.5, unit: "tsp", scale: false },
          { name: "Black pepper", amount: 1, unit: "crack", scale: false },
          { name: "Bay leaf", amount: 1, unit: "", scale: false },
          { name: "Soy sauce", amount: 1, unit: "splash", scale: false },
          { name: "Egg", amount: 1, unit: "", scale: true },
          { name: "Marinated tomatoes, for serving", amount: 1, unit: "small bowl", scale: false },
          { name: "Salt", amount: 1, unit: "pinch", scale: false }
        ],
        uk: [
          { name: "Фунчоза (скляна локшина)", amount: 1, unit: "пучок", scale: false },
          { name: "Курячі бульйонні кубики", amount: 3, unit: "", scale: false },
          { name: "Вершкове масло", amount: 4, unit: "шматочки", scale: true },
          { name: "Цибуля, велика", amount: 1, unit: "", scale: false },
          { name: "Зубчики часнику", amount: 4, unit: "", scale: false },
          { name: "Тушковане м'ясо півня, готове і м'яке", amount: 150, unit: "г", scale: true },
          { name: "В'ялені помідори", amount: 1, unit: "жменя", scale: false },
          { name: "Томатна паста", amount: 1.5, unit: "ст. л.", scale: true },
          { name: "Кумин", amount: 0.5, unit: "ч. л.", scale: false },
          { name: "Коріандр", amount: 0.5, unit: "ч. л.", scale: false },
          { name: "Копчена паприка", amount: 0.5, unit: "ч. л.", scale: false },
          { name: "Чорний перець", amount: 1, unit: "щіпка", scale: false },
          { name: "Лавровий лист", amount: 1, unit: "", scale: false },
          { name: "Соєвий соус", amount: 1, unit: "крапля", scale: false },
          { name: "Яйце", amount: 1, unit: "", scale: true },
          { name: "Мариновані помідори, для подачі", amount: 1, unit: "маленька миска", scale: false },
          { name: "Сіль", amount: 1, unit: "дрібка", scale: false }
        ]
      }
    },
    'onion-pasta': {
      baseServings: 2,
      ingredients: {
        en: [
          { name: "Onions, large", amount: 2, unit: "", scale: true },
          { name: "Butter, for onions", amount: 3, unit: "tbsp", scale: true },
          { name: "Salt", amount: 1, unit: "pinch", scale: false },
          { name: "Water or broth, for deglazing", amount: 1, unit: "splash", scale: false },
          { name: "Pasta (bucatini, tagliatelle, fettuccine)", amount: 225, unit: "g", scale: true },
          { name: "Kefir, room temperature", amount: 175, unit: "g", scale: true },
          { name: "Butter, cold, cut into small cubes", amount: 2, unit: "tbsp", scale: true },
          { name: "Garlic cloves, minced", amount: 2.5, unit: "", scale: false },
          { name: "Grated hard cheese (Parmesan, Pecorino)", amount: 0.5, unit: "cup", scale: true },
          { name: "Lemon zest", amount: 1, unit: "tsp", scale: false },
          { name: "Lemon juice, for finishing", amount: 1, unit: "squeeze", scale: false },
          { name: "Black pepper", amount: 1, unit: "crack", scale: false },
          { name: "Fresh herbs (parsley, chives, dill)", amount: 1, unit: "handful", scale: false },
          { name: "Extra cheese, for grating", amount: 1, unit: "block", scale: false }
        ],
        uk: [
          { name: "Цибуля, велика", amount: 2, unit: "", scale: true },
          { name: "Вершкове масло, для цибулі", amount: 3, unit: "ст. л.", scale: true },
          { name: "Сіль", amount: 1, unit: "дрібка", scale: false },
          { name: "Вода або бульйон, для деглазування", amount: 1, unit: "крапля", scale: false },
          { name: "Паста (букатіні, тальятелле, фетучіні)", amount: 225, unit: "г", scale: true },
          { name: "Кефір, кімнатної температури", amount: 175, unit: "г", scale: true },
          { name: "Вершкове масло, холодне, кубиками", amount: 2, unit: "ст. л.", scale: true },
          { name: "Зубчики часнику, подрібнені", amount: 2.5, unit: "", scale: false },
          { name: "Тертий твердий сир (пармезан, пекоріно)", amount: 0.5, unit: "склянки", scale: true },
          { name: "Лимонна цедра", amount: 1, unit: "ч. л.", scale: false },
          { name: "Лимонний сік, для фінішу", amount: 1, unit: "крапля", scale: false },
          { name: "Чорний перець", amount: 1, unit: "щіпка", scale: false },
          { name: "Свіжа зелень (петрушка, шніт-цибуля, кріп)", amount: 1, unit: "жменя", scale: false },
          { name: "Додатковий сир, для натирання", amount: 1, unit: "шматок", scale: false }
        ]
      }
    },
    'carrot-soup': {
      baseServings: 3,
      ingredients: {
        en: [
          { name: "Carrots, peeled and sliced", amount: 300, unit: "g", scale: true, section: "Soup" },
          { name: "Red lentils, rinsed thoroughly", amount: 150, unit: "g", scale: true, section: "Soup" },
          { name: "Onion, diced", amount: 1, unit: "", scale: true, section: "Soup" },
          { name: "Garlic cloves, minced", amount: 2.5, unit: "", scale: false, section: "Soup" },
          { name: "Butter or oil", amount: 1, unit: "tbsp", scale: true, section: "Soup" },
          { name: "Chicken or vegetable broth", amount: 4, unit: "cups", scale: true, section: "Soup" },
          { name: "Water, if needed", amount: 0.5, unit: "cup", scale: false, section: "Soup" },
          { name: "Kefir or cream, for finishing", amount: 0.5, unit: "cup", scale: true, section: "Soup" },
          { name: "Ground cumin", amount: 1, unit: "tsp", scale: false, section: "Soup" },
          { name: "Ground coriander", amount: 0.5, unit: "tsp", scale: false, section: "Soup" },
          { name: "Turmeric (optional)", amount: 0.25, unit: "tsp", scale: false, section: "Soup" },
          { name: "Chili flakes (optional)", amount: 1, unit: "pinch", scale: false, section: "Soup" },
          { name: "Salt and black pepper", amount: 1, unit: "to taste", scale: false, section: "Soup" },
          { name: "Lemon juice, for finishing", amount: 1, unit: "tbsp", scale: false, section: "Soup" },
          { name: "Toasted pumpkin seeds or croutons", amount: 1, unit: "handful", scale: false, section: "Soup" },
          { name: "Fresh parsley or dill, chopped", amount: 1, unit: "handful", scale: false, section: "Soup" },
          { name: "All-purpose flour", amount: 300, unit: "g", scale: true, section: "Naan" },
          { name: "Baking powder", amount: 1, unit: "tsp", scale: false, section: "Naan" },
          { name: "Baking soda", amount: 0.5, unit: "tsp", scale: false, section: "Naan" },
          { name: "Salt", amount: 1, unit: "tsp", scale: false, section: "Naan" },
          { name: "Sugar", amount: 1, unit: "tsp", scale: false, section: "Naan" },
          { name: "Warm water", amount: 150, unit: "ml", scale: true, section: "Naan" },
          { name: "Oil or melted butter", amount: 2, unit: "tbsp", scale: true, section: "Naan" },
          { name: "Garlic cloves, minced (for topping)", amount: 5, unit: "", scale: false, section: "Naan" },
          { name: "Fresh parsley or cilantro, chopped (optional)", amount: 1, unit: "handful", scale: false, section: "Naan" },
          { name: "Melted butter, for brushing", amount: 2, unit: "tbsp", scale: false, section: "Naan" }
        ],
        uk: [
          { name: "Морква, очищена та нарізана", amount: 300, unit: "г", scale: true, section: "Суп" },
          { name: "Червона сочевиця, ретельно промита", amount: 150, unit: "г", scale: true, section: "Суп" },
          { name: "Цибуля, нарізана кубиками", amount: 1, unit: "", scale: true, section: "Суп" },
          { name: "Зубчики часнику, подрібнені", amount: 2.5, unit: "", scale: false, section: "Суп" },
          { name: "Вершкове масло або олія", amount: 1, unit: "ст. л.", scale: true, section: "Суп" },
          { name: "Курячий або овочевий бульйон", amount: 4, unit: "склянки", scale: true, section: "Суп" },
          { name: "Вода, за потреби", amount: 0.5, unit: "склянки", scale: false, section: "Суп" },
          { name: "Кефір або вершки, для фінішу", amount: 0.5, unit: "склянки", scale: true, section: "Суп" },
          { name: "Мелений кумин", amount: 1, unit: "ч. л.", scale: false, section: "Суп" },
          { name: "Мелений коріандр", amount: 0.5, unit: "ч. л.", scale: false, section: "Суп" },
          { name: "Куркума (опціонально)", amount: 0.25, unit: "ч. л.", scale: false, section: "Суп" },
          { name: "Пластівці чилі (опціонально)", amount: 1, unit: "дрібка", scale: false, section: "Суп" },
          { name: "Сіль і чорний перець", amount: 1, unit: "за смаком", scale: false, section: "Суп" },
          { name: "Лимонний сік, для фінішу", amount: 1, unit: "ст. л.", scale: false, section: "Суп" },
          { name: "Підсмажене гарбузове насіння або крутони", amount: 1, unit: "жменя", scale: false, section: "Суп" },
          { name: "Свіжа петрушка або кріп, нарізані", amount: 1, unit: "жменя", scale: false, section: "Суп" },
          { name: "Борошно", amount: 300, unit: "г", scale: true, section: "Наан" },
          { name: "Розпушувач", amount: 1, unit: "ч. л.", scale: false, section: "Наан" },
          { name: "Сода", amount: 0.5, unit: "ч. л.", scale: false, section: "Наан" },
          { name: "Сіль", amount: 1, unit: "ч. л.", scale: false, section: "Наан" },
          { name: "Цукор", amount: 1, unit: "ч. л.", scale: false, section: "Наан" },
          { name: "Тепла вода", amount: 150, unit: "мл", scale: true, section: "Наан" },
          { name: "Олія або розтоплене масло", amount: 2, unit: "ст. л.", scale: true, section: "Наан" },
          { name: "Зубчики часнику, подрібнені (для посипання)", amount: 5, unit: "", scale: false, section: "Наан" },
          { name: "Свіжа петрушка або кінза, нарізана (опціонально)", amount: 1, unit: "жменя", scale: false, section: "Наан" },
          { name: "Розтоплене масло, для змащування", amount: 2, unit: "ст. л.", scale: false, section: "Наан" }
        ]
      }
    },
    'gnocchi': {
      baseServings: 3,
      ingredients: {
        en: [
          { name: "Potatoes, Russet or Yukon Gold", amount: 1000, unit: "g", scale: true, section: "Gnocchi" },
          { name: "All-purpose flour", amount: 200, unit: "g", scale: true, section: "Gnocchi" },
          { name: "Egg, large", amount: 1, unit: "", scale: false, section: "Gnocchi" },
          { name: "Salt", amount: 1, unit: "pinch", scale: false, section: "Gnocchi" },
          { name: "Unsalted butter", amount: 70, unit: "g", scale: true, section: "Sauce" },
          { name: "Garlic cloves, minced", amount: 3, unit: "", scale: false, section: "Sauce" },
          { name: "Fresh arugula", amount: 150, unit: "g", scale: true, section: "Sauce" },
          { name: "Greek yogurt, 10% fat", amount: 120, unit: "g", scale: true, section: "Sauce" },
          { name: "Grated hard cheese", amount: 30, unit: "g", scale: true, section: "Sauce" },
          { name: "Freshly cracked black pepper", amount: 1, unit: "crack", scale: false, section: "Sauce" },
          { name: "Whole nutmeg, for grating", amount: 1, unit: "", scale: false, section: "Sauce" },
          { name: "Honey", amount: 3, unit: "tbsp", scale: false, section: "Glaze" },
          { name: "Unsalted butter", amount: 1, unit: "tbsp", scale: false, section: "Glaze" },
          { name: "Coarse black pepper", amount: 1, unit: "heaping tsp", scale: false, section: "Glaze" },
          { name: "Fresh dill, finely chopped", amount: 1, unit: "small handful", scale: false, section: "Finishing" },
          { name: "Microgreens", amount: 1, unit: "small handful", scale: false, section: "Finishing" }
        ],
        uk: [
          { name: "Картопля, розсипчаста", amount: 1000, unit: "г", scale: true, section: "Ньокі" },
          { name: "Борошно", amount: 200, unit: "г", scale: true, section: "Ньокі" },
          { name: "Яйце, велике", amount: 1, unit: "", scale: false, section: "Ньокі" },
          { name: "Сіль", amount: 1, unit: "дрібка", scale: false, section: "Ньокі" },
          { name: "Несолоне вершкове масло", amount: 70, unit: "г", scale: true, section: "Соус" },
          { name: "Зубчики часнику, подрібнені", amount: 3, unit: "", scale: false, section: "Соус" },
          { name: "Свіжа рукола", amount: 150, unit: "г", scale: true, section: "Соус" },
          { name: "Грецький йогурт, 10%", amount: 120, unit: "г", scale: true, section: "Соус" },
          { name: "Тертий твердий сир", amount: 30, unit: "г", scale: true, section: "Соус" },
          { name: "Свіжозмелений чорний перець", amount: 1, unit: "щіпка", scale: false, section: "Соус" },
          { name: "Мускатний горіх, для натирання", amount: 1, unit: "", scale: false, section: "Соус" },
          { name: "Мед", amount: 3, unit: "ст. л.", scale: false, section: "Глазур" },
          { name: "Несолоне вершкове масло", amount: 1, unit: "ст. л.", scale: false, section: "Глазур" },
          { name: "Грубий чорний перець", amount: 1, unit: "щедра ч. л.", scale: false, section: "Глазур" },
          { name: "Свіжий кріп, дрібно нарізаний", amount: 1, unit: "маленька жменя", scale: false, section: "Фініш" },
          { name: "Мікрозелень", amount: 1, unit: "маленька жменя", scale: false, section: "Фініш" }
        ]
      }
    },
    'rice-beans': {
      baseServings: 1,
      ingredients: {
        en: [
          { name: "Rice, rinsed", amount: 1, unit: "cup", scale: true, section: "Rice" },
          { name: "Butter", amount: 2, unit: "tbsp", scale: true, section: "Rice" },
          { name: "Garlic clove, minced", amount: 1, unit: "", scale: false, section: "Rice" },
          { name: "Bay leaf", amount: 1, unit: "", scale: false, section: "Rice" },
          { name: "Salt", amount: 1, unit: "pinch", scale: false, section: "Rice" },
          { name: "White beans in tomato sauce", amount: 1, unit: "can", scale: false, section: "Beans" },
          { name: "Olive oil or butter", amount: 1, unit: "tbsp", scale: false, section: "Beans" },
          { name: "Onion, small, finely diced", amount: 0.5, unit: "", scale: false, section: "Beans" },
          { name: "Garlic clove, minced", amount: 1, unit: "", scale: false, section: "Beans" },
          { name: "Smoked paprika", amount: 1, unit: "pinch", scale: false, section: "Beans" },
          { name: "Vinegar or lemon juice", amount: 1, unit: "tiny splash", scale: false, section: "Beans" },
          { name: "Greek yogurt", amount: 0.5, unit: "cup", scale: true, section: "Yogurt" },
          { name: "Lemon juice", amount: 1, unit: "squeeze", scale: false, section: "Yogurt" },
          { name: "Fresh or dried herbs", amount: 1, unit: "pinch", scale: false, section: "Yogurt" },
          { name: "Eggs", amount: 1.5, unit: "", scale: true, section: "Egg" },
          { name: "Butter, for frying", amount: 1, unit: "generous knob", scale: false, section: "Egg" },
          { name: "Honey", amount: 1, unit: "tbsp", scale: false, section: "Drizzle" },
          { name: "Chile flakes or hot sauce", amount: 1, unit: "pinch", scale: false, section: "Drizzle" },
          { name: "Fresh herbs, chopped", amount: 1, unit: "handful", scale: false, section: "Finishing" },
          { name: "Flaky salt (optional)", amount: 1, unit: "pinch", scale: false, section: "Finishing" }
        ],
        uk: [
          { name: "Рис, промитий", amount: 1, unit: "склянка", scale: true, section: "Рис" },
          { name: "Вершкове масло", amount: 2, unit: "ст. л.", scale: true, section: "Рис" },
          { name: "Зубчик часнику, подрібнений", amount: 1, unit: "", scale: false, section: "Рис" },
          { name: "Лавровий лист", amount: 1, unit: "", scale: false, section: "Рис" },
          { name: "Сіль", amount: 1, unit: "дрібка", scale: false, section: "Рис" },
          { name: "Біла квасоля в томатному соусі", amount: 1, unit: "банка", scale: false, section: "Квасоля" },
          { name: "Оливкова олія або масло", amount: 1, unit: "ст. л.", scale: false, section: "Квасоля" },
          { name: "Цибуля, маленька, дрібно нарізана", amount: 0.5, unit: "", scale: false, section: "Квасоля" },
          { name: "Зубчик часнику, подрібнений", amount: 1, unit: "", scale: false, section: "Квасоля" },
          { name: "Копчена паприка", amount: 1, unit: "дрібка", scale: false, section: "Квасоля" },
          { name: "Оцет або лимонний сік", amount: 1, unit: "маленька крапля", scale: false, section: "Квасоля" },
          { name: "Грецький йогурт", amount: 0.5, unit: "склянки", scale: true, section: "Йогурт" },
          { name: "Лимонний сік", amount: 1, unit: "крапля", scale: false, section: "Йогурт" },
          { name: "Свіжі або сушені трави", amount: 1, unit: "дрібка", scale: false, section: "Йогурт" },
          { name: "Яйця", amount: 1.5, unit: "", scale: true, section: "Яйце" },
          { name: "Вершкове масло, для смаження", amount: 1, unit: "щедрий шматочок", scale: false, section: "Яйце" },
          { name: "Мед", amount: 1, unit: "ст. л.", scale: false, section: "Drizzle" },
          { name: "Пластівці чилі або гострий соус", amount: 1, unit: "дрібка", scale: false, section: "Drizzle" },
          { name: "Свіжа зелень, нарізана", amount: 1, unit: "жменя", scale: false, section: "Фініш" },
          { name: "Пластівчаста сіль (опціонально)", amount: 1, unit: "дрібка", scale: false, section: "Фініш" }
        ]
      }
    },
    'beet-bowl': {
      baseServings: 3,
      ingredients: {
        en: [
          { name: "Boiled beetroot", amount: 600, unit: "g", scale: true, section: "Beetroot" },
          { name: "Butter or oil", amount: 1, unit: "tbsp", scale: false, section: "Beetroot" },
          { name: "Adyghe salt", amount: 1, unit: "tsp", scale: false, section: "Beetroot" },
          { name: "White beans in tomato sauce", amount: 400, unit: "g", scale: true, section: "Beans" },
          { name: "Butter or oil", amount: 2, unit: "tbsp", scale: false, section: "Beans" },
          { name: "Smoked paprika (optional)", amount: 0.5, unit: "tsp", scale: false, section: "Beans" },
          { name: "Black pepper", amount: 1, unit: "crack", scale: false, section: "Beans" },
          { name: "Greek yogurt", amount: 240, unit: "g", scale: true, section: "Yogurt" },
          { name: "Adyghe salt", amount: 0.25, unit: "tsp", scale: false, section: "Yogurt" },
          { name: "Lemon juice", amount: 1, unit: "tsp", scale: false, section: "Yogurt" },
          { name: "Water, to thin", amount: 1.5, unit: "tsp", scale: false, section: "Yogurt" },
          { name: "Eggs", amount: 4.5, unit: "", scale: true, section: "Eggs" },
          { name: "Vinegar", amount: 2, unit: "tbsp", scale: false, section: "Eggs" },
          { name: "Honey", amount: 2, unit: "tbsp", scale: false, section: "Drizzle" },
          { name: "Chile flakes or hot sauce", amount: 1, unit: "pinch", scale: false, section: "Drizzle" },
          { name: "Ripe avocados", amount: 2, unit: "", scale: true, section: "Avocado" },
          { name: "Flaky salt", amount: 1, unit: "pinch", scale: false, section: "Avocado" },
          { name: "Lemon juice", amount: 1, unit: "squeeze", scale: false, section: "Avocado" },
          { name: "Fresh dill, roughly chopped", amount: 1, unit: "small handful", scale: false, section: "Finishing" },
          { name: "Flaky salt, for scattering", amount: 1, unit: "pinch", scale: false, section: "Finishing" },
          { name: "Black pepper, for cracking", amount: 1, unit: "crack", scale: false, section: "Finishing" }
        ],
        uk: [
          { name: "Варений буряк", amount: 600, unit: "г", scale: true, section: "Буряк" },
          { name: "Вершкове масло або олія", amount: 1, unit: "ст. л.", scale: false, section: "Буряк" },
          { name: "Адигейська сіль", amount: 1, unit: "ч. л.", scale: false, section: "Буряк" },
          { name: "Біла квасоля в томатному соусі", amount: 400, unit: "г", scale: true, section: "Квасоля" },
          { name: "Вершкове масло або олія", amount: 2, unit: "ст. л.", scale: false, section: "Квасоля" },
          { name: "Копчена паприка (опціонально)", amount: 0.5, unit: "ч. л.", scale: false, section: "Квасоля" },
          { name: "Чорний перець", amount: 1, unit: "щіпка", scale: false, section: "Квасоля" },
          { name: "Грецький йогурт", amount: 240, unit: "г", scale: true, section: "Йогурт" },
          { name: "Адигейська сіль", amount: 0.25, unit: "ч. л.", scale: false, section: "Йогурт" },
          { name: "Лимонний сік", amount: 1, unit: "ч. л.", scale: false, section: "Йогурт" },
          { name: "Вода, для розрідження", amount: 1.5, unit: "ч. л.", scale: false, section: "Йогурт" },
          { name: "Яйця", amount: 4.5, unit: "", scale: true, section: "Яйця" },
          { name: "Оцет", amount: 2, unit: "ст. л.", scale: false, section: "Яйця" },
          { name: "Мед", amount: 2, unit: "ст. л.", scale: false, section: "Drizzle" },
          { name: "Пластівці чилі або гострий соус", amount: 1, unit: "дрібка", scale: false, section: "Drizzle" },
          { name: "Стиглі авокадо", amount: 2, unit: "", scale: true, section: "Авокадо" },
          { name: "Пластівчаста сіль", amount: 1, unit: "дрібка", scale: false, section: "Авокадо" },
          { name: "Лимонний сік", amount: 1, unit: "крапля", scale: false, section: "Авокадо" },
          { name: "Свіжий кріп, грубо нарізаний", amount: 1, unit: "маленька жменя", scale: false, section: "Фініш" },
          { name: "Пластівчаста сіль, для посипання", amount: 1, unit: "дрібка", scale: false, section: "Фініш" },
          { name: "Чорний перець, для помелу", amount: 1, unit: "щіпка", scale: false, section: "Фініш" }
        ]
      }
    },
    'meditterean-rice': {
      baseServings: 2,
      ingredients: {
        en: [
          { name: "Long-grain white rice", amount: 1, unit: "cup", scale: true, section: "Rice & Lentil Base" },
          { name: "Red lentils, rinsed well", amount: 0.5, unit: "cup", scale: true, section: "Rice & Lentil Base" },
          { name: "Olive oil or butter", amount: 2, unit: "tbsp", scale: true, section: "Rice & Lentil Base" },
          { name: "Onion, finely diced", amount: 1, unit: "medium", scale: false, section: "Rice & Lentil Base" },
          { name: "Garlic cloves, minced", amount: 2, unit: "", scale: false, section: "Rice & Lentil Base" },
          { name: "Tomato paste", amount: 2, unit: "tbsp", scale: false, section: "Rice & Lentil Base" },
          { name: "Paprika", amount: 1, unit: "tsp", scale: false, section: "Rice & Lentil Base" },
          { name: "Cinnamon or cumin (optional)", amount: 0.5, unit: "tsp", scale: false, section: "Rice & Lentil Base" },
          { name: "Vegetable or chicken broth", amount: 2.5, unit: "cups", scale: true, section: "Rice & Lentil Base" },
          { name: "Salt & black pepper", amount: 1, unit: "to taste", scale: false, section: "Rice & Lentil Base" },
          { name: "Greek yogurt", amount: 0.5, unit: "cup", scale: true, section: "Yogurt Sauce" },
          { name: "Olive oil", amount: 1, unit: "tbsp", scale: false, section: "Yogurt Sauce" },
          { name: "Dried mint, crumbled", amount: 0.5, unit: "tsp", scale: false, section: "Yogurt Sauce" },
          { name: "Salt", amount: 1, unit: "pinch", scale: false, section: "Yogurt Sauce" },
          { name: "Grated Parmesan or hard cheese", amount: 1, unit: "generous handful", scale: false, section: "Garnish" },
          { name: "Fresh parsley or dried oregano", amount: 1, unit: "handful", scale: false, section: "Garnish" }
        ],
        uk: [
          { name: "Довгозернистий білий рис", amount: 1, unit: "склянка", scale: true, section: "Рисово-сочевична основа" },
          { name: "Червона сочевиця, добре промита", amount: 0.5, unit: "склянки", scale: true, section: "Рисово-сочевична основа" },
          { name: "Оливкова олія або масло", amount: 2, unit: "ст. л.", scale: true, section: "Рисово-сочевична основа" },
          { name: "Цибуля, дрібно нарізана", amount: 1, unit: "середня", scale: false, section: "Рисово-сочевична основа" },
          { name: "Зубчики часнику, подрібнені", amount: 2, unit: "", scale: false, section: "Рисово-сочевична основа" },
          { name: "Томатна паста", amount: 2, unit: "ст. л.", scale: false, section: "Рисово-сочевична основа" },
          { name: "Паприка", amount: 1, unit: "ч. л.", scale: false, section: "Рисово-сочевична основа" },
          { name: "Кориця або кумин (опціонально)", amount: 0.5, unit: "ч. л.", scale: false, section: "Рисово-сочевична основа" },
          { name: "Овочевий або курячий бульйон", amount: 2.5, unit: "склянки", scale: true, section: "Рисово-сочевична основа" },
          { name: "Сіль і чорний перець", amount: 1, unit: "за смаком", scale: false, section: "Рисово-сочевична основа" },
          { name: "Грецький йогурт", amount: 0.5, unit: "склянки", scale: true, section: "Йогуртовий соус" },
          { name: "Оливкова олія", amount: 1, unit: "ст. л.", scale: false, section: "Йогуртовий соус" },
          { name: "Сушена м'ята, розкришена", amount: 0.5, unit: "ч. л.", scale: false, section: "Йогуртовий соус" },
          { name: "Сіль", amount: 1, unit: "дрібка", scale: false, section: "Йогуртовий соус" },
          { name: "Тертий пармезан або твердий сир", amount: 1, unit: "щедра жменя", scale: false, section: "Гарнір" },
          { name: "Свіжа петрушка або сушений орегано", amount: 1, unit: "жменя", scale: false, section: "Гарнір" }
        ]
      }
    },
    'pasta': {
      baseServings: 2,
      ingredients: {
        en: [
          { name: "Gemelli pasta (or Fusilli/Cavatappi)", amount: 200, unit: "g", scale: true, section: "Pasta" },
          { name: "Salt, for boiling water", amount: 1, unit: "tbsp", scale: false, section: "Pasta" },
          { name: "Olive oil", amount: 2, unit: "tbsp", scale: true, section: "Sauce" },
          { name: "Onion, small, finely diced", amount: 1, unit: "", scale: false, section: "Sauce" },
          { name: "Garlic cloves, minced", amount: 2, unit: "", scale: false, section: "Sauce" },
          { name: "Red pepper flakes (optional)", amount: 0.5, unit: "tsp", scale: false, section: "Sauce" },
          { name: "Crushed tomatoes", amount: 400, unit: "g", scale: true, section: "Sauce" },
          { name: "Tomato paste", amount: 1, unit: "tbsp", scale: false, section: "Sauce" },
          { name: "Dried oregano", amount: 1, unit: "tsp", scale: false, section: "Sauce" },
          { name: "Salt & black pepper", amount: 1, unit: "to taste", scale: false, section: "Sauce" },
          { name: "Reserved pasta water", amount: 0.25, unit: "cup", scale: false, section: "Sauce" },
          { name: "Parmesan cheese, freshly grated", amount: 0.5, unit: "cup", scale: true, section: "Garnish" },
          { name: "Scallions, green parts only", amount: 3.5, unit: "", scale: true, section: "Garnish" },
          { name: "Fresh black pepper", amount: 1, unit: "crack", scale: false, section: "Garnish" }
        ],
        uk: [
          { name: "Паста джемеллі (або фузіллі/каватаппі)", amount: 200, unit: "г", scale: true, section: "Паста" },
          { name: "Сіль, для варіння", amount: 1, unit: "ст. л.", scale: false, section: "Паста" },
          { name: "Оливкова олія", amount: 2, unit: "ст. л.", scale: true, section: "Соус" },
          { name: "Цибуля, маленька, дрібно нарізана", amount: 1, unit: "", scale: false, section: "Соус" },
          { name: "Зубчики часнику, подрібнені", amount: 2, unit: "", scale: false, section: "Соус" },
          { name: "Пластівці червоного перцю (опціонально)", amount: 0.5, unit: "ч. л.", scale: false, section: "Соус" },
          { name: "Подрібнені томати", amount: 400, unit: "г", scale: true, section: "Соус" },
          { name: "Томатна паста", amount: 1, unit: "ст. л.", scale: false, section: "Соус" },
          { name: "Сушений орегано", amount: 1, unit: "ч. л.", scale: false, section: "Соус" },
          { name: "Сіль і чорний перець", amount: 1, unit: "за смаком", scale: false, section: "Соус" },
          { name: "Збережена вода з-під пасти", amount: 0.25, unit: "склянки", scale: false, section: "Соус" },
          { name: "Пармезан, свіжонатертий", amount: 0.5, unit: "склянки", scale: true, section: "Гарнір" },
          { name: "Зелена цибуля, тільки зелені частини", amount: 3.5, unit: "", scale: true, section: "Гарнір" },
          { name: "Свіжозмелений чорний перець", amount: 1, unit: "щіпка", scale: false, section: "Гарнір" }
        ]
      }
    }
  };

  const recipe = allRecipes[recipeId];
  if (!recipe) { console.warn('Recipe not found:', recipeId); return; }

  let currentLang = localStorage.getItem('eats-lang') || 'en';
  let servings = recipe.baseServings;

  function formatAmount(item, servings) {
    if (!item.scale) return item.amount;
    const scaled = (item.amount / recipe.baseServings) * servings;
    if (Number.isInteger(scaled)) return scaled;
    return parseFloat(scaled.toFixed(1));
  }

  function renderIngredients() {
    const section = document.getElementById('ingredientsSection');
    if (!section) return;
    const list = recipe.ingredients[currentLang] || recipe.ingredients.en;
    
    let html = '<h2 data-lang="en">Ingredients</h2><h2 data-lang="uk" style="display:none;">Інгредієнти</h2>';
    
    const hasSections = list.some(item => item.section);
    let currentSection = null;
    
    if (hasSections) {
      list.forEach(item => {
        if (item.section !== currentSection) {
          if (currentSection) html += '</ul>';
          currentSection = item.section;
          html += `<h3>${currentSection}</h3><ul>`;
        }
        const display = formatAmount(item, servings);
        const unitText = item.unit ? ' ' + item.unit : '';
        html += `<li><span class="ingredient-amount">${display}${unitText}</span> ${item.name}</li>`;
      });
      html += '</ul>';
    } else {
      html += '<ul>';
      list.forEach(item => {
        const display = formatAmount(item, servings);
        const unitText = item.unit ? ' ' + item.unit : '';
        html += `<li><span class="ingredient-amount">${display}${unitText}</span> ${item.name}</li>`;
      });
      html += '</ul>';
    }
    
    section.innerHTML = html;
    updateLangDisplay();
  }

  function updateLangDisplay() {
    document.querySelectorAll('[data-lang]').forEach(el => {
      el.style.display = el.dataset.lang === currentLang ? '' : 'none';
    });
  }

  function switchLang(lang) {
    currentLang = lang;
    localStorage.setItem('eats-lang', lang);
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
      langToggle.innerHTML = lang === 'en' ? '<span>укр</span>' : '<span>eng</span>';
    }
    renderIngredients();
  }

  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      switchLang(currentLang === 'en' ? 'uk' : 'en');
    });
  }

  const servingDown = document.getElementById('servingDown');
  const servingUp = document.getElementById('servingUp');
  const servingCount = document.getElementById('servingCount');

  if (servingDown) {
    servingDown.addEventListener('click', () => {
      if (servings > 1) {
        servings--;
        servingCount.textContent = servings;
        renderIngredients();
      }
    });
  }

  if (servingUp) {
    servingUp.addEventListener('click', () => {
      servings++;
      servingCount.textContent = servings;
      renderIngredients();
    });
  }

  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    function setTheme(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      themeToggle.innerHTML = theme === 'dark' 
        ? '<span class="icon">🌙</span><span>light</span>' 
        : '<span class="icon">☀️</span><span>dark</span>';
      localStorage.setItem('eats-theme', theme);
    }
    
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
    
    setTheme(localStorage.getItem('eats-theme') || 'light');
  }

  switchLang(currentLang);
  renderIngredients();
})();