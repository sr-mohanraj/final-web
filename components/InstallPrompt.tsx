"use client";

import { useEffect, useState } from "react";
import { Download, Share, SquarePlus, X } from "lucide-react";
import { useInstallPrompt } from "@/lib/useInstallPrompt";
import { Button } from "./ui/Button";

const DISMISS_KEY = "ue-install-banner-dismissed";

/** Sitewide dismissible bottom banner prompting mobile visitors to install the PWA. */
export function InstallBanner() {
  const { canPromptInstall, promptInstall, installed, ios } = useInstallPrompt();
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setDismissed(window.localStorage.getItem(DISMISS_KEY) === "1");
  }, []);

  const eligible = !installed && (canPromptInstall || ios);
  if (!eligible || dismissed) return null;

  const dismiss = () => {
    setDismissed(true);
    window.localStorage.setItem(DISMISS_KEY, "1");
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-navy-100 bg-white/95 p-4 shadow-card-hover backdrop-blur-md dark:border-navy-700 dark:bg-navy-800/95 sm:bottom-5 sm:left-5 sm:right-auto sm:max-w-sm sm:rounded-2xl sm:border">
      <button
        type="button"
        onClick={dismiss}
        className="focus-ring absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full text-navy-500 hover:bg-navy-100 dark:text-ice-300 dark:hover:bg-navy-700"
        aria-label="Dismiss install prompt"
      >
        <X className="h-4 w-4" aria-hidden />
      </button>
      <div className="flex items-start gap-3 pr-6">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600 dark:bg-navy-700 dark:text-seafoam-400">
          <Download className="h-5 w-5" aria-hidden />
        </span>
        <div className="flex-1">
          <p className="text-sm font-semibold text-navy-800 dark:text-ice-100">
            Install the United Enterprises app
          </p>
          {ios && !canPromptInstall ? (
            <p className="mt-1 text-xs leading-relaxed text-navy-500 dark:text-ice-300">
              Tap <Share className="inline h-3.5 w-3.5 -translate-y-0.5" aria-hidden /> Share, then{" "}
              <SquarePlus className="inline h-3.5 w-3.5 -translate-y-0.5" aria-hidden /> &ldquo;Add to Home
              Screen&rdquo;.
            </p>
          ) : (
            <p className="mt-1 text-xs leading-relaxed text-navy-500 dark:text-ice-300">
              Get quick access to our catalog and quote form, even offline.
            </p>
          )}
          {canPromptInstall && (
            <Button variant="primary" className="mt-3 !min-h-[36px] px-4 py-2 text-xs" onClick={() => promptInstall()}>
              Add to Home Screen
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

/** Inline card variant for the Contact page. */
export function InstallCard() {
  const { canPromptInstall, promptInstall, installed, ios } = useInstallPrompt();

  if (installed) {
    return (
      <div className="rounded-2xl border border-teal-200 bg-teal-50 p-6 dark:border-navy-700 dark:bg-navy-800">
        <p className="text-sm font-medium text-teal-800 dark:text-seafoam-400">
          You already have United Enterprises installed on this device. Thank you!
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-navy-100 bg-white p-6 dark:border-navy-700 dark:bg-navy-800">
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600 dark:bg-navy-700 dark:text-seafoam-400">
          <Download className="h-6 w-6" aria-hidden />
        </span>
        <div>
          <h3 className="font-display text-lg font-bold text-navy-800 dark:text-ice-100">
            Add United Enterprises to your Home Screen
          </h3>
          <p className="text-sm text-navy-500 dark:text-ice-300">
            Install our app for one-tap access to the catalog and RFQ form.
          </p>
        </div>
      </div>

      {canPromptInstall ? (
        <Button variant="primary" className="mt-4" onClick={() => promptInstall()}>
          <Download className="h-4 w-4" aria-hidden /> Install App
        </Button>
      ) : ios ? (
        <ol className="mt-4 space-y-2 text-sm text-navy-600 dark:text-ice-300">
          <li className="flex items-center gap-2">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-100 text-xs font-semibold dark:bg-navy-700">
              1
            </span>
            Tap the <Share className="h-4 w-4" aria-hidden /> Share icon in Safari&apos;s toolbar.
          </li>
          <li className="flex items-center gap-2">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-100 text-xs font-semibold dark:bg-navy-700">
              2
            </span>
            Scroll down and tap <SquarePlus className="h-4 w-4" aria-hidden /> &ldquo;Add to Home Screen&rdquo;.
          </li>
          <li className="flex items-center gap-2">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-100 text-xs font-semibold dark:bg-navy-700">
              3
            </span>
            Tap &ldquo;Add&rdquo; to confirm.
          </li>
        </ol>
      ) : (
        <p className="mt-4 text-sm text-navy-500 dark:text-ice-300">
          Open this site in Chrome or Edge on your phone or desktop to install it as an app.
        </p>
      )}
    </div>
  );
}
