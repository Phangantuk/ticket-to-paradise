import { NextResponse } from "next/server";

type InquiryPayload = {
  name?: string;
  contact?: string;
  dates?: string;
  guests?: string;
  comment?: string;
};

function clean(value: string | undefined) {
  return (value ?? "").trim();
}

function makeMailto(payload: Required<InquiryPayload>) {
  const subject = encodeURIComponent("Новая заявка: Ticket to Paradise");
  const body = encodeURIComponent(
    [
      `Имя: ${payload.name}`,
      `Контакт: ${payload.contact}`,
      `Желаемые даты: ${payload.dates}`,
      `Количество человек: ${payload.guests}`,
      `Комментарий: ${payload.comment || "-"}`,
    ].join("\n"),
  );
  const emailTo = process.env.CONTACT_EMAIL_TO ?? "hello@example.com";
  return `mailto:${emailTo}?subject=${subject}&body=${body}`;
}

export async function POST(request: Request) {
  const data = (await request.json()) as InquiryPayload;

  const payload: Required<InquiryPayload> = {
    name: clean(data.name),
    contact: clean(data.contact),
    dates: clean(data.dates),
    guests: clean(data.guests),
    comment: clean(data.comment),
  };

  const guestsCount = Number(payload.guests);
  if (
    payload.name.length < 2 ||
    payload.contact.length < 3 ||
    payload.dates.length < 3 ||
    Number.isNaN(guestsCount) ||
    guestsCount < 2
  ) {
    return NextResponse.json(
      { ok: false, message: "Проверьте данные формы и попробуйте снова." },
      { status: 400 },
    );
  }

  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;
  if (formspreeEndpoint) {
    const formResponse = await fetch(formspreeEndpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: payload.name,
        contact: payload.contact,
        dates: payload.dates,
        guests: payload.guests,
        comment: payload.comment,
      }),
      cache: "no-store",
    });

    if (formResponse.ok) {
      return NextResponse.json({
        ok: true,
        message: "Заявка отправлена. Мы свяжемся с вами совсем скоро.",
      });
    }
  }

  const telegramToken = process.env.TELEGRAM_BOT_TOKEN;
  const telegramChatId = process.env.TELEGRAM_CHAT_ID;
  if (telegramToken && telegramChatId) {
    const text = [
      "Новая заявка с сайта Ticket to Paradise",
      "",
      `Имя: ${payload.name}`,
      `Контакт: ${payload.contact}`,
      `Желаемые даты: ${payload.dates}`,
      `Количество человек: ${payload.guests}`,
      `Комментарий: ${payload.comment || "-"}`,
    ].join("\n");

    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${telegramToken}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: telegramChatId,
          text,
        }),
        cache: "no-store",
      },
    );

    if (telegramResponse.ok) {
      return NextResponse.json({
        ok: true,
        message: "Заявка отправлена. Мы свяжемся с вами совсем скоро.",
      });
    }
  }

  return NextResponse.json(
    {
      ok: false,
      message:
        "Форма пока не подключена к отправке. Используйте email fallback, чтобы заявка точно дошла.",
      mailto: makeMailto(payload),
    },
    { status: 503 },
  );
}
