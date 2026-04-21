"use client";

import { FormEvent, useMemo, useState } from "react";

type FormState = {
  name: string;
  contact: string;
  dates: string;
  guests: string;
  comment: string;
};

const initialState: FormState = {
  name: "",
  contact: "",
  dates: "",
  guests: "2",
  comment: "",
};

export function InquiryForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [mailto, setMailto] = useState("");

  const isValid = useMemo(() => {
    return (
      form.name.trim().length > 1 &&
      form.contact.trim().length > 2 &&
      form.dates.trim().length > 2 &&
      Number(form.guests) >= 2
    );
  }, [form]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isValid) {
      setStatus("error");
      setMessage("Пожалуйста, заполните обязательные поля.");
      return;
    }

    setIsLoading(true);
    setStatus("idle");
    setMessage("");
    setMailto("");

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        mailto?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setMessage(data.message ?? "Не удалось отправить заявку. Попробуйте позже.");
        setMailto(data.mailto ?? "");
        return;
      }

      setStatus("success");
      setMessage(data.message ?? "Спасибо. Мы свяжемся с вами в ближайшее время.");
      setForm(initialState);
    } catch {
      setStatus("error");
      setMessage("Ошибка сети. Пожалуйста, попробуйте позже.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-moss/10 bg-ivory/90 p-6 shadow-soft backdrop-blur-sm sm:p-8"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-ink/70">
          Имя
          <input
            required
            value={form.name}
            onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
            className="h-12 rounded-xl border border-moss/15 bg-white/75 px-4 text-base text-ink outline-none transition focus:border-ocean/60 focus:ring-2 focus:ring-ocean/20"
            placeholder="Как к вам обращаться"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-ink/70">
          Контакт: Telegram / WhatsApp / Instagram
          <input
            required
            value={form.contact}
            onChange={(e) => setForm((s) => ({ ...s, contact: e.target.value }))}
            className="h-12 rounded-xl border border-moss/15 bg-white/75 px-4 text-base text-ink outline-none transition focus:border-ocean/60 focus:ring-2 focus:ring-ocean/20"
            placeholder="@username или +номер"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-ink/70">
          Желаемые даты
          <input
            required
            value={form.dates}
            onChange={(e) => setForm((s) => ({ ...s, dates: e.target.value }))}
            className="h-12 rounded-xl border border-moss/15 bg-white/75 px-4 text-base text-ink outline-none transition focus:border-ocean/60 focus:ring-2 focus:ring-ocean/20"
            placeholder="Например: 12-15 августа"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-ink/70">
          Количество человек
          <input
            required
            min={2}
            type="number"
            value={form.guests}
            onChange={(e) => setForm((s) => ({ ...s, guests: e.target.value }))}
            className="h-12 rounded-xl border border-moss/15 bg-white/75 px-4 text-base text-ink outline-none transition focus:border-ocean/60 focus:ring-2 focus:ring-ocean/20"
          />
        </label>
      </div>

      <label className="mt-4 flex flex-col gap-2 text-sm text-ink/70">
        Комментарий
        <textarea
          rows={4}
          value={form.comment}
          onChange={(e) => setForm((s) => ({ ...s, comment: e.target.value }))}
          className="rounded-xl border border-moss/15 bg-white/75 px-4 py-3 text-base text-ink outline-none transition focus:border-ocean/60 focus:ring-2 focus:ring-ocean/20"
          placeholder="Расскажите, чего вы ждете от этих дней"
        />
      </label>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex h-12 items-center justify-center rounded-full bg-moss px-6 text-sm font-medium text-ivory transition hover:bg-moss/90 disabled:cursor-not-allowed disabled:bg-moss/60"
        >
          {isLoading ? "Отправляем..." : "Отправить заявку"}
        </button>

        <p className="text-xs text-ink/55">Мы отвечаем лично и бережно, без спама.</p>
      </div>

      {status !== "idle" ? (
        <div
          className={`mt-5 rounded-2xl border px-4 py-3 text-sm ${
            status === "success"
              ? "border-moss/20 bg-moss/5 text-moss"
              : "border-amber-700/25 bg-amber-100/60 text-amber-900"
          }`}
        >
          <p>{message}</p>
          {status === "error" && mailto ? (
            <a
              href={mailto}
              className="mt-2 inline-flex text-sm font-medium text-ocean underline underline-offset-4"
            >
              Отправить через Email
            </a>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}
