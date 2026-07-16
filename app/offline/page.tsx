import type { Metadata } from "next";
import Image from "next/image";
import { WifiOff } from "lucide-react";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "You're offline",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <div className="container-page flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <div className="relative mb-6 h-16 w-16">
        <Image src="/images/brand/logomark-header.png" alt="" fill quality={82} className="object-contain opacity-60" />
      </div>
      <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-navy-50 text-navy-500 dark:bg-navy-800 dark:text-ice-300">
        <WifiOff className="h-7 w-7" aria-hidden />
      </span>
      <h1 className="font-display text-3xl font-bold text-navy-800 dark:text-ice-100">
        You&apos;re currently offline
      </h1>
      <p className="mt-3 max-w-md text-navy-500 dark:text-ice-300">
        It looks like there&apos;s no internet connection. Pages you&apos;ve already visited may still be
        available - reconnect to browse the full catalog and submit a quote request.
      </p>
      <Button href="/" className="mt-8">
        Try Again
      </Button>
    </div>
  );
}
