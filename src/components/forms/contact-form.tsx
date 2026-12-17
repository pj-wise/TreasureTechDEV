"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";
import { type FieldErrors, useForm } from "react-hook-form";
import { site } from "@/config/site";
import { budgets, type ContactInput, contactSchema, projectTypes, serviceOptions, timelines } from "@/lib/contact-schema";
import { cn } from "@/lib/cn";
import { buttonClasses } from "@/components/ui/button";

type Status = "idle" | "success" | "error";

const field =
  "w-full rounded-[6px] border border-line-strong bg-white/[0.025] px-4 text-white placeholder:text-muted transition-[border-color,box-shadow] focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30 aria-[invalid=true]:border-[#ff6b6b]";

function Label({ htmlFor, children, required }: { htmlFor: string; children: React.ReactNode; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block font-display text-sm font-semibold text-white">
      {children}
      {required ? (
        <span aria-hidden className="text-brand">
          {" "}
          *
        </span>
      ) : null}
    </label>
  );
}

export function ContactForm() {
  const t = useTranslations("contact.form");
  const locale = useLocale();
  const uid = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [submittedName, setSubmittedName] = useState("");
  const statusRef = useRef<HTMLDivElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const [errorCount, setErrorCount] = useState(0);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting, submitCount },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    // Focus goes to the error summary instead (it links the count to the fields below).
    shouldFocusError: false,
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      services: [],
      budget: "",
      timeline: "",
      message: "",
      website: "",
      locale,
      consent: false as unknown as true,
    },
  });

  // Pre-select project type from ?type= (set by service / pricing CTAs).
  useEffect(() => {
    const type = new URLSearchParams(window.location.search).get("type");
    if (type && (projectTypes as readonly string[]).includes(type)) {
      setValue("projectType", type as ContactInput["projectType"]);
    }
  }, [setValue]);

  useEffect(() => {
    if (status !== "idle") statusRef.current?.focus();
  }, [status]);

  // Move focus to the error summary once it has rendered (each failed submit).
  useEffect(() => {
    if (errorCount > 0) summaryRef.current?.focus();
  }, [errorCount, submitCount]);

  const onInvalid = (errs: FieldErrors<ContactInput>) => {
    setErrorCount(Object.keys(errs).length);
  };

  const onSubmit = async (data: ContactInput) => {
    setErrorCount(0);
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error(String(res.status));
      setSubmittedName(data.name.split(" ")[0] ?? data.name);
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  const err = (name: keyof ContactInput) => {
    const msg = errors[name]?.message;
    return msg ? t(`errors.${msg}` as "errors.nameRequired") : undefined;
  };
  const id = (name: string) => `${uid}-${name}`;
  const describedBy = (name: keyof ContactInput, hint = false) =>
    [hint ? id(`${name}-hint`) : null, errors[name] ? id(`${name}-error`) : null].filter(Boolean).join(" ") || undefined;

  if (status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="panel panel-edge flex flex-col items-start p-8 outline-none md:p-12">
        <CheckCircle2 aria-hidden className="size-10 text-brand" />
        <h2 className="mt-6 text-3xl font-bold">{t("success.title")}</h2>
        <p className="mt-4 max-w-lg text-lg text-fg-2">{t("success.body", { name: submittedName, phone: site.phone })}</p>
        <button type="button" onClick={() => setStatus("idle")} className={buttonClasses({ variant: "outline", className: "mt-8" })}>
          {t("success.again")}
        </button>
      </div>
    );
  }

  const fieldError = (name: keyof ContactInput) =>
    errors[name] ? (
      <p id={id(`${name}-error`)} className="mt-2 flex items-center gap-1.5 text-sm text-[#ff8a8a]">
        <AlertCircle aria-hidden className="size-4 shrink-0" />
        {err(name)}
      </p>
    ) : null;


  return (
    <form onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate className="panel panel-edge p-6 sm:p-8 md:p-10" aria-labelledby={id("title")}>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 id={id("title")} className="text-2xl font-bold">
          {t("title")}
        </h2>
        <p className="text-sm text-muted">{t("requiredNote")}</p>
      </div>

      {status === "error" ? (
        <div ref={statusRef} tabIndex={-1} role="alert" className="mt-6 flex gap-3 rounded-[6px] border border-[#ff6b6b]/50 bg-[#ff6b6b]/10 p-4 outline-none">
          <AlertCircle aria-hidden className="mt-0.5 size-5 shrink-0 text-[#ff8a8a]" />
          <div>
            <p className="font-semibold text-white">{t("failure.title")}</p>
            <p className="mt-1 text-sm text-fg-2">{t("failure.body", { email: site.email, phone: site.phone })}</p>
            <p className="mt-2 flex flex-wrap gap-x-4 text-sm">
              <a className="underline hover:text-brand" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              <a className="underline hover:text-brand" href={`tel:${site.phoneE164}`}>
                {site.phone}
              </a>
            </p>
          </div>
        </div>
      ) : null}

      {errorCount > 0 ? (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="mt-6 rounded-[6px] border border-[#ff6b6b]/50 bg-[#ff6b6b]/10 p-4 text-sm text-white outline-none">
          {t("errors.summary", { count: errorCount })}
        </div>
      ) : null}

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor={id("name")} required>
            {t("name")}
          </Label>
          <input id={id("name")} autoComplete="name" className={cn(field, "h-12")} aria-invalid={!!errors.name} aria-required aria-describedby={describedBy("name")} {...register("name")} />
          {fieldError("name")}
        </div>
        <div>
          <Label htmlFor={id("email")} required>
            {t("email")}
          </Label>
          <input id={id("email")} type="email" inputMode="email" autoComplete="email" className={cn(field, "h-12")} aria-invalid={!!errors.email} aria-required aria-describedby={describedBy("email")} {...register("email")} />
          {fieldError("email")}
        </div>
        <div>
          <Label htmlFor={id("phone")}>{t("phone")}</Label>
          <input id={id("phone")} type="tel" inputMode="tel" autoComplete="tel" className={cn(field, "h-12")} aria-invalid={!!errors.phone} aria-describedby={describedBy("phone", true)} {...register("phone")} />
          <p id={id("phone-hint")} className="mt-2 text-sm text-muted">
            {t("phoneHint")}
          </p>
          {fieldError("phone")}
        </div>
        <div>
          <Label htmlFor={id("company")}>{t("company")}</Label>
          <input id={id("company")} autoComplete="organization" className={cn(field, "h-12")} aria-describedby={id("company-hint")} {...register("company")} />
          <p id={id("company-hint")} className="mt-2 text-sm text-muted">
            {t("companyHint")}
          </p>
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor={id("projectType")} required>
            {t("projectType")}
          </Label>
          <select id={id("projectType")} defaultValue="" className={cn(field, "h-12 appearance-none bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23FD6219' stroke-width='1.6'/%3E%3C/svg%3E\")] bg-[right_1rem_center] bg-no-repeat pr-10")} aria-invalid={!!errors.projectType} aria-required aria-describedby={describedBy("projectType")} {...register("projectType")}>
            <option value="" disabled>
              {t("projectTypePlaceholder")}
            </option>
            {projectTypes.map((p) => (
              <option key={p} value={p} className="bg-elevated">
                {t(`projectTypes.${p}`)}
              </option>
            ))}
          </select>
          {fieldError("projectType")}
        </div>

        <fieldset className="sm:col-span-2" aria-describedby={id("services-hint")}>
          <legend className="mb-1 font-display text-sm font-semibold text-white">{t("services")}</legend>
          <p id={id("services-hint")} className="mb-3 text-sm text-muted">
            {t("servicesHint")}
          </p>
          <div className="flex flex-wrap gap-2">
            {serviceOptions.map((s) => (
              <label key={s} className="relative cursor-pointer">
                <input type="checkbox" value={s} className="peer sr-only" {...register("services")} />
                <span className="flex min-h-11 items-center rounded-full border border-line-strong px-4 text-sm text-fg-2 transition-colors peer-checked:border-brand peer-checked:bg-brand/15 peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-bright hover:border-brand/60">
                  {t(`serviceOptions.${s}`)}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <Label htmlFor={id("budget")}>{t("budget")}</Label>
          <select id={id("budget")} className={cn(field, "h-12")} {...register("budget")}>
            <option value="">{t("budgetPlaceholder")}</option>
            {budgets.map((b) => (
              <option key={b} value={b} className="bg-elevated">
                {t(`budgets.${b}`)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label htmlFor={id("timeline")}>{t("timeline")}</Label>
          <select id={id("timeline")} className={cn(field, "h-12")} {...register("timeline")}>
            <option value="">{t("timelinePlaceholder")}</option>
            {timelines.map((tl) => (
              <option key={tl} value={tl} className="bg-elevated">
                {t(`timelines.${tl}`)}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor={id("message")} required>
            {t("message")}
          </Label>
          <textarea id={id("message")} rows={6} placeholder={t("messagePlaceholder")} className={cn(field, "min-h-40 py-3 leading-relaxed")} aria-invalid={!!errors.message} aria-required aria-describedby={describedBy("message")} {...register("message")} />
          {fieldError("message")}
        </div>

        {/* Honeypot: hidden from users and assistive tech */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={id("website")}>Website</label>
          <input id={id("website")} tabIndex={-1} autoComplete="off" {...register("website")} />
        </div>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 text-fg-2">
            <input
              type="checkbox"
              className="mt-0.5 size-5 shrink-0 accent-[#FD6219]"
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? id("consent-error") : undefined}
              {...register("consent")}
            />
            <span>
              {t("consent")}
              <span aria-hidden className="text-brand">
                {" "}
                *
              </span>
            </span>
          </label>
          {fieldError("consent")}
        </div>
      </div>

      <button type="submit" disabled={isSubmitting} className={buttonClasses({ size: "lg", className: "mt-10 w-full sm:w-auto" })}>
        {isSubmitting ? <Loader2 aria-hidden className="size-4 animate-spin" /> : null}
        {isSubmitting ? t("submitting") : t("submit")}
      </button>
    </form>
  );
}
