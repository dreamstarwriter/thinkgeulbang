"use client";

import { useEffect, useRef, useState, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { createPortal, useFormStatus } from "react-dom";
import NextLink, { useLinkStatus } from "next/link";

function ProgressNotice({ children }: { children: ReactNode }) {
  return <div className="site-progress-notice" role="status" aria-live="polite">
    <span className="site-progress-spinner" aria-hidden="true" />{children}
  </div>;
}

// Keep the existing Next Link behavior (prefetch, scrolling, browser modifiers)
// and only display feedback for real pending navigation.
function LinkFeedback() {
  const { pending } = useLinkStatus();
  return <>
    <span hidden className="site-link-signal" data-pending={pending ? "true" : undefined} />
    {pending && typeof document !== "undefined" && createPortal(<ProgressNotice>페이지 이동 중…</ProgressNotice>, document.body)}
  </>;
}

export default function FeedbackLink({ children, onClick, href, ...props }: ComponentPropsWithoutRef<typeof NextLink>) {
  const internal = typeof href !== "string" || (href.startsWith("/") && !href.startsWith("//"));
  return <NextLink href={href} {...props} data-feedback-link={internal ? "true" : undefined} onClick={event => {
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey &&
        event.currentTarget.querySelector('.site-link-signal[data-pending="true"]')) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  }}>{children}{internal && <LinkFeedback />}</NextLink>;
}

type PendingButtonProps = ComponentPropsWithoutRef<"button"> & {
  pendingLabel?: string;
  busy?: boolean;
};

// For server actions, React owns the pending state; preserve the name/value of
// the clicked submitter, including the distinct draft/private/publish intents.
export function PendingButton({ children, disabled, busy = false, pendingLabel = "처리 중…", className, name, value, type = "submit", ...props }: PendingButtonProps) {
  const status = useFormStatus();
  const pending = busy || (type === "submit" && status.pending);
  const ownAction = busy || (type === "submit" && status.pending && (!name || status.data.get(name) === String(value ?? "")));
  return <button {...props} name={name} value={value} type={type}
    className={[className, "site-pending-button"].filter(Boolean).join(" ")}
    disabled={disabled || pending}
    aria-busy={ownAction || undefined}
    data-action-pending={ownAction ? "true" : undefined}>
    <span className="site-button-content">
      <span className="site-button-label">{children}</span>
      <span className="site-button-busy" aria-hidden={!ownAction} role={ownAction ? "status" : undefined}><span className="site-progress-spinner" aria-hidden="true" />{pendingLabel}</span>
    </span>
  </button>;
}

// Native GET forms and multipart POSTs (file upload) navigate the browser rather
// than run a React action. Observe valid submissions without replacing them or
// disabling a submitter before the browser serializes its name/value.
export function NativeInteractionFeedback() {
  const [message, setMessage] = useState("");
  const active = useRef<{ element: HTMLElement; form?: HTMLFormElement; timeout?: ReturnType<typeof setTimeout> } | null>(null);

  useEffect(() => {
    function clear() {
      const previous = active.current;
      if (previous) {
        clearTimeout(previous.timeout);
        previous.element.removeAttribute("data-native-pending");
        previous.element.removeAttribute("aria-disabled");
        previous.element.removeAttribute("aria-busy");
        previous.form?.removeAttribute("data-native-pending");
      }
      active.current = null;
      setMessage("");
    }
    function start(element: HTMLElement, label: string, form?: HTMLFormElement) {
      clear();
      element.dataset.nativePending = "true";
      element.setAttribute("aria-busy", "true");
      element.setAttribute("aria-disabled", "true");
      if (form) form.dataset.nativePending = "true";
      // A canceled native link must not leave the progress notice permanently.
      // A native form remains locked until the browser navigates or is restored.
      active.current = { element, form, timeout: form ? undefined : setTimeout(clear, 15000) };
      setMessage(label);
    }
    function submit(event: SubmitEvent) {
      const form = event.target;
      if (!(form instanceof HTMLFormElement) || !form.hasAttribute("data-native-feedback")) return;
      if (form.dataset.nativePending === "true" || active.current?.form) { event.preventDefault(); return; }
      if (event.defaultPrevented || form.method === "dialog" || (form.target && form.target !== "_self")) return;
      const button = event.submitter instanceof HTMLElement ? event.submitter : form.querySelector<HTMLElement>('button[type="submit"]:not(:disabled)');
      if (!button) return;
      start(button, form.method.toLowerCase() === "post" ? "파일 업로드 중…" : "검색 중…", form);
    }
    function click(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!link || link.dataset.feedbackLink === "true" || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      if (link.dataset.nativePending === "true") { event.preventDefault(); return; }
      const raw = link.getAttribute("href") ?? "";
      if (!raw || raw.startsWith("#")) return;
      let destination: URL;
      try { destination = new URL(link.href, window.location.href); } catch { return; }
      if (!["http:", "https:"].includes(destination.protocol) || destination.searchParams.has("download") || destination.pathname.startsWith("/api/")) return;
      if (destination.origin === location.origin && destination.pathname === location.pathname &&
          destination.search === location.search && destination.hash) return;
      // A separate, in-flight native form is not canceled by a navigation hint.
      if (active.current?.form) return;
      start(link, "페이지 이동 중…");
    }
    document.addEventListener("submit", submit);
    document.addEventListener("click", click);
    window.addEventListener("pageshow", clear);
    return () => {
      document.removeEventListener("submit", submit);
      document.removeEventListener("click", click);
      window.removeEventListener("pageshow", clear);
      clear();
    };
  }, []);

  return message ? <ProgressNotice>{message}</ProgressNotice> : null;
}
