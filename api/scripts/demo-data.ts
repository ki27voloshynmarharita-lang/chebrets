import type { DishInput, Role, TableInput } from "@chebrets/contracts";

type DemoDish = Pick<DishInput, "title" | "description" | "price" | "weightGrams" | "diets"> & Partial<Pick<DishInput, "isAvailable">>;

interface DemoCategory {
  title: string;
  dishes: DemoDish[];
}

interface DemoAccount {
  name: string;
  email: string;
  phone: string;
  role: Role;
}

export const ACCOUNTS: DemoAccount[] = [
  { name: "Адміністрація закладу", email: "staff@chebrets.test", phone: "+380500000001", role: "staff" },
  { name: "Гість Демонстраційний", email: "guest@chebrets.test", phone: "+380500000002", role: "guest" },
];

export const TABLES: Omit<TableInput, "isActive">[] = [
  { label: "Столик 1", seats: 2, zone: "hall" },
  { label: "Столик 2", seats: 2, zone: "hall" },
  { label: "Столик 3", seats: 4, zone: "hall" },
  { label: "Столик 4", seats: 4, zone: "hall" },
  { label: "Столик 5", seats: 8, zone: "hall" },
  { label: "Тераса 1", seats: 2, zone: "terrace" },
  { label: "Тераса 2", seats: 4, zone: "terrace" },
  { label: "Тераса 3", seats: 6, zone: "terrace" },
  { label: "Стійка", seats: 1, zone: "bar" },
];

export const MENU: DemoCategory[] = [
  {
    title: "Закуски",
    dishes: [
      {
        title: "Паштет із качиної печінки",
        description: "З вишневим соусом і підсмаженим житнім хлібом.",
        price: 18500,
        weightGrams: 180,
        diets: [],
      },
      {
        title: "Запечений буряк із бринзою",
        description: "Буряк, овеча бринза, волоський горіх, мед і чебрець.",
        price: 16500,
        weightGrams: 220,
        diets: ["vegetarian", "gluten-free"],
      },
      {
        title: "Хумус із гарбуза",
        description: "З гарбузовим насінням, олією та овочами.",
        price: 14500,
        weightGrams: 230,
        diets: ["vegan", "vegetarian", "gluten-free"],
      },
      {
        title: "Оселедець із печеною картоплею",
        description: "Малосольний оселедець, маринована цибуля, кріп.",
        price: 17500,
        weightGrams: 250,
        diets: ["gluten-free"],
      },
    ],
  },
  {
    title: "Супи",
    dishes: [
      {
        title: "Борщ із копченою грушею",
        description: "На яловичому бульйоні, зі сметаною й часниковою пампушкою.",
        price: 16900,
        weightGrams: 400,
        diets: [],
      },
      {
        title: "Грибна юшка",
        description: "Білі гриби, перлова крупа, корінь петрушки.",
        price: 15900,
        weightGrams: 350,
        diets: ["vegan", "vegetarian"],
      },
      {
        title: "Гострий бограч",
        description: "Яловичина, копчене сало, паприка й картопля.",
        price: 19500,
        weightGrams: 400,
        diets: ["spicy", "gluten-free"],
      },
    ],
  },
  {
    title: "Основні страви",
    dishes: [
      {
        title: "Вареники з картоплею і грибами",
        description: "Подаються зі смаженою цибулею та сметаною.",
        price: 17900,
        weightGrams: 300,
        diets: ["vegetarian"],
      },
      {
        title: "Качина ніжка з тушкованою капустою",
        description: "Томлена 6 годин, із яблуком і кмином.",
        price: 34500,
        weightGrams: 380,
        diets: ["gluten-free"],
      },
      {
        title: "Короп у сметані",
        description: "Запечений із цибулею, з молодою картоплею.",
        price: 29500,
        weightGrams: 400,
        diets: ["gluten-free"],
      },
      {
        title: "Банош із бринзою",
        description: "Кукурудзяна крупа на вершках, бринза, шкварки.",
        price: 18900,
        weightGrams: 320,
        diets: ["gluten-free"],
      },
      {
        title: "Голубці з гречкою й грибами",
        description: "У томатному соусі з паприкою.",
        price: 16900,
        weightGrams: 320,
        diets: ["vegan", "vegetarian", "gluten-free"],
      },
      {
        title: "Реберця в сливовому соусі",
        description: "Свинячі ребра, слива, копчена паприка, чилі.",
        price: 32900,
        weightGrams: 450,
        diets: ["spicy"],
        isAvailable: false,
      },
    ],
  },
  {
    title: "Десерти",
    dishes: [
      {
        title: "Сирник з апельсиновою цедрою",
        description: "Запечений домашній сир із вершковим кремом.",
        price: 14500,
        weightGrams: 160,
        diets: ["vegetarian"],
      },
      {
        title: "Маковий торт без борошна",
        description: "Мак, мигдаль, заварний крем на рослинному молоці.",
        price: 15500,
        weightGrams: 150,
        diets: ["vegan", "vegetarian", "gluten-free"],
      },
      {
        title: "Печене яблуко з медом",
        description: "З горіхами, корицею й ванільним морозивом.",
        price: 12500,
        weightGrams: 200,
        diets: ["vegetarian", "gluten-free"],
      },
    ],
  },
  {
    title: "Напої",
    dishes: [
      {
        title: "Чай із чебрецю",
        description: "Карпатський збір із медом, чайник на двох.",
        price: 8500,
        weightGrams: 500,
        diets: ["vegetarian", "gluten-free"],
      },
      {
        title: "Узвар",
        description: "Сушені груші, яблука й чорнослив.",
        price: 6500,
        weightGrams: 300,
        diets: ["vegan", "vegetarian", "gluten-free"],
      },
      {
        title: "Лимонад із обліпихою",
        description: "Обліпиха, імбир, розмарин.",
        price: 9500,
        weightGrams: 400,
        diets: ["vegan", "vegetarian", "gluten-free"],
      },
    ],
  },
];
