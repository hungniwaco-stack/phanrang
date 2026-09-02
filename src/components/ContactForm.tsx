"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import type { Locale } from "@/lib/i18n/types";
import { getDictionary } from "@/lib/i18n/dictionary";

export default function ContactForm({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name || !email || !message) return;
    // Chưa có backend nhận liên hệ — hiển thị xác nhận đã gửi.
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
  }

  if (sent) {
    return (
      <div className="text-center py-10">
        <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-3" />
        <p className="font-semibold text-gray-900 dark:text-white">{d.contactForm.successTitle}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          {d.contactForm.successBody}
        </p>
        <button
          onClick={() => setSent(false)}
          className="mt-4 text-sm text-brand-600 dark:text-brand-400 hover:underline"
        >
          {d.contactForm.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="c-name" className="block text-sm text-gray-600 dark:text-gray-300 mb-1.5">
          {d.contactForm.nameLabel}
        </label>
        <input
          id="c-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm outline-none focus:ring-2 focus:ring-brand-500"
        />
      </div>
      <div>
        <label htmlFor="c-email" className="block text-sm text-gray-600 dark:text-gray-300 mb-1.5">
          {d.contactForm.emailLabel}
        </label>
        <input
          id="c-email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm outline-none focus:ring-2 focus:ring-brand-500"
        />
      </div>
      <div>
        <label htmlFor="c-message" className="block text-sm text-gray-600 dark:text-gray-300 mb-1.5">
          {d.contactForm.messageLabel}
        </label>
        <textarea
          id="c-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          rows={5}
          placeholder={d.contactForm.messagePlaceholder}
          className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm outline-none focus:ring-2 focus:ring-brand-500 resize-y"
        />
      </div>
      <button
        type="submit"
        className="w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors shadow-sm"
      >
        <Send className="w-4 h-4" /> {d.contactForm.submit}
      </button>
    </form>
  );
}
