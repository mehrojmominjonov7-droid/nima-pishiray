import { useEffect, useMemo, useState } from "react";

type Meal = "nonushta" | "tushlik" | "kechki";
type Recipe = {
  id: number;
  name: string;
  emoji: string;
  time: number;
  difficulty: "Oson" | "O'rta";
  meal: Meal;
  servings: number;
  prep: number;
  ingredients: string[];
  steps: { text: string; min?: number }[];
};

const RECIPES: Recipe[] = [
  { id: 1, name: "Tuxum va kartoshkali qovurma", emoji: "🍳", time: 20, difficulty: "Oson", meal: "kechki", servings: 2, prep: 5,
    ingredients: ["Tuxum", "Kartoshka", "Piyoz", "Yog'"],
    steps: [{ text: "Kartoshkani yupqa halqa qilib kesing." }, { text: "Yog'da piyozni oltin rang bo'lguncha qovuring.", min: 3 }, { text: "Kartoshkani qo'shib 12 daqiqa qovuring.", min: 12 }, { text: "Tuxumni ustiga sindirib, qopqoq ostida 3 daqiqa pishiring.", min: 3 }] },
  { id: 2, name: "Tez tayyor tovuqli makaron", emoji: "🍝", time: 25, difficulty: "O'rta", meal: "tushlik", servings: 3, prep: 10,
    ingredients: ["Makaron", "Tovuq go'shti", "Piyoz", "Sabzi", "Yog'"],
    steps: [{ text: "Makaronni tuzli suvda qaynating.", min: 10 }, { text: "Tovuqni bo'laklab, piyoz va sabzi bilan qovuring.", min: 10 }, { text: "Makaronni qo'shib aralashtiring va torting." }] },
  { id: 3, name: "Kartoshka pyuresi", emoji: "🥔", time: 25, difficulty: "Oson", meal: "kechki", servings: 3, prep: 5,
    ingredients: ["Kartoshka", "Sut", "Saryog'"],
    steps: [{ text: "Kartoshkani artib, 20 daqiqa qaynating.", min: 20 }, { text: "Suvni to'kib, sut va saryog'ni qo'shing." }, { text: "Yanchib, silliq bo'lguncha aralashtiring." }] },
  { id: 4, name: "Sabzavotli omlet", emoji: "🍅", time: 10, difficulty: "Oson", meal: "nonushta", servings: 1, prep: 3,
    ingredients: ["Tuxum", "Pomidor", "Bulg'or qalampiri", "Piyoz", "Sut"],
    steps: [{ text: "Sabzavotlarni mayda to'g'rang va yog'da 3 daqiqa qovuring.", min: 3 }, { text: "Tuxumni sut bilan chayqab, ustiga quying." }, { text: "Qopqoq ostida 4 daqiqa pishiring.", min: 4 }] },
  { id: 5, name: "Qiyma va kartoshkali zapekanka", emoji: "🥘", time: 50, difficulty: "O'rta", meal: "kechki", servings: 4, prep: 15,
    ingredients: ["Qiyma", "Kartoshka", "Piyoz", "Pishloq", "Sut"],
    steps: [{ text: "Qiymani piyoz bilan 10 daqiqa qovuring.", min: 10 }, { text: "Kartoshkani halqa qilib, qatlam-qatlam joylang." }, { text: "Sut va pishloqni ustiga quyib, pechda pishiring.", min: 30 }] },
  { id: 6, name: "Tovuq sho'rva", emoji: "🍲", time: 60, difficulty: "O'rta", meal: "tushlik", servings: 4, prep: 10,
    ingredients: ["Tovuq go'shti", "Kartoshka", "Sabzi", "Piyoz", "Guruch", "Ko'katlar"],
    steps: [{ text: "Tovuqni suvda qaynatib, ko'pikini oling.", min: 25 }, { text: "Kartoshka, sabzi va piyozni soling.", min: 15 }, { text: "Guruch va ko'katlarni qo'shing.", min: 10 }] },
  { id: 7, name: "Pishloqli sendvich", emoji: "🥪", time: 10, difficulty: "Oson", meal: "nonushta", servings: 1, prep: 3,
    ingredients: ["Pishloq", "Pomidor", "Ko'katlar", "Saryog'"],
    steps: [{ text: "Non bo'laklariga saryog' surting." }, { text: "Pishloq va pomidor halqalarini qo'ying." }, { text: "Tovada 3 daqiqa isitib torting.", min: 3 }] },
  { id: 8, name: "Karamli dimlama", emoji: "🥬", time: 50, difficulty: "O'rta", meal: "kechki", servings: 4, prep: 10,
    ingredients: ["Karam", "Sabzi", "Piyoz", "Qiyma", "Pomidor"],
    steps: [{ text: "Qiymani piyoz va sabzi bilan qovuring.", min: 8 }, { text: "Karam va pomidorni qo'shib, qopqoq ostida dimlang.", min: 35 }, { text: "Tuz va ziravorni sozlab torting." }] },
  { id: 9, name: "Guruchli tez palov", emoji: "🍚", time: 45, difficulty: "O'rta", meal: "kechki", servings: 4, prep: 15,
    ingredients: ["Guruch", "Mol go'shti", "Sabzi", "Piyoz", "Yog'"],
    steps: [{ text: "Go'shtni bo'laklab, piyoz bilan qovuring.", min: 10 }, { text: "Sabzini qo'shib 5 daqiqa qovuring.", min: 5 }, { text: "Guruchni yuvib soling, suv quyib dimlang.", min: 25 }] },
  { id: 10, name: "Tvorogli quymoq", emoji: "🥟", time: 40, difficulty: "O'rta", meal: "nonushta", servings: 4, prep: 20,
    ingredients: ["Tvorog", "Tuxum", "Un", "Saryog'"],
    steps: [{ text: "Tvorog, tuxum va yumshatilgan saryog'ni aralashtiring." }, { text: "Unni qo'shib xamir qoring va yoying." }, { text: "Quymoqlarni yasab, bug'da pishiring.", min: 25 }] },
  { id: 11, name: "Kartoshkali tovuq qanotlari", emoji: "🍗", time: 40, difficulty: "Oson", meal: "kechki", servings: 3, prep: 5,
    ingredients: ["Tovuq qanoti", "Kartoshka", "Sarimsoq", "Yog'"],
    steps: [{ text: "Qanotlarni sarimsoq bilan ishqalang." }, { text: "Kartoshka bilan birga tovaga joylang, yog' quying." }, { text: "Oldindan qizdirilgan pechda pishiring.", min: 30 }] },
  { id: 12, name: "Bodringli qatiq salat", emoji: "🥗", time: 10, difficulty: "Oson", meal: "tushlik", servings: 2, prep: 10,
    ingredients: ["Bodring", "Pomidor", "Ko'katlar", "Qatiq/Kefir"],
    steps: [{ text: "Bodring va pomidorni kubik qilib kesing." }, { text: "Ko'katlarni maydalab, qatiq bilan aralashtiring." }, { text: "Ustiga sovuq sovutib torting." }] },
];

const CATEGORIES: { title: string; items: string[] }[] = [
  { title: "Asosiy", items: ["Tuxum", "Kartoshka", "Piyoz", "Sabzi", "Guruch", "Makaron", "Un", "Yog'"] },
  { title: "Go'sht va baliq", items: ["Tovuq go'shti", "Mol go'shti", "Qiyma", "Tovuq qanoti", "Kolbasa"] },
  { title: "Sabzavot va ko'katlar", items: ["Pomidor", "Bodring", "Karam", "Bulg'or qalampiri", "Ko'katlar", "Sarimsoq"] },
  { title: "Sut mahsulotlari", items: ["Pishloq", "Tvorog", "Qatiq/Kefir", "Saryog'", "Sut"] },
];

type ShopItem = { id: number; name: string; done: boolean };

function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue] as const;
}

function Timer({ minutes }: { minutes: number }) {
  const [left, setLeft] = useState(minutes * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (left <= 0) {
      setRunning(false);
      return;
    }
    const t = setInterval(() => setLeft((l) => l - 1), 1000);
    return () => clearInterval(t);
  }, [running, left]);

  const m = Math.floor(left / 60);
  const s = String(left % 60).padStart(2, "0");

  return (
    <div className="mt-3 flex flex-wrap items-center gap-3">
      <span className="font-mono text-2xl font-bold text-[#E85D04]">
        {left <= 0 ? "Tayyor!" : `${m}:${s}`}
      </span>
      <button
        onClick={() => {
          if (left <= 0) setLeft(minutes * 60);
          setRunning((r) => !r);
        }}
        className="min-h-11 rounded-full bg-[#E85D04] px-5 text-sm font-semibold text-white transition hover:bg-[#c94f03] active:scale-95"
      >
        {running ? "⏸ To'xtatish" : `▶ ${minutes} daqiqa`}
      </button>
      <button
        onClick={() => {
          setRunning(false);
          setLeft(minutes * 60);
        }}
        className="min-h-11 rounded-full border border-[#1F2937]/15 px-4 text-sm text-[#1F2937] transition hover:bg-[#FAF7F2]"
      >
        Qayta
      </button>
    </div>
  );
}

function Index() {
  const [selected, setSelected] = useStored<string[]>("nima-fridge", []);
  const [shop, setShop] = useStored<ShopItem[]>("nima-shop", []);
  const [saved, setSaved] = useStored<number[]>("nima-saved", []);
  const [filter, setFilter] = useState<string>("Hammasi");
  const [openId, setOpenId] = useState<number | null>(null);
  const [surprise, setSurprise] = useState<Recipe[]>([]);
  const [tab, setTab] = useState<"recipes" | "shop">("recipes");
  const [customItem, setCustomItem] = useState("");
  const [copied, setCopied] = useState(false);

  const toggleIngredient = (name: string) =>
    setSelected((prev) => (prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]));

  const ranked = useMemo(() => {
    const filtered = RECIPES.filter((r) => {
      if (filter === "Hammasi") return true;
      if (filter === "15-20 daqiqada") return r.time <= 20;
      if (filter === "Oson") return r.difficulty === "Oson";
      if (filter === "Nonushta") return r.meal === "nonushta";
      if (filter === "Tushlik") return r.meal === "tushlik";
      if (filter === "Kechki ovqat") return r.meal === "kechki";
      return true;
    });
    return filtered
      .map((r) => ({ recipe: r, missing: r.ingredients.filter((i) => !selected.includes(i)) }))
      .sort((a, b) => a.missing.length - b.missing.length);
  }, [selected, filter]);

  const matchCount = ranked.filter((x) => x.missing.length <= 2).length;
  const openRecipe = RECIPES.find((r) => r.id === openId) ?? null;
  const openMissing = openRecipe ? openRecipe.ingredients.filter((i) => !selected.includes(i)) : [];

  const addToShop = (names: string[]) => {
    setShop((prev) => {
      const existing = new Set(prev.map((p) => p.name));
      const fresh = names
        .filter((n) => !existing.has(n))
        .map((name, i) => ({ id: Date.now() + i, name, done: false }));
      return [...prev, ...fresh];
    });
  };

  const addCustom = () => {
    const name = customItem.trim();
    if (!name) return;
    addToShop([name]);
    setCustomItem("");
  };

  const shareText = () => {
    const lines = shop.map((i) => `${i.done ? "✅" : "☐"} ${i.name}`).join("\n");
    const text = `Xarid ro'yxati:\n${lines || "(bo'sh)"}`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const toggleSaved = (id: number) =>
    setSaved((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const pills = ["Hammasi", "15-20 daqiqada", "Oson", "Nonushta", "Tushlik", "Kechki ovqat"];

  return (
    <div translate="no" className="notranslate min-h-screen bg-[#FAF7F2] text-[#1F2937] pb-28">
      <header className="sticky top-0 z-20 border-b border-[#1F2937]/10 bg-[#FAF7F2]/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <h1 className="text-xl font-extrabold tracking-tight">
            Nima <span className="text-[#E85D04]">Pishiray?</span>
          </h1>
          <span className="rounded-full bg-[#2D6A4F]/10 px-3 py-1 text-xs font-semibold text-[#2D6A4F]">
            🥕 {selected.length} ta mahsulot
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pt-5">
        {tab === "recipes" ? (
          <>
            {/* Muzlatkich */}
            <section className="rounded-2xl bg-white p-4 shadow-sm sm:p-6">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-lg font-bold">🧊 Muzlatkichim</h2>
                <button
                  onClick={() => setSelected([])}
                  className="min-h-11 rounded-full px-4 text-sm font-semibold text-[#E85D04] transition hover:bg-[#E85D04]/10"
                >
                  Tozalash
                </button>
              </div>
              <div className="space-y-4">
                {CATEGORIES.map((cat) => (
                  <div key={cat.title}>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#1F2937]/50">{cat.title}</p>
                    <div className="flex flex-wrap gap-2">
                      {cat.items.map((item) => {
                        const on = selected.includes(item);
                        return (
                          <button
                            key={item}
                            onClick={() => toggleIngredient(item)}
                            aria-pressed={on}
                            className={`min-h-11 rounded-full border px-4 text-sm font-medium transition active:scale-95 ${
                              on
                                ? "border-[#2D6A4F] bg-[#2D6A4F] text-white shadow-sm"
                                : "border-[#1F2937]/15 bg-white text-[#1F2937] hover:border-[#2D6A4F]"
                            }`}
                          >
                            <span>{on ? "✓ " : ""}{item}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Summary + surprise */}
            <section className="mt-4 flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <p className="text-sm">
                <span className="text-2xl font-extrabold text-[#2D6A4F]">{matchCount}</span> ta mos retsept topildi
              </p>
              <button
                onClick={() => {
                  const pool = [...RECIPES].sort(() => Math.random() - 0.5).slice(0, 3);
                  setSurprise(pool);
                }}
                className="min-h-11 rounded-full bg-[#2D6A4F] px-5 text-sm font-semibold text-white transition hover:bg-[#245a42] active:scale-95"
              >
                🎲 Menga farqi yo'q
              </button>
            </section>

            {surprise.length > 0 && (
              <section className="mt-4 rounded-2xl border border-[#E85D04]/30 bg-white p-4 sm:p-6">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-bold">Tasodifiy 3 ta taklif</h3>
                  <button onClick={() => setSurprise([])} className="text-sm text-[#1F2937]/60">Yopish</button>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {surprise.map((r) => (
                    <button
                      key={r.id}
                      onClick={() => setOpenId(r.id)}
                      className="rounded-xl bg-[#FAF7F2] p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <span className="text-3xl">{r.emoji}</span>
                      <p className="mt-2 font-semibold">{r.name}</p>
                      <p className="text-xs text-[#1F2937]/60">⏱ {r.time} daqiqa</p>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Filters */}
            <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
              {pills.map((p) => (
                <button
                  key={p}
                  onClick={() => setFilter(p)}
                  className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-medium transition ${
                    filter === p
                      ? "bg-[#E85D04] text-white shadow-sm"
                      : "bg-white text-[#1F2937] ring-1 ring-[#1F2937]/10 hover:ring-[#E85D04]"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Recipes */}
            <section className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ranked.map(({ recipe: r, missing }) => {
                const ready = missing.length === 0;
                const near = missing.length <= 2;
                return (
                  <article
                    key={r.id}
                    className="flex flex-col rounded-2xl bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between">
                      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FAF7F2] text-4xl">
                        {r.emoji}
                      </span>
                      <button
                        onClick={() => toggleSaved(r.id)}
                        aria-label="Saqlash"
                        className="min-h-11 min-w-11 text-2xl transition active:scale-90"
                      >
                        {saved.includes(r.id) ? "❤️" : "🤍"}
                      </button>
                    </div>
                    <h3 className="mt-3 text-lg font-bold leading-snug">{r.name}</h3>
                    <div className="mt-2 flex flex-wrap gap-2 text-xs font-semibold">
                      <span className="rounded-full bg-[#E85D04]/10 px-3 py-1 text-[#E85D04]">⏱ {r.time} daqiqa</span>
                      <span className="rounded-full bg-[#1F2937]/5 px-3 py-1">{r.difficulty}</span>
                      <span className="rounded-full bg-[#1F2937]/5 px-3 py-1">{MEAL_LABEL[r.meal]}</span>
                    </div>
                    <p
                      className={`mt-3 text-sm font-semibold ${
                        ready ? "text-[#2D6A4F]" : near ? "text-[#E85D04]" : "text-[#1F2937]/50"
                      }`}
                    >
                      {ready
                        ? "✅ 100% tayyorlash mumkin"
                        : near
                        ? `Faqat ${missing.length} ta mahsulot yetishmaydi`
                        : `${missing.length} ta mahsulot yetishmaydi`}
                    </p>
                    {!ready && (
                      <p className="mt-1 text-xs text-[#1F2937]/70">Yetishmaydi: {missing.join(", ")}</p>
                    )}
                    <button
                      onClick={() => setOpenId(r.id)}
                      className="mt-auto min-h-11 pt-4"
                    >
                      <span className="flex min-h-11 w-full items-center justify-center rounded-full bg-[#1F2937] text-sm font-semibold text-white transition hover:bg-[#E85D04] active:scale-95">
                        Pishirishni boshlash
                      </span>
                    </button>
                  </article>
                );
              })}
            </section>
          </>
        ) : (
          <section className="rounded-2xl bg-white p-4 shadow-sm sm:p-6">
            <h2 className="text-lg font-bold">🛒 Xarid ro'yxati</h2>
            <div className="mt-3 flex gap-2">
              <input
                value={customItem}
                onChange={(e) => setCustomItem(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addCustom()}
                placeholder="Masalan: non, olma..."
                className="min-h-11 flex-1 rounded-full border border-[#1F2937]/15 bg-[#FAF7F2] px-4 text-sm outline-none focus:border-[#E85D04]"
              />
              <button
                onClick={addCustom}
                className="min-h-11 rounded-full bg-[#E85D04] px-5 text-sm font-semibold text-white active:scale-95"
              >
                Qo'shish
              </button>
            </div>

            {shop.length === 0 ? (
              <p className="py-10 text-center text-sm text-[#1F2937]/60">Ro'yxat hozircha bo'sh</p>
            ) : (
              <ul className="mt-4 divide-y divide-[#1F2937]/10">
                {shop.map((item) => (
                  <li key={item.id} className="flex items-center gap-3 py-1">
                    <button
                      onClick={() =>
                        setShop((prev) => prev.map((p) => (p.id === item.id ? { ...p, done: !p.done } : p)))
                      }
                      aria-pressed={item.done}
                      className="flex min-h-11 flex-1 items-center gap-3 text-left"
                    >
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-md border-2 text-xs ${
                          item.done ? "border-[#2D6A4F] bg-[#2D6A4F] text-white" : "border-[#1F2937]/30"
                        }`}
                      >
                        {item.done ? "✓" : ""}
                      </span>
                      <span className={item.done ? "text-[#1F2937]/40 line-through" : ""}>{item.name}</span>
                    </button>
                    <button
                      onClick={() => setShop((prev) => prev.filter((p) => p.id !== item.id))}
                      aria-label="O'chirish"
                      className="min-h-11 min-w-11 text-[#1F2937]/50 hover:text-[#E85D04]"
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {shop.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  onClick={shareText}
                  className="min-h-11 rounded-full bg-[#2D6A4F] px-5 text-sm font-semibold text-white active:scale-95"
                >
                  {copied ? "Nusxalandi ✓" : "📋 Nusxalash"}
                </button>
                <button
                  onClick={() => setShop((prev) => prev.filter((p) => !p.done))}
                  className="min-h-11 rounded-full border border-[#1F2937]/15 px-5 text-sm font-semibold"
                >
                  Olinganlarni tozalash
                </button>
              </div>
            )}
          </section>
        )}
      </main>

      {/* Bottom navigation */}
      <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-[#1F2937]/10 bg-white/95 backdrop-blur">
        <div className="mx-auto grid max-w-5xl grid-cols-2">
          {(
            [
              ["recipes", "🍽️ Retseptlar"],
              ["shop", `🛒 Xarid ro'yxati${shop.filter((s) => !s.done).length ? ` (${shop.filter((s) => !s.done).length})` : ""}`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`min-h-16 text-sm font-semibold transition ${
                tab === key ? "text-[#E85D04]" : "text-[#1F2937]/60"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </nav>

      {/* Cooking mode */}
      {openRecipe && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center sm:p-6" onClick={() => setOpenId(null)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-[#FAF7F2] p-5 shadow-2xl sm:rounded-3xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-4xl">{openRecipe.emoji}</p>
                <h2 className="mt-2 text-2xl font-extrabold leading-tight">{openRecipe.name}</h2>
              </div>
              <button
                onClick={() => setOpenId(null)}
                className="min-h-11 min-w-11 rounded-full bg-white text-lg shadow-sm"
                aria-label="Yopish"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
              <div className="rounded-xl bg-white p-3 shadow-sm">
                <p className="text-xs text-[#1F2937]/60">Tayyorlash</p>
                <p className="font-bold">{openRecipe.prep} daq</p>
              </div>
              <div className="rounded-xl bg-white p-3 shadow-sm">
                <p className="text-xs text-[#1F2937]/60">Pishirish</p>
                <p className="font-bold">{openRecipe.time - openRecipe.prep} daq</p>
              </div>
              <div className="rounded-xl bg-white p-3 shadow-sm">
                <p className="text-xs text-[#1F2937]/60">Porsiya</p>
                <p className="font-bold">{openRecipe.servings} kishi</p>
              </div>
            </div>

            <h3 className="mt-6 font-bold">Ingredientlar</h3>
            <ul className="mt-2 space-y-2">
              {openRecipe.ingredients.map((ing) => {
                const have = selected.includes(ing);
                return (
                  <li
                    key={ing}
                    className={`flex items-center justify-between rounded-xl px-4 py-2 text-sm ${
                      have ? "bg-[#2D6A4F]/10 text-[#2D6A4F]" : "bg-white text-[#E85D04]"
                    }`}
                  >
                    <span className="font-medium">{ing}</span>
                    <span className="font-semibold">{have ? "✓ bor" : "yo'q"}</span>
                  </li>
                );
              })}
            </ul>
            {openMissing.length > 0 && (
              <button
                onClick={() => addToShop(openMissing)}
                className="mt-3 min-h-11 w-full rounded-full bg-[#E85D04] px-5 text-sm font-semibold text-white active:scale-95"
              >
                🛒 Xarid ro'yxatiga qo'shish ({openMissing.length})
              </button>
            )}

            <h3 className="mt-6 font-bold">Tayyorlash bosqichlari</h3>
            <ol className="mt-2 space-y-3">
              {openRecipe.steps.map((s, idx) => (
                <li key={idx} className="rounded-2xl bg-white p-4 shadow-sm">
                  <div className="flex gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2D6A4F] font-bold text-white">
                      {idx + 1}
                    </span>
                    <p className="text-base leading-relaxed">{s.text}</p>
                  </div>
                  {s.min ? <Timer key={`${openRecipe.id}-${idx}`} minutes={s.min} /> : null}
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}

const MEAL_LABEL: Record<Meal, string> = {
  nonushta: "Nonushta",
  tushlik: "Tushlik",
  kechki: "Kechki ovqat",
};

export default Index;
