"use client";
import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/routing";
import { ChangeEvent, useTransition } from "react";

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const handleLocaleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = e.target.value;
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  };

  return (
    <div className="relative">
      <select 
        value={locale}
        disabled={isPending}
        onChange={handleLocaleChange}
        className="appearance-none bg-transparent border border-[var(--gold-500)] text-[var(--gold-500)] py-1.5 pl-3 pr-8 rounded-sm text-xs tracking-widest uppercase cursor-pointer outline-none hover:bg-[var(--gold-500)] hover:text-black transition-colors"
      >
        <option value="en" className="bg-black text-[var(--gold-500)]">EN</option>
        <option value="ru" className="bg-black text-[var(--gold-500)]">RU</option>
        <option value="uz" className="bg-black text-[var(--gold-500)]">UZ</option>
        <option value="tr" className="bg-black text-[var(--gold-500)]">TR</option>
        <option value="ar" className="bg-black text-[var(--gold-500)]">AR</option>
        <option value="fr" className="bg-black text-[var(--gold-500)]">FR</option>
        <option value="zh" className="bg-black text-[var(--gold-500)]">ZH</option>
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-[var(--gold-500)]">
        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
      </div>
    </div>
  );
}
