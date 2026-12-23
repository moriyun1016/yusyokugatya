
"use client";

import { useEffect, useMemo, useState } from "react";

type Category = "main" | "side" | "soup";

type Dish = {
  id: number;
  name: string;
  category: Category;
  recipeUrl: string | null;
};

// ガチャの抽選処理
function useReel(dishes: Dish[]) {
  const [index, setIndex] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);

  useEffect(() => {
    if (!isSpinning || dishes.length === 0) return;

    const timer = window.setInterval(() => {
      setIndex(Math.floor(Math.random() * dishes.length));
    }, 100);

    return () => window.clearInterval(timer);
  }, [isSpinning, dishes.length]);

  const result = dishes[index] ?? null;

  return {
    result,
    isSpinning,
    setIsSpinning,
  };
}

export default function Home() {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // APIから料理データを取得
  useEffect(() => {
    const fetchDishes = async () => {
      try {
        const response = await fetch("/api/dishes");

        if (!response.ok) {
          throw new Error("料理データの取得に失敗しました");
        }

        const data = await response.json();
        setDishes(data.dishes);
      } catch (err) {
        setError("料理データを読み込めませんでした");
      } finally {
        setLoading(false);
      }
    };

    fetchDishes();
  }, []);

  // カテゴリごとに料理を分類
  const mainDishes = useMemo(
    () => dishes.filter((dish) => dish.category === "main"),
    [dishes]
  );

  const sideDishes = useMemo(
    () => dishes.filter((dish) => dish.category === "side"),
    [dishes]
  );

  const soups = useMemo(
    () => dishes.filter((dish) => dish.category === "soup"),
    [dishes]
  );

  const main = useReel(mainDishes);
  const side = useReel(sideDishes);
  const soup = useReel(soups);

  // 全部のガチャを回す
  const spinAll = () => {
    main.setIsSpinning(true);
    side.setIsSpinning(true);
    soup.setIsSpinning(true);
  };

  // 全部のガチャを止める
  const stopAll = () => {
    main.setIsSpinning(false);
    side.setIsSpinning(false);
    soup.setIsSpinning(false);
  };

  const slots = [
    {
      title: "主菜",
      subtitle: "MAIN DISH",
      emoji: "🍖",
      reel: main,
      color: "border-orange-200",
      bg: "bg-orange-50",
    },
    {
      title: "副菜",
      subtitle: "SIDE DISH",
      emoji: "🥗",
      reel: side,
      color: "border-green-200",
      bg: "bg-green-50",
    },
    {
      title: "汁物",
      subtitle: "SOUP",
      emoji: "🍲",
      reel: soup,
      color: "border-yellow-200",
      bg: "bg-yellow-50",
    },
  ];

  // 読み込み中
  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#faf8f1]">
        <p className="text-lg font-bold text-[#81946b]">
          料理を読み込んでいます... 🍳
        </p>
      </main>
    );
  }

  // エラー
  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#faf8f1]">
        <p className="font-bold text-red-500">{error}</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#faf8f1] px-5 py-10 text-[#3d4538]">
      <div className="mx-auto max-w-4xl">

        {/* ヘッダー */}
        <header className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold tracking-[0.3em] text-[#8b9b75]">
            TODAY'S DINNER
          </p>

          <h1 className="text-4xl font-black tracking-wider sm:text-5xl">
            YoruMesi
            <span className="ml-2 text-3xl">🍽️</span>
          </h1>

          <p className="mt-4 text-sm text-gray-500">
            今日の夜ごはんはガチャにおまかせ！
          </p>
        </header>

        {/* ガチャエリア */}
        <section className="grid gap-5 md:grid-cols-3">
          {slots.map((slot) => (
            <div
              key={slot.title}
              className={`rounded-3xl border-2 ${slot.color} ${slot.bg} p-5 shadow-sm`}
            >
              <div className="mb-5 text-center">
                <p className="text-xs font-bold tracking-widest text-gray-400">
                  {slot.subtitle}
                </p>

                <h2 className="mt-1 text-xl font-bold">
                  {slot.emoji} {slot.title}
                </h2>
              </div>

              {/* スロット表示 */}
              <div className="flex min-h-24 items-center justify-center rounded-2xl border-2 border-white bg-white px-3 py-5 shadow-inner">
                <p
                  className={`text-center text-lg font-bold ${
                    slot.reel.isSpinning ? "animate-pulse" : ""
                  }`}
                >
                  {slot.reel.result?.name ?? "料理がありません"}
                </p>
              </div>

              {/* ストップボタン */}
              <button
                onClick={() =>
                  slot.reel.setIsSpinning(!slot.reel.isSpinning)
                }
                disabled={slot.reel.result === null}
                className={`mt-5 w-full rounded-xl py-3 font-bold text-white transition hover:opacity-80 active:scale-95 disabled:opacity-50 ${
                  slot.reel.isSpinning
                    ? "bg-[#d77d61]"
                    : "bg-[#81946b]"
                }`}
              >
                {slot.reel.isSpinning ? "STOP！" : "回す！"}
              </button>

              <p className="mt-3 text-center text-xs text-gray-400">
                {slot.reel.isSpinning
                  ? "好きなタイミングで止めてね！"
                  : "ボタンを押してスタート"}
              </p>
            </div>
          ))}
        </section>

        {/* 全体操作 */}
        <section className="mt-9 rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-center text-lg font-bold">
            🎰 今日の献立を決めよう！
          </h2>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              onClick={spinAll}
              className="rounded-2xl bg-[#81946b] px-6 py-4 font-bold text-white transition hover:bg-[#6d8059] active:scale-95"
            >
              🎲 全部回す！
            </button>

            <button
              onClick={stopAll}
              className="rounded-2xl bg-[#d77d61] px-6 py-4 font-bold text-white transition hover:bg-[#c26950] active:scale-95"
            >
              ✋ 全部ストップ！
            </button>
          </div>
        </section>

        {/* 献立結果 */}
        <section className="mt-8 rounded-3xl border border-[#e7e2d4] bg-[#fffefa] p-6 shadow-sm">
          <h2 className="mb-5 text-center text-xl font-bold">
            ✨ 今日の夕食メニュー
          </h2>

          <div className="space-y-4">
            {slots.map((slot) => (
              <div
                key={slot.title}
                className="flex items-center justify-between border-b border-dashed border-gray-200 pb-3"
              >
                <span className="font-bold text-gray-500">
                  {slot.emoji} {slot.title}
                </span>

                <span className="font-bold">
                  {slot.reel.result?.name ?? "未選択"}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center text-sm text-[#8b9b75]">
            今日もおいしい夕食になりますように！
          </p>
        </section>

        {/* フッター */}
        <footer className="mt-12 text-center text-xs text-gray-400">
          © 2026 YoruMesi
        </footer>
      </div>
    </main>
  );
}
