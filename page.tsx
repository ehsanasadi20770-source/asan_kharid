"use client";

import { useEffect, useState } from "react";
import { supabase, Store, Category } from "@/lib/supabase";
import Link from "next/link";

export default function AdminPage() {
  const [stores, setStores] = useState<Store[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  // Form state for new store
  const [name, setName] = useState("");
  const [website, setWebsite] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [isIranian, setIsIranian] = useState(true);

  async function loadData() {
    setLoading(true);
    const [s, c] = await Promise.all([
      supabase.from("stores").select("*, categories(*)").order("created_at", { ascending: false }),
      supabase.from("categories").select("*").order("sort_order"),
    ]);
    setStores(s.data || []);
    setCategories(c.data || []);
    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  async function addStore(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !website) {
      setMessage("نام و آدرس سایت الزامی است");
      return;
    }
    const { error } = await supabase.from("stores").insert({
      name,
      website_url: website,
      description: description || null,
      category_id: categoryId || null,
      is_iranian: isIranian,
      is_active: true,
    });
    if (error) {
      setMessage("خطا: " + error.message);
    } else {
      setMessage("✅ فروشگاه با موفقیت اضافه شد");
      setName("");
      setWebsite("");
      setDescription("");
      setCategoryId("");
      loadData();
    }
  }

  async function deleteStore(id: string) {
    if (!confirm("مطمئنی می‌خوای حذف کنی؟")) return;
    await supabase.from("stores").delete().eq("id", id);
    loadData();
  }

  async function toggleActive(id: string, current: boolean) {
    await supabase.from("stores").update({ is_active: !current }).eq("id", id);
    loadData();
  }

  return (
    <div className="min-h-screen bg-slate-100" dir="rtl">
      <header className="bg-white border-b px-4 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-800">پنل مدیریت آسان‌خرید</h1>
        <Link href="/" className="text-sm text-sky-600 hover:underline">
          ← بازگشت به سایت
        </Link>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Add Store Form */}
        <section className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-bold mb-4">افزودن فروشگاه جدید</h2>
          <form onSubmit={addStore} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">نام فروشگاه *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
                placeholder="مثلاً دیجی‌کالا"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">آدرس سایت *</label>
              <input
                type="url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
                placeholder="https://example.com"
                dir="ltr"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">توضیحات</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
                rows={2}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">دسته‌بندی</label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2"
                >
                  <option value="">انتخاب کنید</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.icon} {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">نوع</label>
                <select
                  value={isIranian ? "1" : "0"}
                  onChange={(e) => setIsIranian(e.target.value === "1")}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2"
                >
                  <option value="1">🇮🇷 ایرانی</option>
                  <option value="0">🌍 خارجی</option>
                </select>
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-sky-600 hover:bg-sky-700 text-white font-medium py-2.5 rounded-lg transition"
            >
              افزودن فروشگاه
            </button>
            {message && (
              <p className="text-sm text-center text-slate-600">{message}</p>
            )}
          </form>
        </section>

        {/* Stores List */}
        <section className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-bold mb-4">لیست فروشگاه‌ها ({stores.length})</h2>
          {loading ? (
            <p className="text-slate-500">در حال بارگذاری...</p>
          ) : stores.length === 0 ? (
            <p className="text-slate-500">هنوز فروشگاهی وجود ندارد.</p>
          ) : (
            <div className="space-y-3">
              {stores.map((store) => (
                <div
                  key={store.id}
                  className="flex items-center justify-between border border-slate-200 rounded-lg p-4"
                >
                  <div>
                    <div className="font-medium">{store.name}</div>
                    <div className="text-sm text-slate-500 truncate max-w-xs" dir="ltr">
                      {store.website_url}
                    </div>
                    <div className="text-xs mt-1">
                      {store.is_active ? (
                        <span className="text-green-600">فعال</span>
                      ) : (
                        <span className="text-red-500">غیرفعال</span>
                      )}
                      {" · "}
                      {store.is_iranian ? "ایرانی" : "خارجی"}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => toggleActive(store.id, store.is_active)}
                      className="text-xs px-3 py-1 rounded border border-slate-300 hover:bg-slate-50"
                    >
                      {store.is_active ? "غیرفعال" : "فعال"}
                    </button>
                    <button
                      onClick={() => deleteStore(store.id)}
                      className="text-xs px-3 py-1 rounded border border-red-300 text-red-600 hover:bg-red-50"
                    >
                      حذف
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
