import { InquiryForm } from "@/components/inquiry-form";
import { Reveal } from "@/components/reveal";
import { SectionShell } from "@/components/section-shell";

const includedItems = [
  "Встреча",
  "Дорога",
  "Проживание",
  "Питание",
  "Активности",
  "Сопровождение",
];

const formatItems = [
  "4 дня / 3 ночи",
  "от 2 человек",
  "индивидуальные даты",
  "$3333 за двоих",
  "подходит для романтической поездки, близких друзей или семьи",
  "всё важное включено",
  "подробная программа не публикуется",
];

const instagramUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://instagram.com";
const messengerUrl = process.env.NEXT_PUBLIC_MESSENGER_URL ?? "https://t.me";
const contactEmail = process.env.CONTACT_EMAIL_TO ?? "hello@example.com";

export default function HomePage() {
  return (
    <main className="relative z-10">
      <header className="sticky top-0 z-40 border-b border-white/20 bg-ivory/60 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
          <p className="font-heading text-xl text-ink">Ticket to Paradise</p>
          <a
            href="#request"
            className="rounded-full border border-moss/20 px-4 py-2 text-xs tracking-[0.1em] text-moss transition hover:border-moss/40 hover:bg-moss/5"
          >
            Запросить даты
          </a>
        </div>
      </header>

      <section className="px-5 pb-20 pt-16 sm:px-8 sm:pt-24">
        <div className="mx-auto max-w-6xl rounded-[2.2rem] border border-moss/10 bg-halo p-7 shadow-soft sm:p-12">
          <Reveal>
            <p className="mb-5 text-xs uppercase tracking-[0.24em] text-ocean/85">Private Experience</p>
            <h1 className="font-heading text-5xl leading-[0.94] text-ink sm:text-7xl">
              Ticket to Paradise
            </h1>
            <p className="mt-3 text-lg text-ocean sm:text-xl">
              Путешествие, которое начинается с доверия
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-8 max-w-3xl">
            <p className="text-balance text-base leading-relaxed text-ink/80 sm:text-xl">
              4 дня и 3 ночи в уединённом месте с волшебной и спокойной атмосферой,
              спрятанном от лишнего шума и внимания.
            </p>
          </Reveal>

          <Reveal delay={0.18} className="mt-6 max-w-3xl space-y-2 text-base leading-relaxed text-ink/75 sm:text-lg">
            <p>Без подробной программы.</p>
            <p>Без необходимости всё контролировать.</p>
            <p>Без лишних решений.</p>
            <p className="pt-2">
              Только безмятежность, чистота, свобода — и немного того, что невозможно
              запланировать.
            </p>
          </Reveal>

          <Reveal delay={0.24} className="mt-8 text-sm tracking-[0.08em] text-moss/80 sm:text-base">
            От 2 человек · индивидуальные даты · $3333 за двоих
          </Reveal>

          <Reveal delay={0.3} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#request"
              className="inline-flex h-12 items-center justify-center rounded-full bg-moss px-7 text-sm text-ivory transition hover:bg-moss/90"
            >
              Оставить заявку
            </a>
            <a
              href="#request"
              className="inline-flex h-12 items-center justify-center rounded-full border border-moss/25 px-7 text-sm text-ink transition hover:bg-ivory/70"
            >
              Запросить даты
            </a>
          </Reveal>
        </div>
      </section>

      <SectionShell id="about" eyebrow="О путешествии" title="Опыт, в который не нужно входить с готовым планом">
        <div className="space-y-5">
          <p>
            Ticket to Paradise — это опыт, в который не нужно входить с готовым планом.
          </p>
          <p>Это не обычный тур и не экскурсионный маршрут.</p>
          <p>
            Мы намеренно не раскрываем место заранее и не публикуем подробную программу.
            Не потому, что нам нечего рассказать, а потому что в настоящем путешествии
            должно остаться место для тайны.
          </p>
          <p>Без тайны жизнь становится скучнее.</p>
          <p>
            Это не экскурсионный маршрут и не чек-лист активностей. Это пространство, в
            котором многое раскрывается постепенно: через тишину, красоту, присутствие,
            вкус, воду, свет и ощущение свободы.
          </p>
        </div>
      </SectionShell>

      <SectionShell
        id="control"
        className="bg-white/30"
        eyebrow="Отпустить контроль"
        title="Где можно наконец выдохнуть"
      >
        <div className="space-y-5">
          <p>Многим из нас нужен не ещё один маршрут и не ещё один список дел.</p>
          <p>
            Нужно место, где можно наконец выдохнуть. Где уже всё продумано. Где не нужно
            быть организатором своей реальности. Где можно просто быть.
          </p>
          <p>Вам не нужно знать всё заранее — здесь мы отпускаем контроль и начинаем жить.</p>
        </div>
      </SectionShell>

      <section className="px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl rounded-[2rem] border border-moss/10 bg-ivory/80 p-6 sm:p-10">
          <Reveal className="max-w-2xl">
            <p className="mb-4 text-xs uppercase tracking-[0.24em] text-ocean/80">Что уже включено</p>
            <h2 className="font-heading text-4xl leading-tight text-ink sm:text-5xl">
              Всё важное уже включено
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ink/80 sm:text-lg">
              Всё важное уже включено: встреча, дорога, проживание, питание, активности и
              бережное сопровождение на протяжении всего опыта.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink/80 sm:text-lg">
              В идеале вам даже не понадобится менять деньги на местные — мы заранее
              позаботимся о главном.
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {includedItems.map((item, index) => (
              <Reveal key={item} delay={0.06 * index}>
                <div className="rounded-2xl border border-moss/10 bg-white/65 p-5">
                  <p className="font-heading text-3xl leading-none text-moss/20">
                    {(index + 1).toString().padStart(2, "0")}
                  </p>
                  <p className="mt-2 text-lg text-ink">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <SectionShell id="for-whom" eyebrow="Для кого" title="Для тех, кто хочет выйти из привычного сценария">
        <div className="space-y-5">
          <p>
            Для пары, которой хочется романтики, красоты и тишины. Для близких друзей,
            которым важно прожить что-то настоящее вместе. Для семьи, которой хочется
            побыть рядом — без суеты, расписаний и бытовых решений.
          </p>
          <p>
            Для тех, кто устал всё контролировать. И готов хотя бы на 4 дня позволить себе
            быть ведомым.
          </p>
        </div>
      </SectionShell>

      <section className="px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="mb-4 text-xs uppercase tracking-[0.24em] text-ocean/80">Формат</p>
            <h2 className="font-heading text-4xl text-ink sm:text-5xl">Формат путешествия</h2>
          </Reveal>
          <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {formatItems.map((item, index) => (
              <Reveal key={item} delay={0.06 * index}>
                <div className="rounded-2xl border border-moss/10 bg-white/70 px-5 py-5 text-ink/85">
                  {item}
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.28} className="mt-8">
            <p className="font-heading text-3xl text-moss sm:text-4xl">
              Пожалуйста, не стройте планов на эти дни. Они уже ждут вас.
            </p>
          </Reveal>
        </div>
      </section>

      <SectionShell
        id="why-no-program"
        className="bg-white/30"
        eyebrow="Почему без программы"
        title="Это опыт, в котором многое раскрывается постепенно"
      >
        <div className="space-y-5">
          <p>Мы намеренно не публикуем подробную программу.</p>
          <p>Это не экскурсионный маршрут и не чек-лист активностей.</p>
          <p>Это опыт, в котором многое раскрывается постепенно.</p>
          <p>Вам не нужно знать всё заранее — здесь мы отпускаем контроль и начинаем жить.</p>
        </div>
      </SectionShell>

      <section className="px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl rounded-[2rem] border border-moss/10 bg-ink px-6 py-12 text-ivory shadow-soft sm:px-10">
          <Reveal>
            <h2 className="font-heading text-4xl leading-tight sm:text-6xl">
              Ticket to Paradise — для тех, кто готов выйти из привычного сценария.
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="mt-7 max-w-3xl space-y-4 text-base leading-relaxed text-ivory/80 sm:text-lg">
            <p>Мы не раскрываем место заранее. Так оно сможет раскрыться вам.</p>
            <p>
              Безмятежность, чистота, свобода — и немного того, что невозможно
              запланировать.
            </p>
            <p>
              Приезжайте без ожиданий. Уезжайте с ощущением, что это случилось не случайно.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-9">
            <a
              href="#request"
              className="inline-flex h-12 items-center justify-center rounded-full bg-ivory px-8 text-sm text-ink transition hover:bg-ivory/90"
            >
              Запросить даты
            </a>
          </Reveal>
        </div>
      </section>

      <section id="request" className="px-5 pb-20 pt-4 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mb-8 max-w-2xl">
            <p className="mb-4 text-xs uppercase tracking-[0.24em] text-ocean/80">Форма заявки</p>
            <h2 className="font-heading text-4xl text-ink sm:text-5xl">Оставить заявку</h2>
            <p className="mt-4 text-base leading-relaxed text-ink/80 sm:text-lg">
              Напишите, когда вам удобно поехать, и мы бережно проведем вас через все
              детали.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <InquiryForm />
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-moss/10 px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-heading text-3xl text-ink">Ticket to Paradise</p>
            <p className="mt-2 text-sm text-ink/65">
              4 дня / 3 ночи · индивидуальные даты · от 2 человек
            </p>
          </div>
          <div className="flex gap-5 text-sm text-ink/70">
            <a
              className="transition hover:text-ocean"
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              Instagram
            </a>
            <a
              className="transition hover:text-ocean"
              href={messengerUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp или Telegram"
            >
              WhatsApp / Telegram
            </a>
            <a
              className="transition hover:text-ocean"
              href={`mailto:${contactEmail}`}
              aria-label="Email"
            >
              Email
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
