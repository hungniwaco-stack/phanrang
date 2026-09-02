"use client";

import { useMemo, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, TriangleAlert } from "lucide-react";
import { getCategoriesByType } from "@/lib/mock-data";
import type { ContentType } from "@/lib/types";
import type { Locale } from "@/lib/i18n/types";
import { getDictionary } from "@/lib/i18n/dictionary";
import { supabase } from "@/lib/supabase";

// Supabase chưa được cấu hình thật (đang dùng giá trị placeholder) -> chạy demo mode
const isSupabaseConfigured =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder");

type SubmitState = "idle" | "loading" | "success" | "error" | "demo-success";

export default function PostForm({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const typeOptions: { value: ContentType; label: string; description: string }[] = [
    { value: "rao_vat", label: d.postForm.typeOptions.rao_vat.label, description: d.postForm.typeOptions.rao_vat.description },
    { value: "dich_vu", label: d.postForm.typeOptions.dich_vu.label, description: d.postForm.typeOptions.dich_vu.description },
    { value: "dac_san", label: d.postForm.typeOptions.dac_san.label, description: d.postForm.typeOptions.dac_san.description },
  ];
  const [type, setType] = useState<ContentType>("rao_vat");
  const [categoryId, setCategoryId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [address, setAddress] = useState("");
  const [ward, setWard] = useState("");
  const [phone, setPhone] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [state, setState] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const categories = useMemo(() => getCategoriesByType(type), [type]);

  function resetForm() {
    setTitle("");
    setDescription("");
    setPrice("");
    setAddress("");
    setWard("");
    setPhone("");
    setImageUrl("");
    setCategoryId("");
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMessage("");

    if (!title || !description || !categoryId || !phone || !address) {
      setErrorMessage(d.postForm.requiredError);
      return;
    }

    setState("loading");

    const slug = title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/đ/g, "d")
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .concat("-", Date.now().toString(36));

    const payload = {
      title,
      slug,
      description,
      content: description,
      price: price ? Number(price) : null,
      address,
      phone,
      category_id: categoryId,
      images: imageUrl ? [imageUrl] : [],
      status: "pending" as const,
      type,
    };

    if (!isSupabaseConfigured) {
      // Chế độ demo: chưa kết nối Supabase thật, chỉ mô phỏng luồng đăng tin.
      await new Promise((r) => setTimeout(r, 700));
      setState("demo-success");
      resetForm();
      return;
    }

    try {
      const { error } = await supabase.from("posts").insert(payload);
      if (error) throw error;
      setState("success");
      resetForm();
    } catch (err) {
      setState("error");
      setErrorMessage(err instanceof Error ? err.message : d.postForm.genericError);
    }
  }

  if (state === "success" || state === "demo-success") {
    return (
      <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-8 text-center shadow-sm">
        <CheckCircle2 className="w-14 h-14 text-green-500 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{d.postForm.successTitle}</h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto mb-6">
          {d.postForm.successBody}
          {state === "demo-success" && (
            <span className="block mt-3 text-xs bg-accent-50 dark:bg-accent-900/20 text-accent-700 dark:text-accent-400 rounded-lg px-3 py-2">
              {d.postForm.demoNote}
            </span>
          )}
        </p>
        <button
          onClick={() => setState("idle")}
          className="bg-brand-600 hover:bg-brand-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors"
        >
          {d.postForm.postAnother}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Loại tin */}
      <div>
        <label className="block font-semibold text-gray-900 dark:text-white mb-3">{d.postForm.step1}</label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {typeOptions.map((opt) => (
            <button
              type="button"
              key={opt.value}
              onClick={() => {
                setType(opt.value);
                setCategoryId("");
              }}
              className={`text-left p-4 rounded-xl border-2 transition-colors ${
                type === opt.value
                  ? "border-brand-600 bg-brand-50 dark:bg-brand-900/20"
                  : "border-gray-200 dark:border-gray-700 hover:border-brand-300"
              }`}
            >
              <p className="font-semibold text-gray-900 dark:text-white">{opt.label}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{opt.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Danh mục */}
      <div>
        <label htmlFor="category" className="block font-semibold text-gray-900 dark:text-white mb-3">
          {d.postForm.step2}
        </label>
        <select
          id="category"
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          required
          className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm outline-none focus:ring-2 focus:ring-brand-500"
        >
          <option value="">{d.postForm.chooseCategory}</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Thông tin chi tiết */}
      <div>
        <label className="block font-semibold text-gray-900 dark:text-white mb-3">{d.postForm.step3}</label>
        <div className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm text-gray-600 dark:text-gray-300 mb-1.5">
              {d.postForm.titleLabel}
            </label>
            <input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder={d.postForm.titlePlaceholder}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm text-gray-600 dark:text-gray-300 mb-1.5">
              {d.postForm.descriptionLabel}
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={5}
              placeholder={d.postForm.descriptionPlaceholder}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm outline-none focus:ring-2 focus:ring-brand-500 resize-y"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="price" className="block text-sm text-gray-600 dark:text-gray-300 mb-1.5">
                {d.postForm.priceLabel}
              </label>
              <input
                id="price"
                type="number"
                min={0}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder={d.postForm.pricePlaceholder}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm text-gray-600 dark:text-gray-300 mb-1.5">
                {d.postForm.phoneLabel}
              </label>
              <input
                id="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                placeholder={d.postForm.phonePlaceholder}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="ward" className="block text-sm text-gray-600 dark:text-gray-300 mb-1.5">
                {d.postForm.wardLabel}
              </label>
              <input
                id="ward"
                value={ward}
                onChange={(e) => setWard(e.target.value)}
                placeholder={d.postForm.wardPlaceholder}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label htmlFor="address" className="block text-sm text-gray-600 dark:text-gray-300 mb-1.5">
                {d.postForm.addressLabel}
              </label>
              <input
                id="address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
                placeholder={d.postForm.addressPlaceholder}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          <div>
            <label htmlFor="imageUrl" className="block text-sm text-gray-600 dark:text-gray-300 mb-1.5">
              {d.postForm.imageUrlLabel}
            </label>
            <input
              id="imageUrl"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://..."
              className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm outline-none focus:ring-2 focus:ring-brand-500"
            />
            <p className="text-xs text-gray-400 mt-1.5">
              {d.postForm.imageUrlHint}
            </p>
          </div>
        </div>
      </div>

      {errorMessage && (
        <div className="flex items-start gap-2 text-sm text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400 px-4 py-3 rounded-lg">
          <TriangleAlert className="w-4 h-4 mt-0.5 shrink-0" /> {errorMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={state === "loading"}
        className="w-full flex items-center justify-center gap-2 bg-accent-500 hover:bg-accent-600 disabled:opacity-60 text-white px-6 py-3.5 rounded-lg font-semibold transition-colors shadow-md"
      >
        {state === "loading" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" /> {d.postForm.submitting}
          </>
        ) : (
          d.postForm.submit
        )}
      </button>
    </form>
  );
}

