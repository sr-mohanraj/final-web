"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { rfqSchema, type RfqFormValues } from "@/lib/rfq-schema";
import products from "@/data/products.json";

export function RfqForm() {
  const searchParams = useSearchParams();
  const productSlug = searchParams.get("product");
  const prefilledProduct = products.find((p) => p.id === productSlug)?.name ?? "";

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<RfqFormValues>({
    resolver: zodResolver(rfqSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      country: "",
      productInterest: prefilledProduct,
      message: prefilledProduct ? `I'm interested in a quote for ${prefilledProduct}.` : "",
      website: "",
    },
  });

  useEffect(() => {
    if (prefilledProduct) {
      setValue("productInterest", prefilledProduct);
      setValue("message", `I'm interested in a quote for ${prefilledProduct}.`);
    }
  }, [prefilledProduct, setValue]);

  const [submitError, setSubmitError] = useState<string | null>(null);

  async function onSubmit(values: RfqFormValues) {
    setSubmitError(null);
    try {
      const res = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error ?? "Something went wrong. Please try again.");
      }
      reset({ ...values, name: "", company: "", email: "", phone: "", country: "", productInterest: "", message: "", website: "" });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (isSubmitSuccessful && !submitError) {
    return (
      <div
        role="status"
        className="flex flex-col items-center rounded-2xl border border-teal-200 bg-teal-50 p-10 text-center dark:border-navy-700 dark:bg-navy-800"
      >
        <CheckCircle2 className="h-10 w-10 text-teal-600 dark:text-seafoam-400" aria-hidden />
        <h3 className="mt-4 font-display text-xl font-bold text-navy-800 dark:text-ice-100">
          Request received
        </h3>
        <p className="mt-2 max-w-sm text-sm text-navy-500 dark:text-ice-300">
          Thank you for reaching out. Our export team will respond within 1-2 business days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" {...register("website")} />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" htmlFor="name" error={errors.name?.message}>
          <input
            id="name"
            type="text"
            autoComplete="name"
            className="form-input"
            aria-invalid={Boolean(errors.name)}
            {...register("name")}
          />
        </Field>
        <Field label="Company" htmlFor="company" error={errors.company?.message}>
          <input
            id="company"
            type="text"
            autoComplete="organization"
            className="form-input"
            aria-invalid={Boolean(errors.company)}
            {...register("company")}
          />
        </Field>
        <Field label="Email" htmlFor="email" error={errors.email?.message}>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className="form-input"
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
        </Field>
        <Field label="Phone (optional)" htmlFor="phone" error={errors.phone?.message}>
          <input id="phone" type="tel" autoComplete="tel" className="form-input" {...register("phone")} />
        </Field>
        <Field label="Country" htmlFor="country" error={errors.country?.message}>
          <input
            id="country"
            type="text"
            autoComplete="country-name"
            className="form-input"
            aria-invalid={Boolean(errors.country)}
            {...register("country")}
          />
        </Field>
        <Field label="Product Interest (optional)" htmlFor="productInterest">
          <input id="productInterest" type="text" className="form-input" {...register("productInterest")} />
        </Field>
      </div>

      <Field label="Message" htmlFor="message" error={errors.message?.message}>
        <textarea
          id="message"
          rows={5}
          className="form-input resize-none"
          aria-invalid={Boolean(errors.message)}
          {...register("message")}
        />
      </Field>

      {submitError && (
        <p role="alert" className="text-sm text-maroon-600">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="focus-ring inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-maroon-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-maroon-600 disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
        Submit Quote Request
      </button>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-navy-700 dark:text-ice-200">
        {label}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-1.5 text-xs text-maroon-600">
          {error}
        </p>
      )}
    </div>
  );
}
