"use client";

import { useEffect, useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { useInvitationModal } from "@/context/InvitationModalContext";

type AustinArea = "yes" | "no" | "";

const inputClass =
  "w-full rounded-md border border-border bg-panel px-4 py-3 text-sm text-ink placeholder:text-ink-muted/40 outline-none transition-colors focus:border-gold";

const errorClass = "text-xs text-red-400";

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={htmlFor}
        className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-muted"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

function ToggleOption({
  id,
  name,
  label,
  checked,
  onSelect,
}: {
  id: string;
  name: string;
  label: string;
  checked: boolean;
  onSelect: () => void;
}) {
  return (
    <div className="flex-1">
      <input
        type="radio"
        id={id}
        name={name}
        value={label.toLowerCase()}
        checked={checked}
        onChange={onSelect}
        required
        className="peer sr-only"
      />
      <label
        htmlFor={id}
        className={`block cursor-pointer select-none rounded-md border px-4 py-3 text-center text-sm transition-colors ${
          checked
            ? "border-gold bg-gold text-background"
            : "border-border text-ink-muted hover:border-gold/50 hover:text-ink"
        }`}
      >
        {label}
      </label>
    </div>
  );
}

export default function InvitationModal() {
  const { isOpen, close } = useInvitationModal();
  const [visible, setVisible] = useState(false);
  const [state, handleSubmit] = useForm("mjgnqjko");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [austinArea, setAustinArea] = useState<AustinArea>("");

  useEffect(() => {
    if (!isOpen) return;

    const raf = requestAnimationFrame(() => setVisible(true));
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  if (!isOpen) return null;

  return (
    <div
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      className={`fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/70 p-4 py-10 transition-opacity duration-300 sm:items-center ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="invitation-modal-title"
        className={`relative w-full max-w-lg rounded-xl border border-border bg-background p-8 shadow-2xl transition-all duration-300 sm:p-10 ${
          visible ? "translate-y-0 scale-100 opacity-100" : "translate-y-4 scale-95 opacity-0"
        }`}
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center text-ink-muted transition-colors hover:text-gold"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="h-4 w-4"
          >
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>

        {state.succeeded ? (
          <div className="flex min-h-[240px] flex-col items-center justify-center text-center">
            <p className="font-serif text-2xl leading-snug text-ink sm:text-3xl">
              We&apos;ll reach out soon. In the meantime — go play a round.
            </p>
          </div>
        ) : (
          <>
            <h2
              id="invitation-modal-title"
              className="pr-8 font-serif text-2xl text-ink sm:text-3xl"
            >
              Start the Conversation
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Membership is by invitation only. Tell us a bit about yourself.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
              <Field label="Full Name" htmlFor="fullName">
                <input
                  id="fullName"
                  name="Full Name"
                  type="text"
                  required
                  autoFocus
                  className={inputClass}
                />
              </Field>

              <Field label="Email Address" htmlFor="email">
                <input
                  id="email"
                  name="Email Address"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className={inputClass}
                />
                <input type="hidden" name="_replyto" value={email} />
                <ValidationError
                  field="Email Address"
                  errors={state.errors}
                  className={errorClass}
                />
              </Field>

              <Field label="City & State" htmlFor="city">
                <input
                  id="city"
                  name="City & State"
                  type="text"
                  required
                  placeholder="Austin, TX"
                  value={city}
                  onChange={(event) => setCity(event.target.value)}
                  className={inputClass}
                />
              </Field>

              <div className="flex flex-col gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-muted">
                  Are you in the greater Austin area?
                </span>
                <div className="flex gap-3">
                  <ToggleOption
                    id="austin-yes"
                    name="Greater Austin Area?"
                    label="Yes"
                    checked={austinArea === "yes"}
                    onSelect={() => setAustinArea("yes")}
                  />
                  <ToggleOption
                    id="austin-no"
                    name="Greater Austin Area?"
                    label="No"
                    checked={austinArea === "no"}
                    onSelect={() => setAustinArea("no")}
                  />
                </div>
              </div>

              {austinArea === "yes" && (
                <>
                  <Field label="How did you hear about The Round?" htmlFor="hearAbout">
                    <input
                      id="hearAbout"
                      name="How did you hear about The Round?"
                      type="text"
                      required
                      className={inputClass}
                    />
                  </Field>
                  <Field
                    label="Tell us a bit about yourself and what brought you here."
                    htmlFor="aboutYou"
                  >
                    <textarea
                      id="aboutYou"
                      name="Tell us a bit about yourself and what brought you here."
                      rows={4}
                      required
                      className={inputClass}
                    />
                  </Field>
                </>
              )}

              {austinArea === "no" && (
                <Field
                  label="We're expanding. Where should The Round go next?"
                  htmlFor="expansionCity"
                >
                  <input
                    key={`expansion-${austinArea}`}
                    id="expansionCity"
                    name="Where should The Round go next?"
                    type="text"
                    required
                    defaultValue={city}
                    className={inputClass}
                  />
                </Field>
              )}

              <ValidationError errors={state.errors} className={errorClass} />

              <button
                type="submit"
                disabled={state.submitting}
                className="mt-2 w-full bg-gold px-6 py-3.5 text-center font-mono text-xs uppercase tracking-[0.15em] text-background transition-[filter] hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Request an Invitation
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
