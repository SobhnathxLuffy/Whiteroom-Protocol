"use client";

import {
  BarChart3,
  BookOpenCheck,
  CalendarDays,
  ClipboardList,
  FileQuestion,
  FileText,
  Gauge,
  GitCompare,
  LockKeyhole,
  NotebookPen,
  Radar,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { usePrototypeState } from "@/components/state/PrototypeState";

const navItems = [
  { href: "/dashboard", label: "Command", icon: Gauge },
  { href: "/subjects", label: "Subjects", icon: BookOpenCheck },
  { href: "/protocol", label: "Protocol", icon: ClipboardList },
  { href: "/schedule", label: "Schedule", icon: CalendarDays },
  { href: "/activity-log", label: "Activity Log", icon: NotebookPen },
  { href: "/pillars", label: "Pillars", icon: Radar },
  { href: "/unit", label: "Unit", icon: GitCompare },
  { href: "/variables", label: "Variables", icon: BarChart3 },
  { href: "/class-vault", label: "Vault", icon: LockKeyhole },
  { href: "/report", label: "Report", icon: FileText },
  { href: "/faq", label: "FAQ", icon: FileQuestion },
];

export function Sidebar() {
  const pathname = usePathname();
  const { demoMode, setDemoMode, unitName } = usePrototypeState();

  return (
    <aside className="border-b border-amber-900/40 bg-black/40 lg:min-h-screen lg:w-72 lg:border-b-0 lg:border-r">
      <div className="p-5 lg:sticky lg:top-0">
        <Link href="/dashboard" className="block border border-amber-800/45 p-4">
          <p className="text-[10px] font-semibold uppercase text-amber-500">
            Classified
          </p>
          <p className="mt-2 text-xl font-semibold uppercase text-stone-100">
            WHITEROOM
          </p>
          <p className="mt-1 text-xs uppercase text-stone-500">
            {unitName ?? "Unevaluated Subject"}
          </p>
        </Link>

        <nav className="mt-5 grid grid-cols-2 gap-2 lg:grid-cols-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex h-11 items-center gap-3 border px-3 text-xs font-semibold uppercase transition ${
                  active
                    ? "border-amber-500/60 bg-amber-500/12 text-amber-100 shadow-[0_0_18px_rgba(245,158,11,0.10)]"
                    : "border-stone-800 bg-stone-950/30 text-stone-500 hover:border-amber-900/70 hover:text-stone-200"
                }`}
              >
                <Icon size={16} aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-5 border border-stone-800 bg-stone-950/30 p-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold uppercase text-stone-500">
                Demo Mode
              </p>
              <p className="mt-1 text-xs uppercase text-amber-200">
                {demoMode ? "On" : "Off"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDemoMode(!demoMode)}
              className={`h-8 w-14 border p-1 ${
                demoMode
                  ? "border-amber-400 bg-amber-500/20"
                  : "border-stone-700 bg-black"
              }`}
              aria-pressed={demoMode}
            >
              <span
                className={`block h-full w-5 bg-amber-300 transition ${
                  demoMode ? "translate-x-6" : "translate-x-0 bg-stone-600"
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
