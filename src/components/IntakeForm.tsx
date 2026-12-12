import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, ChevronDown, Loader2, Mail, Send } from "lucide-react";

const ACCESS_KEY = "a31ef162-aa1a-42fa-a588-65879fff4f18";
const budgets = [
  { value: "Undecided", en: "Not sure yet", ar: "لم أحدد بعد" },
  { value: "Under 500 USD", en: "Under $500", ar: "أقل من 500" },
  { value: "500 to under 1500 USD", en: "$500 to under $1,500", ar: "من 500 إلى أقل من 1,500" },
  { value: "1500 to under 5000 USD", en: "$1,500 to under $5,000", ar: "من 1,500 إلى أقل من 5,000" },
  { value: "5000 USD or more", en: "$5,000 or more", ar: "5,000 فأكثر" },
];

const copy = {
  en: {
    title: "Tell me about your project",
    intro: "What would you like to understand from your data? If a report or a manual task takes too long, tell me how it works today.",
    name: "Full name", email: "Email address", problem: "What do you need help with?",
    example: "I combine stock reports by hand each week and need to see which items may run out.",
    more: "Add project details (optional)", company: "Company or industry", phone: "Phone or WhatsApp",
    source: "Where do you keep your data?", task: "Which tasks do you repeat manually?",
    outcome: "What would you like me to deliver?", budget: "Estimated budget in USD",
    note: "Web3Forms delivers your inquiry by email. Please leave out client details and invoice data.",
    submit: "Send project details", submitting: "Sending…", empty: "Please enter more than spaces.",
    invalid: "Enter a valid email address.", required: "This field is required.",
    error: "Your inquiry couldn’t be sent. Your entries are still here. Try again or email me.",
    unknown: "I couldn’t confirm delivery. Please check by email before sending again.",
    sent: "Project details received", thankYou: "Thanks. I’ll review your request and reply by email.",
    again: "Send another inquiry",
  },
  ar: {
    title: "حدّثني عن مشروعك",
    intro: "ما الذي تريد فهمه من بياناتك؟ إذا كان إعداد تقرير أو إنجاز مهمة يدوية يستغرق وقتًا طويلًا، صف لي كيف تعمل اليوم.",
    name: "الاسم الكامل", email: "البريد الإلكتروني", problem: "ما التحدي الذي تواجهه؟ وما النتيجة التي تحتاجها؟",
    example: "أجمع تقارير المخزون يدويًا كل أسبوع وأحتاج إلى معرفة الأصناف المعرّضة للنفاد.",
    more: "إضافة تفاصيل المشروع (اختياري)", company: "الشركة أو مجال العمل", phone: "رقم الهاتف أو واتساب",
    source: "أين تحتفظ ببياناتك حاليًا؟", task: "ما المهام التي تكرّرها يدويًا؟",
    outcome: "ما الذي تحتاج إلى استلامه؟", budget: "الميزانية التقديرية بالدولار الأمريكي",
    note: "يصلني طلبك بالبريد عبر Web3Forms. تجنّب مشاركة بيانات العملاء أو الفواتير الفعلية.",
    submit: "إرسال تفاصيل المشروع", submitting: "جارٍ الإرسال…", empty: "لا يمكن ترك الحقل فارغًا أو كتابة مسافات فقط.",
    invalid: "أدخل بريدًا إلكترونيًا صحيحًا.", required: "هذا الحقل مطلوب.",
    error: "تعذّر الإرسال. بياناتك ما زالت هنا. حاول مرة أخرى أو راسلني بالبريد.",
    unknown: "تعذّر تأكيد وصول الطلب. تواصل معي بالبريد قبل إرساله مرة أخرى.",
    sent: "وصل طلبك", thankYou: "شكرًا لك. سأراجع التفاصيل وأردّ عبر البريد الإلكتروني.",
    again: "إرسال طلب آخر",
  },
};

type Status = "idle" | "submitting" | "error" | "unknown" | "sent";
type Issues = Record<string, "empty" | "invalid" | "required">;

export default function IntakeForm({ standalone = false }: { standalone?: boolean }) {
  const [lang, setLang] = useState<"en" | "ar">("en");
  const [status, setStatus] = useState<Status>("idle");
  const [issues, setIssues] = useState<Issues>({});
  const confirmation = useRef<HTMLDivElement>(null);
  const request = useRef<AbortController | null>(null);
  const t = copy[lang];
  const Title = standalone ? "h1" : "h2";
  const pending = status === "submitting";

  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => {
    if (status === "sent") confirmation.current?.focus();
  }, [status]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (request.current) return;
    const form = event.currentTarget;
    const fields: Record<string, string> = {};
    const errors: Issues = {};
    for (const [key, entry] of new FormData(form)) {
      const field = form.elements.namedItem(key) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
      fields[key] = String(entry).trim();
      if (field.required && !fields[key]) errors[key] = entry ? "empty" : "required";
      else if (!field.validity.valid) errors[key] = "invalid";
    }
    setIssues(errors);
    const first = Object.keys(errors)[0];
    if (first) {
      setStatus("idle");
      document.getElementById(first)?.focus();
      return;
    }

    const controller = new AbortController();
    request.current = controller;
    const timer = window.setTimeout(() => controller.abort(), 15000);
    setStatus("submitting");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Project inquiry from ${fields.fullName}`,
          from_name: fields.fullName,
          languagePreference: lang === "en" ? "English" : "Arabic",
          ...fields,
        }),
      });
      if (!response.ok) {
        setStatus("error");
        return;
      }
      const result = await response.json();
      setStatus(result.success === true ? "sent" : "error");
    } catch {
      setStatus("unknown");
    } finally {
      window.clearTimeout(timer);
      request.current = null;
    }
  }

  function requiredField(name: string) {
    return {
      id: name, name, required: true,
      "aria-invalid": !!issues[name],
      "aria-describedby": issues[name] ? name + "-error" : undefined,
      onInput: () => {
        if (issues[name]) setIssues(({ [name]: cleared, ...rest }) => rest);
      },
    };
  }

  function errorFor(name: string) {
    return issues[name] && <span role="alert" id={name + "-error"} className="text-destructive">{t[issues[name]]}</span>;
  }

  return (
    <section id="contact" tabIndex={-1} dir={lang === "ar" ? "rtl" : "ltr"} lang={lang} className="section-spacing bg-secondary/60">
      <div className="wrap grid items-start gap-9 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div>
          <div className="mb-6 inline-flex rounded-full border border-border bg-card p-1" dir="ltr">
            {(["en", "ar"] as const).map((code) => (
              <button key={code} type="button" lang={code} aria-pressed={lang === code} disabled={pending}
                onClick={() => setLang(code)}
                className="min-h-11 rounded-full px-4 text-sm font-semibold text-muted-foreground aria-pressed:bg-primary aria-pressed:text-primary-foreground">
                {code === "ar" ? "العربية" : "English"}
              </button>
            ))}
          </div>
          <Title className="section-title">{t.title}</Title>
          <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">{t.intro}</p>
          <a className="mt-4 inline-flex min-h-11 max-w-full items-center gap-2 text-sm font-semibold text-primary hover:underline"
            dir="ltr" href="mailto:mostafaelramady516@gmail.com"><Mail size={17} />mostafaelramady516@gmail.com</a>
        </div>

        {status === "sent" ? (
          <div ref={confirmation} tabIndex={-1} role="status" className="py-10">
            <CheckCircle2 className="mb-4 size-9 text-primary" />
            <p className="text-2xl font-bold">{t.sent}</p>
            <p className="my-4">{t.thankYou}</p>
            <button className="action" onClick={() => {
              setStatus("idle");
              requestAnimationFrame(() => document.getElementById("fullName")?.focus());
            }}>{t.again}</button>
          </div>
        ) : (
          <form noValidate onSubmit={submit} className="inquiry min-w-0" aria-busy={pending}>
            <fieldset disabled={pending} className="grid min-w-0 gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label>{t.name}<input {...requiredField("fullName")} dir="auto" maxLength={100} autoComplete="name" />{errorFor("fullName")}</label>
                <label>{t.email}<input {...requiredField("email")} type="email" dir="ltr" maxLength={254} autoComplete="email" />{errorFor("email")}</label>
              </div>
              <label>{t.problem}
                <textarea {...requiredField("businessProblem")} dir="auto" rows={4} maxLength={2000} placeholder={t.example} />
                {errorFor("businessProblem")}
              </label>
              <details className="group border-y border-border">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-2 text-sm font-semibold text-primary">
                  {t.more}<ChevronDown className="size-5 group-open:rotate-180" />
                </summary>
                <div className="grid gap-5 pb-6">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label>{t.company}<input id="company" name="company" maxLength={150} autoComplete="organization" dir="auto" /></label>
                    <label>{t.phone}<input id="whatsapp" name="whatsapp" type="tel" maxLength={40} autoComplete="tel" dir="ltr" /></label>
                  </div>
                  <label>{t.source}<input id="dataSource" name="dataSource" maxLength={250} dir="auto" /></label>
                  <label>{t.task}<textarea id="repetitiveProcess" name="repetitiveProcess" maxLength={1000} rows={2} dir="auto" /></label>
                  <label>{t.outcome}<textarea id="desiredOutcome" name="desiredOutcome" maxLength={1000} rows={2} dir="auto" /></label>
                  <label>{t.budget}
                    <select id="budget" name="budget">
                      <option value="">—</option>
                      {budgets.map((range) => <option key={range.value} value={range.value}>{range[lang]}</option>)}
                    </select>
                  </label>
                </div>
              </details>
              <p className="text-sm leading-relaxed text-muted-foreground">{t.note}</p>
              {(status === "error" || status === "unknown") && (
                <p role="alert" className="text-sm font-medium text-destructive">
                  {t[status]} <a className="underline" href="mailto:mostafaelramady516@gmail.com" dir="ltr">mostafaelramady516@gmail.com</a>
                </p>
              )}
              <button type="submit" className="action inline-flex justify-self-start" disabled={pending}>
                {pending ? <Loader2 className="animate-spin" /> : <Send />}{pending ? t.submitting : t.submit}
              </button>
            </fieldset>
          </form>
        )}
      </div>
    </section>
  );
}
