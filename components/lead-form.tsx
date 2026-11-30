"use client";

import { useActionState, useEffect, useRef, useSyncExternalStore } from "react";

import { submitLead } from "@/app/actions/submit-lead";
import { site } from "@/content/site";
import { HONEYPOT_FIELD, initialLeadFormState, type LeadField } from "@/lib/validate-lead";

const fieldClassName =
  "mt-2 w-full border border-graphite bg-transparent px-4 py-3 text-base text-white outline-none placeholder:text-tertiary focus:border-white";

function subscribeToPreview() {
  return () => {};
}

// Solo en desarrollo: ?formulario=exito muestra el estado de éxito sin guardar un lead.
function readSuccessPreview() {
  if (process.env.NODE_ENV !== "development") return false;
  return new URLSearchParams(window.location.search).get("formulario") === "exito";
}

function noSuccessPreview() {
  return false;
}

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-sm text-danger">
      {message}
    </p>
  );
}

export function LeadForm() {
  const [state, formAction, pending] = useActionState(submitLead, initialLeadFormState);
  const devPreview = useSyncExternalStore(subscribeToPreview, readSuccessPreview, noSuccessPreview);
  const successRef = useRef<HTMLHeadingElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);
  const success = state.status === "success" || devPreview;

  useEffect(() => {
    if (success) successRef.current?.focus();
  }, [success]);

  useEffect(() => {
    if (state.status === "error") alertRef.current?.focus();
  }, [state]);

  if (success) {
    return (
      <div className="rounded-[10px] bg-cream px-6 py-10 text-void" role="status">
        <h3 ref={successRef} tabIndex={-1} className="text-3xl font-medium tracking-tight outline-none">
          {site.form.successTitle}
        </h3>
        <p className="mt-4 max-w-[40ch] text-lg leading-relaxed">{site.form.successBody}</p>
      </div>
    );
  }

  const errors = state.fieldErrors;

  return (
    <form
      key={state.revision}
      action={formAction}
      noValidate
      aria-busy={pending}
      className="relative flex flex-col gap-5"
    >
      <p className="text-sm text-tertiary">{site.form.requiredNote}</p>
      {state.status === "error" ? (
        <div
          ref={alertRef}
          tabIndex={-1}
          role="alert"
          className="rounded-[10px] border border-danger/50 px-4 py-3 text-sm text-danger outline-none"
        >
          {state.message}
        </div>
      ) : null}

      <div className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label>
          {site.form.honeypotLabel}
          <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <TextField
        name="fullName"
        label={site.form.fields.fullName.label}
        placeholder={site.form.fields.fullName.placeholder}
        autoComplete="name"
        defaultValue={state.values.fullName}
        required
        error={errors.fullName}
      />
      <TextField
        name="email"
        type="email"
        label={site.form.fields.email.label}
        placeholder={site.form.fields.email.placeholder}
        autoComplete="email"
        inputMode="email"
        defaultValue={state.values.email}
        required
        error={errors.email}
      />
      <TextField
        name="company"
        label={site.form.fields.company.label}
        placeholder={site.form.fields.company.placeholder}
        autoComplete="organization"
        defaultValue={state.values.company}
        required
        error={errors.company}
      />
      <TextField
        name="phone"
        type="tel"
        label={site.form.fields.phone.label}
        optional={site.form.fields.phone.optional}
        placeholder={site.form.fields.phone.placeholder}
        autoComplete="tel"
        inputMode="tel"
        defaultValue={state.values.phone}
        error={errors.phone}
      />

      <div>
        <label htmlFor="lead-problem" className="text-xs font-medium uppercase tracking-[0.12em] text-tertiary">
          {site.form.fields.problem.label} <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="lead-problem"
          name="problem"
          required
          minLength={10}
          maxLength={2000}
          rows={5}
          defaultValue={state.values.problem}
          placeholder={site.form.fields.problem.placeholder}
          aria-invalid={Boolean(errors.problem)}
          aria-describedby={errors.problem ? "lead-problem-error" : undefined}
          className={`${fieldClassName} min-h-32 resize-y`}
        />
        <FieldError id="lead-problem-error" message={errors.problem} />
      </div>

      <div>
        <label htmlFor="lead-consent" className="flex items-start gap-3 text-sm leading-relaxed text-secondary">
          <input
            id="lead-consent"
            name="consent"
            type="checkbox"
            value="yes"
            defaultChecked={state.values.consent}
            required
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "lead-consent-error" : undefined}
            className="mt-1 size-5 accent-cream"
          />
          <span>
            {site.form.fields.consent} <span aria-hidden="true">*</span>
          </span>
        </label>
        <FieldError id="lead-consent-error" message={errors.consent} />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-12 items-center justify-center rounded-full bg-cream px-6 font-medium text-void disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? site.form.pending : site.form.submit}
      </button>
    </form>
  );
}

function TextField({
  name,
  label,
  placeholder,
  autoComplete,
  type = "text",
  inputMode,
  required = false,
  optional,
  error,
  defaultValue,
}: {
  name: LeadField;
  label: string;
  placeholder: string;
  autoComplete: string;
  type?: "text" | "email" | "tel";
  inputMode?: "email" | "tel";
  required?: boolean;
  optional?: string;
  error: string | undefined;
  defaultValue: string;
}) {
  const id = `lead-${name}`;
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className="text-xs font-medium uppercase tracking-[0.12em] text-tertiary">
        {label}{" "}
        {required ? <span aria-hidden="true">*</span> : <span className="normal-case tracking-normal">({optional})</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        inputMode={inputMode}
        maxLength={name === "fullName" ? 120 : name === "phone" ? 24 : 160}
        defaultValue={defaultValue}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={fieldClassName}
      />
      <FieldError id={errorId} message={error} />
    </div>
  );
}
