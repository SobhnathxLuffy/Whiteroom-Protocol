"use client";

import { useState } from "react";
import { Panel } from "@/components/common/Panel";
import { Pill } from "@/components/common/Pill";
import { SectionTitle } from "@/components/common/SectionTitle";
import { AppShell } from "@/components/layout/AppShell";
import { usePrototypeState } from "@/components/state/PrototypeState";
import type { PillarName, ProtocolItem, ScheduleCalibration } from "@/lib/types";

const outcomes = [
  "Full Protocol",
  "Partial Protocol",
  "Minimum Protocol",
  "Recovery Protocol",
  "External Interruption",
  "Zero Day",
  "Strategic Reschedule",
];

const pillars: PillarName[] = [
  "Retention",
  "Pattern Recognition",
  "Focus Control",
  "Physical Conditioning",
  "Composure",
  "Strategic Thinking",
  "Self-Reliance",
];

export default function SchedulePage() {
  const { scheduleCalibration, generateProtocol, protocolItems, scheduleAction, priorityDebts } = usePrototypeState();
  const [calibration, setCalibration] = useState<ScheduleCalibration>(scheduleCalibration);
  const [customItems, setCustomItems] = useState<ProtocolItem[]>(protocolItems);

  const customMode = calibration.dayMode === "Custom Day";

  function updateCalibration<Key extends keyof ScheduleCalibration>(key: Key, value: ScheduleCalibration[Key]) {
    setCalibration((current) => ({ ...current, [key]: value }));
  }

  function updateCustom(index: number, patch: Partial<ProtocolItem>) {
    setCustomItems((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, ...patch } : item)));
  }

  return (
    <AppShell>
      <SectionTitle eyebrow="Schedule" title="Daily Calibration" />
      <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
        <Panel className="p-5">
          <p className="text-[10px] font-semibold uppercase text-amber-500">Morning Calibration</p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="text-[10px] font-semibold uppercase text-stone-500">Day Mode</span>
              <select value={calibration.dayMode} onChange={(event) => updateCalibration("dayMode", event.target.value)} className="mt-2 w-full border border-amber-900/45 bg-black p-3 text-stone-100 outline-none">
                {["Normal Day", "Low Energy Day", "Outside/Travel Day", "High Performance Day", "Custom Day"].map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="text-[10px] font-semibold uppercase text-stone-500">Usable Hours</span>
              <input type="number" value={calibration.usableHours} onChange={(event) => updateCalibration("usableHours", Number(event.target.value))} className="mt-2 w-full border border-amber-900/45 bg-black p-3 text-stone-100 outline-none" />
            </label>
            <label className="block">
              <span className="text-[10px] font-semibold uppercase text-stone-500">Energy Level</span>
              <select value={calibration.energyLevel} onChange={(event) => updateCalibration("energyLevel", event.target.value)} className="mt-2 w-full border border-amber-900/45 bg-black p-3 text-stone-100 outline-none">
                {["Low", "Medium", "High"].map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="text-[10px] font-semibold uppercase text-stone-500">Main Priority</span>
              <input value={calibration.mainPriority} onChange={(event) => updateCalibration("mainPriority", event.target.value)} className="mt-2 w-full border border-amber-900/45 bg-black p-3 text-stone-100 outline-none" />
            </label>
            <label className="block md:col-span-2">
              <span className="text-[10px] font-semibold uppercase text-stone-500">Fixed Event</span>
              <input value={calibration.fixedEvent} onChange={(event) => updateCalibration("fixedEvent", event.target.value)} className="mt-2 w-full border border-amber-900/45 bg-black p-3 text-stone-100 outline-none" />
            </label>
          </div>
          {customMode ? (
            <div className="mt-5 space-y-3 border-t border-stone-800 pt-4">
              {customItems.map((item, index) => (
                <div key={item.id} className="grid gap-2 border border-stone-800 bg-black/30 p-3 md:grid-cols-[1fr_180px_120px_auto]">
                  <input value={item.title} onChange={(event) => updateCustom(index, { title: event.target.value })} className="border border-amber-900/45 bg-black p-2 text-sm text-stone-100 outline-none" />
                  <select value={item.pillar} onChange={(event) => updateCustom(index, { pillar: event.target.value as PillarName })} className="border border-amber-900/45 bg-black p-2 text-sm text-stone-100 outline-none">
                    {pillars.map((pillar) => <option key={pillar}>{pillar}</option>)}
                  </select>
                  <select value={item.priority} onChange={(event) => updateCustom(index, { priority: event.target.value as ProtocolItem["priority"] })} className="border border-amber-900/45 bg-black p-2 text-sm text-stone-100 outline-none">
                    {["Easy", "Standard", "Critical", "Evaluation"].map((priority) => <option key={priority}>{priority}</option>)}
                  </select>
                  <button type="button" onClick={() => setCustomItems((current) => current.filter((_, itemIndex) => itemIndex !== index))} className="border border-red-500/35 px-3 py-2 text-[10px] font-semibold uppercase text-red-100">Remove</button>
                </div>
              ))}
              <button type="button" onClick={() => setCustomItems((current) => [...current, { id: `custom-${Date.now()}`, title: "Custom Protocol Item", pillar: "Focus Control", priority: "Standard", estimate: "030 min", status: "pending" }])} className="border border-amber-900/45 px-3 py-2 text-[10px] font-semibold uppercase text-stone-300">
                Add Custom Item
              </button>
            </div>
          ) : null}
          <button type="button" onClick={() => generateProtocol(calibration, customMode ? customItems : undefined)} className="mt-5 border border-amber-500/60 bg-amber-500/15 px-4 py-3 text-xs font-semibold uppercase text-amber-100">
            Generate Today&apos;s Protocol
          </button>
        </Panel>
        <Panel className="p-5">
          <p className="text-[10px] font-semibold uppercase text-amber-500">Priority Stack</p>
          <div className="mt-4 space-y-3">
            {["Board/JEE Study", "Physical Conditioning", "WHITEROOM Project", "Chess/Drawing/Coding side skills", "Entertainment"].map((item, index) => (
              <div key={item} className="border border-stone-800 bg-black/30 p-3 text-sm uppercase text-stone-300">Priority {index + 1}: {item}</div>
            ))}
          </div>
        </Panel>
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-2">
        <Panel className="p-5">
          <p className="text-[10px] font-semibold uppercase text-amber-500">Today&apos;s Timeline</p>
          <div className="mt-4 space-y-3">
            {protocolItems.map((item, index) => <div key={item.id} className="border border-stone-800 bg-black/30 p-3 text-sm uppercase text-stone-300">{String(index + 1).padStart(2, "0")} {item.title} / {item.estimate}</div>)}
          </div>
        </Panel>
        <Panel className="p-5">
          <p className="text-[10px] font-semibold uppercase text-amber-500">Today&apos;s Protocol Checklist</p>
          <div className="mt-4 space-y-3">
            {protocolItems.map((item) => (
              <div key={item.id} className="border border-stone-800 bg-black/30 p-3">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="font-semibold uppercase text-stone-100">{item.title}</p>
                    <p className="mt-1 text-xs uppercase text-stone-500">{item.status ?? "pending"} / {item.pillar}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {["Complete", "Fail", "Move Later", "Reduce", "Convert to Recovery"].map((action) => (
                      <button key={action} type="button" onClick={() => scheduleAction(item.id, action)} className="border border-amber-900/45 px-3 py-2 text-[10px] font-semibold uppercase text-stone-300">
                        {action}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1fr_360px]">
        <Panel className="p-5">
          <p className="text-[10px] font-semibold uppercase text-amber-500">Day Outcome Panel</p>
          <div className="mt-4 flex flex-wrap gap-2">{outcomes.map((item) => <Pill key={item} tone="muted">{item}</Pill>)}</div>
          <p className="mt-5 text-sm leading-7 text-stone-500">Protocol is generated from calibration and persists across pages. Schedule controls update the same protocol items used by Dashboard and Protocol.</p>
        </Panel>
        <Panel className="p-5">
          <Pill tone={priorityDebts.some((debt) => debt.status === "active") ? "danger" : "muted"}>Priority Debt</Pill>
          <p className="mt-3 text-lg font-semibold text-amber-100">{priorityDebts.find((debt) => debt.status === "active")?.title ?? "No unpaid priority debt"}</p>
          <p className="mt-2 text-sm text-stone-500">{priorityDebts.find((debt) => debt.status === "active")?.reason ?? "Priority sequence clear."}</p>
        </Panel>
      </div>
    </AppShell>
  );
}
