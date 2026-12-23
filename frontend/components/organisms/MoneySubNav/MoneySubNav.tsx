"use client";

import { usePathname } from "next/navigation";
import { Tabs } from "@/components/molecules/Tabs/Tabs";

const MONEY_TABS = [
  { href: "/money/monthly", label: "Monthly reports" },
  { href: "/money/budget", label: "Budget" },
  { href: "/money/accounts", label: "Accounts" },
  { href: "/money/mortgage", label: "Mortgage" },
];

export function MoneySubNav() {
  const pathname = usePathname();
  const active =
    MONEY_TABS.find(
      ({ href }) => pathname === href || pathname.startsWith(`${href}/`),
    )?.href ?? "";

  return <Tabs aria-label="Money sections" items={MONEY_TABS} activeHref={active} />;
}
