
export type Category = "main" | "side" | "soup";

export type Dish = {
  id: number;
  name: string;
  category: Category;
  recipeUrl: string | null;
};

export const dishes: Dish[] = [
  { id: 1, name: "鶏の照り焼き", category: "main", recipeUrl: null },
  { id: 2, name: "ハンバーグ", category: "main", recipeUrl: null },
  { id: 3, name: "生姜焼き", category: "main", recipeUrl: null },
  { id: 4, name: "鮭の塩焼き", category: "main", recipeUrl: null },
  { id: 5, name: "肉じゃが", category: "main", recipeUrl: null },

  { id: 6, name: "ほうれん草のおひたし", category: "side", recipeUrl: null },
  { id: 7, name: "ポテトサラダ", category: "side", recipeUrl: null },
  { id: 8, name: "きんぴらごぼう", category: "side", recipeUrl: null },
  { id: 9, name: "冷奴", category: "side", recipeUrl: null },
  { id: 10, name: "卵焼き", category: "side", recipeUrl: null },

  { id: 11, name: "豆腐とわかめの味噌汁", category: "soup", recipeUrl: null },
  { id: 12, name: "豚汁", category: "soup", recipeUrl: null },
  { id: 13, name: "玉ねぎの味噌汁", category: "soup", recipeUrl: null },
  { id: 14, name: "わかめスープ", category: "soup", recipeUrl: null },
  { id: 15, name: "コンソメスープ", category: "soup", recipeUrl: null },
];
