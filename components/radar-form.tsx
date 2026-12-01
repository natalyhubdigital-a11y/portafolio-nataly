"use client";

import { useActionState, useEffect, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";

import { submitRadar } from "@/app/actions/submit-radar";
import { radar } from "@/content/radar";
import {
  HONEYPOT_FIELD,
  RADAR_STEP_FIELDS,
  emptyRadarValues,
  firstRadarStepWithErrors,
  initialRadarFormState,
  radarErrorsForStep,
  readRadarForm,
  validateRadar,
  type RadarField,
  type RawRadar,
} from "@/lib/validate-radar";

const labelClass = "text-xs font-medium uppercase tracking-[0.12em] text-tertiary";
const controlClass =
  "w-full border border-graphite bg-transparent px-4 py-3 text-base text-white outline-none placeholder:text-tertiary focus:border-white";
const fieldClass = `mt-2 ${controlClass}`;

const fields = radar.form.fields;
const lastStep = RADAR_STEP_FIELDS.length - 1;

function subscribeToPreview() {
  return () => {};
}

function readSuccessPreview() {
  if (process.env.NODE_ENV !== "development") return false;
  return new URLSearchParams(window.location.search).get("radar") === "exito";
}

function noSuccessPreview() {
  return false;
}

function describedBy(hintId: string | undefined, errorId: string, error: string | undefined): string | undefined {
  const ids = [hintId, error ? errorId : undefined].filter(Boolean);
  return ids.length > 0 ? ids.join(" ") : undefined;
}

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-sm text-danger">
      {message}
    </p>
  );
}

function FieldLabel({
  htmlFor,
  label,
  required = false,
  optional,
}: {
  htmlFor: string;
  label: string;
  required?: boolean;
  optional?: string;
}) {
  return (
    <label htmlFor={htmlFor} className={labelClass}>
      {label}{" "}
      {required ? (
        <span aria-hidden="true">*</span>
      ) : (
        <span className="normal-case tracking-normal">({optional})</span>
      )}
    </label>
  );
}

function TextControl({
  name,
  label,
  placeholder,
  hint,
  optional,
  required = false,
  error,
  defaultValue,
  type = "text",
  autoComplete,
  inputMode,
  maxLength,
  autoCapitalize,
  spellCheck,
  enterKeyHint,
}: {
  name: RadarField;
  label: string;
  placeholder: string;
  hint?: string;
  optional?: string;
  required?: boolean;
  error: string | undefined;
  defaultValue: string;
  type?: "text" | "email" | "tel" | "url";
  autoComplete?: string;
  inputMode?: "email" | "tel" | "url" | "text";
  maxLength: number;
  autoCapitalize?: "none" | "words" | "sentences";
  spellCheck?: boolean;
  enterKeyHint?: "next" | "send";
}) {
  const id = `radar-${name}`;
  const errorId = `${id}-error`;
  const hintId = hint ? `${id}-hint` : undefined;

  return (
    <div>
      <FieldLabel htmlFor={id} label={label} required={required} optional={optional} />
      {hint ? (
        <p id={hintId} className="mt-2 text-sm leading-relaxed text-tertiary">
          {hint}
        </p>
      ) : null}
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        inputMode={inputMode}
        maxLength={maxLength}
        autoCapitalize={autoCapitalize}
        spellCheck={spellCheck}
        enterKeyHint={enterKeyHint}
        defaultValue={defaultValue}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(hintId, errorId, error)}
        className={fieldClass}
      />
      <FieldError id={errorId} message={error} />
    </div>
  );
}

function TextAreaControl({
  name,
  label,
  placeholder,
  hint,
  error,
  defaultValue,
  maxLength,
  rows = 4,
}: {
  name: RadarField;
  label: string;
  placeholder: string;
  hint?: string;
  error: string | undefined;
  defaultValue: string;
  maxLength: number;
  rows?: number;
}) {
  const id = `radar-${name}`;
  const errorId = `${id}-error`;
  const hintId = hint ? `${id}-hint` : undefined;

  return (
    <div>
      <FieldLabel htmlFor={id} label={label} required />
      {hint ? (
        <p id={hintId} className="mt-2 text-sm leading-relaxed text-tertiary">
          {hint}
        </p>
      ) : null}
      <textarea
        id={id}
        name={name}
        required
        rows={rows}
        maxLength={maxLength}
        defaultValue={defaultValue}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(hintId, errorId, error)}
        className={`${fieldClass} min-h-28 resize-y`}
      />
      <FieldError id={errorId} message={error} />
    </div>
  );
}

function SelectControl({
  name,
  label,
  placeholder,
  hint,
  options,
  error,
  defaultValue,
}: {
  name: RadarField;
  label: string;
  placeholder: string;
  hint: string;
  options: readonly { value: string; label: string }[];
  error: string | undefined;
  defaultValue: string;
}) {
  const id = `radar-${name}`;
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  return (
    <div>
      <FieldLabel htmlFor={id} label={label} required />
      <p id={hintId} className="mt-2 text-sm leading-relaxed text-tertiary">
        {hint}
      </p>
      <div className="relative mt-2">
        <select
          id={id}
          name={name}
          required
          defaultValue={defaultValue}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy(hintId, errorId, error)}
          className={`${controlClass} h-12 appearance-none bg-void pr-12`}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <span aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-tertiary">
          ▾
        </span>
      </div>
      <FieldError id={errorId} message={error} />
    </div>
  );
}

function ChoiceGroup({
  name,
  legend,
  hint,
  options,
  selected,
  error,
}: {
  name: "channels" | "tools";
  legend: string;
  hint: string;
  options: readonly { value: string; label: string }[];
  selected: readonly string[];
  error: string | undefined;
}) {
  const errorId = `radar-${name}-error`;
  const hintId = `radar-${name}-hint`;

  return (
    <fieldset aria-invalid={Boolean(error) || undefined} aria-describedby={describedBy(hintId, errorId, error)}>
      <legend className={labelClass}>
        {legend} <span aria-hidden="true">*</span>
      </legend>
      <p id={hintId} className="mt-2 text-sm leading-relaxed text-tertiary">
        {hint}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option.value}
            className="relative inline-flex min-h-11 max-w-full cursor-pointer items-center rounded-full border border-graphite px-4 py-2 text-left text-sm leading-snug text-white focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-cream has-[:checked]:border-cream has-[:checked]:bg-cream has-[:checked]:text-void"
          >
            <input
              type="checkbox"
              name={name}
              value={option.value}
              defaultChecked={selected.includes(option.value)}
              className="absolute inset-0 cursor-pointer opacity-0"
            />
            {option.label}
          </label>
        ))}
      </div>
      <FieldError id={errorId} message={error} />
    </fieldset>
  );
}

function HiddenValue({ name, value }: { name: RadarField; value: string }) {
  return <input type="hidden" name={name} defaultValue={value} />;
}

function MirroredFields({ draft, step }: { draft: RawRadar; step: number }) {
  const nodes: ReactNode[] = [];

  RADAR_STEP_FIELDS.forEach((stepFields, index) => {
    if (index === step) return;

    for (const field of stepFields) {
      if (field === "channels" || field === "tools") {
        draft[field].forEach((value) => {
          nodes.push(<HiddenValue key={`${field}-${value}`} name={field} value={value} />);
        });
        continue;
      }

      if (field === "consent") {
        if (draft.consent) nodes.push(<HiddenValue key="consent" name="consent" value="yes" />);
        continue;
      }

      const currentValue = draft[field];
      nodes.push(<HiddenValue key={`${field}-${currentValue}`} name={field} value={currentValue} />);
    }
  });

  return nodes;
}

export function RadarForm() {
  const [state, formAction, pending] = useActionState(submitRadar, initialRadarFormState);
  const devPreview = useSyncExternalStore(subscribeToPreview, readSuccessPreview, noSuccessPreview);
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<RawRadar>(emptyRadarValues);
  const [seenRevision, setSeenRevision] = useState(state.revision);
  const [localErrors, setLocalErrors] = useState(state.fieldErrors);
  const [summary, setSummary] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);
  const focusedStep = useRef<number | null>(null);
  const success = state.status === "success" || devPreview;
  const current = radar.form.steps[step];

  if (state.revision !== seenRevision) {
    setSeenRevision(state.revision);
    setDraft(state.values);
    setLocalErrors(state.fieldErrors);
    setSummary("");
    const jump = firstRadarStepWithErrors(state.fieldErrors);
    if (jump !== null) setStep(jump);
  }

  useEffect(() => {
    if (focusedStep.current === null || focusedStep.current === step) {
      focusedStep.current = step;
      return;
    }
    focusedStep.current = step;
    headingRef.current?.focus();
  }, [step]);

  const message = summary || (state.status === "error" ? state.message : "");

  useEffect(() => {
    if (success || message.length === 0) return;
    alertRef.current?.focus();
  }, [message, localErrors, success]);

  function showStepErrors(raw: RawRadar, stepIndex: number): boolean {
    const result = validateRadar(raw);
    if (result.ok) return false;

    const stepErrors = radarErrorsForStep(result.fieldErrors, stepIndex);
    if (Object.keys(stepErrors).length === 0) return false;

    setLocalErrors(stepErrors);
    setSummary(radar.form.errors.summary);
    return true;
  }

  function remember(form: HTMLFormElement): RawRadar {
    const raw = readRadarForm(new FormData(form));
    setDraft(raw);
    return raw;
  }

  function goTo(form: HTMLFormElement, nextStep: number) {
    const raw = remember(form);
    if (nextStep > step && showStepErrors(raw, step)) return;
    setLocalErrors({});
    setSummary("");
    setStep(nextStep);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    const raw = readRadarForm(new FormData(event.currentTarget));

    if (step < lastStep) {
      event.preventDefault();
      setDraft(raw);
      if (showStepErrors(raw, step)) return;
      setLocalErrors({});
      setSummary("");
      setStep(step + 1);
      return;
    }

    const result = validateRadar(raw);
    if (!result.ok) {
      event.preventDefault();
      setDraft(raw);
      setLocalErrors(result.fieldErrors);
      setSummary(radar.form.errors.summary);
      const jump = firstRadarStepWithErrors(result.fieldErrors);
      if (jump !== null) setStep(jump);
    }
  }

  if (success) {
    return (
      <div className="rounded-[10px] bg-cream px-6 py-10 text-void" role="status" data-status="success">
        <h3 ref={headingRef} tabIndex={-1} className="text-3xl font-medium tracking-tight outline-none">
          {radar.form.successTitle}
        </h3>
        <p className="mt-4 max-w-[40ch] text-lg leading-relaxed">{radar.form.successBody}</p>
      </div>
    );
  }

  const enterKeyHint = step === lastStep ? "send" : "next";

  return (
    <form
      ref={formRef}
      key={state.revision}
      action={formAction}
      noValidate
      data-step={step + 1}
      aria-busy={pending}
      onSubmit={onSubmit}
      className="relative flex flex-col gap-6"
    >
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-tertiary">
          {radar.form.stepLabel} {step + 1} {radar.form.stepOf} {radar.form.steps.length}
        </p>
        <ol aria-label={radar.form.progressLabel} className="mt-3 grid grid-cols-4 gap-2">
          {radar.form.steps.map((item, index) => {
            const reached = index <= step;
            return (
              <li key={item.title}>
                <button
                  type="button"
                  disabled={pending || index > step}
                  aria-current={index === step ? "step" : undefined}
                  onClick={() => {
                    if (!formRef.current || index === step) return;
                    goTo(formRef.current, index);
                  }}
                  className="w-full text-left disabled:cursor-default"
                >
                  <span className={`block h-1 ${reached ? "bg-cream" : "bg-graphite"}`} />
                  <span className={`mt-2 block text-xs leading-tight ${reached ? "text-white" : "text-tertiary"}`}>
                    {item.title}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="scroll-mt-28">
        <h3 ref={headingRef} tabIndex={-1} className="text-2xl font-medium tracking-tight text-white outline-none">
          {current?.title}
        </h3>
        <p className="mt-2 text-base leading-relaxed text-secondary">{current?.description}</p>
      </div>

      <p className="text-sm text-tertiary">{radar.form.requiredNote}</p>

      {message ? (
        <div
          ref={alertRef}
          tabIndex={-1}
          role="alert"
          className="rounded-[10px] border border-danger/50 px-4 py-3 text-sm text-danger outline-none"
        >
          {message}
        </div>
      ) : null}

      <div className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label>
          {radar.form.honeypotLabel}
          <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <MirroredFields draft={draft} step={step} />

      {step === 0 ? (
        <div className="flex flex-col gap-5">
          <TextControl
            name="brandName"
            label={fields.brandName.label}
            placeholder={fields.brandName.placeholder}
            autoComplete="organization"
            autoCapitalize="words"
            maxLength={160}
            required
            error={localErrors.brandName}
            defaultValue={draft.brandName}
            enterKeyHint={enterKeyHint}
          />
          <TextControl
            name="brandVariants"
            label={fields.brandVariants.label}
            placeholder={fields.brandVariants.placeholder}
            hint={fields.brandVariants.hint}
            optional={fields.brandVariants.optional}
            autoCapitalize="sentences"
            maxLength={500}
            error={localErrors.brandVariants}
            defaultValue={draft.brandVariants}
            enterKeyHint={enterKeyHint}
          />
          <TextControl
            name="website"
            type="url"
            label={fields.website.label}
            placeholder={fields.website.placeholder}
            autoComplete="url"
            inputMode="url"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={300}
            required
            error={localErrors.website}
            defaultValue={draft.website}
            enterKeyHint={enterKeyHint}
          />
          <TextAreaControl
            name="socialNetworks"
            label={fields.socialNetworks.label}
            placeholder={fields.socialNetworks.placeholder}
            hint={fields.socialNetworks.hint}
            maxLength={2000}
            error={localErrors.socialNetworks}
            defaultValue={draft.socialNetworks}
          />
        </div>
      ) : null}

      {step === 1 ? (
        <div className="flex flex-col gap-5">
          <TextAreaControl
            name="services"
            label={fields.services.label}
            placeholder={fields.services.placeholder}
            maxLength={2000}
            error={localErrors.services}
            defaultValue={draft.services}
          />
          <TextAreaControl
            name="cities"
            label={fields.cities.label}
            placeholder={fields.cities.placeholder}
            hint={fields.cities.hint}
            maxLength={2000}
            error={localErrors.cities}
            defaultValue={draft.cities}
          />
          <TextAreaControl
            name="competitors"
            label={fields.competitors.label}
            placeholder={fields.competitors.placeholder}
            hint={fields.competitors.hint}
            maxLength={2000}
            error={localErrors.competitors}
            defaultValue={draft.competitors}
          />
          <TextAreaControl
            name="keySearches"
            label={fields.keySearches.label}
            placeholder={fields.keySearches.placeholder}
            hint={fields.keySearches.hint}
            maxLength={2000}
            error={localErrors.keySearches}
            defaultValue={draft.keySearches}
          />
        </div>
      ) : null}

      {step === 2 ? (
        <div className="flex flex-col gap-5">
          <SelectControl
            name="teamSize"
            label={fields.teamSize.label}
            placeholder={fields.teamSize.placeholder}
            hint={fields.teamSize.hint}
            options={fields.teamSize.options}
            error={localErrors.teamSize}
            defaultValue={draft.teamSize}
          />
          <ChoiceGroup
            name="channels"
            legend={fields.channels.label}
            hint={fields.channels.hint}
            options={fields.channels.options}
            selected={draft.channels}
            error={localErrors.channels}
          />
          <ChoiceGroup
            name="tools"
            legend={fields.tools.label}
            hint={fields.tools.hint}
            options={fields.tools.options}
            selected={draft.tools}
            error={localErrors.tools}
          />
          <TextControl
            name="toolsOther"
            label={fields.toolsOther.label}
            placeholder={fields.toolsOther.placeholder}
            hint={fields.toolsOther.hint}
            optional={fields.toolsOther.optional}
            maxLength={200}
            error={localErrors.toolsOther}
            defaultValue={draft.toolsOther}
            enterKeyHint={enterKeyHint}
          />
          <SelectControl
            name="leadVolume"
            label={fields.leadVolume.label}
            placeholder={fields.leadVolume.placeholder}
            hint={fields.leadVolume.hint}
            options={fields.leadVolume.options}
            error={localErrors.leadVolume}
            defaultValue={draft.leadVolume}
          />
          <SelectControl
            name="responseTime"
            label={fields.responseTime.label}
            placeholder={fields.responseTime.placeholder}
            hint={fields.responseTime.hint}
            options={fields.responseTime.options}
            error={localErrors.responseTime}
            defaultValue={draft.responseTime}
          />
          <TextAreaControl
            name="mainPain"
            label={fields.mainPain.label}
            placeholder={fields.mainPain.placeholder}
            maxLength={2000}
            rows={5}
            error={localErrors.mainPain}
            defaultValue={draft.mainPain}
          />
        </div>
      ) : null}

      {step === 3 ? (
        <div className="flex flex-col gap-5">
          <TextControl
            name="fullName"
            label={fields.fullName.label}
            placeholder={fields.fullName.placeholder}
            autoComplete="name"
            autoCapitalize="words"
            maxLength={120}
            required
            error={localErrors.fullName}
            defaultValue={draft.fullName}
            enterKeyHint={enterKeyHint}
          />
          <TextControl
            name="email"
            type="email"
            label={fields.email.label}
            placeholder={fields.email.placeholder}
            autoComplete="email"
            inputMode="email"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={160}
            required
            error={localErrors.email}
            defaultValue={draft.email}
            enterKeyHint={enterKeyHint}
          />
          <TextControl
            name="whatsapp"
            type="tel"
            label={fields.whatsapp.label}
            placeholder={fields.whatsapp.placeholder}
            autoComplete="tel"
            inputMode="tel"
            autoCapitalize="none"
            maxLength={24}
            required
            error={localErrors.whatsapp}
            defaultValue={draft.whatsapp}
            enterKeyHint="send"
          />
          <div>
            <label htmlFor="radar-consent" className="flex items-start gap-3 text-sm leading-relaxed text-secondary">
              <input
                id="radar-consent"
                name="consent"
                type="checkbox"
                value="yes"
                defaultChecked={draft.consent}
                required
                aria-invalid={Boolean(localErrors.consent)}
                aria-describedby={localErrors.consent ? "radar-consent-error" : undefined}
                className="mt-1 size-5 shrink-0 accent-cream"
              />
              <span>
                {fields.consent} <span aria-hidden="true">*</span>
              </span>
            </label>
            <FieldError id="radar-consent-error" message={localErrors.consent} />
          </div>
        </div>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {step > 0 ? (
          <button
            type="button"
            disabled={pending}
            onClick={() => {
              if (!formRef.current) return;
              goTo(formRef.current, step - 1);
            }}
            className="order-2 inline-flex h-12 w-full items-center justify-center rounded-full border border-white px-6 font-medium text-white disabled:opacity-70 sm:order-1 sm:w-auto"
          >
            {radar.form.back}
          </button>
        ) : (
          <span className="hidden sm:order-1 sm:block" />
        )}
        {step < lastStep ? (
          <button
            type="button"
            disabled={pending}
            onClick={() => {
              if (!formRef.current) return;
              goTo(formRef.current, step + 1);
            }}
            className="order-1 inline-flex h-12 w-full items-center justify-center rounded-full bg-cream px-6 font-medium text-void disabled:cursor-wait disabled:opacity-70 sm:order-2 sm:w-auto"
          >
            {radar.form.next}
          </button>
        ) : (
          <button
            type="submit"
            disabled={pending}
            className="order-1 inline-flex h-12 w-full items-center justify-center rounded-full bg-cream px-6 font-medium text-void disabled:cursor-wait disabled:opacity-70 sm:order-2 sm:w-auto"
          >
            {pending ? radar.form.pending : radar.form.submit}
          </button>
        )}
      </div>
    </form>
  );
}
