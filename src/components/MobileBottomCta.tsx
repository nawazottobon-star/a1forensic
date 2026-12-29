"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function MobileBottomCta() {
  const pathname = usePathname();

  if (pathname === "/contact") {
    return null;
  }

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-surface/85 backdrop-blur-md border-t border-border px-4 py-2.5 pb-[max(10px,env(safe-area-inset-bottom))]">
      <Link
        href="/contact"
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-body-sm font-medium shadow-sm active:scale-[0.99] transition-transform duration-fast"
      >
        <span
          className="material-symbols-outlined text-title-lg"
          aria-hidden="true"
        >
          upload_file
        </span>
        <span>Submit a case</span>
      </Link>
    </div>
  );
}
