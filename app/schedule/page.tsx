"use client";

import { useState } from "react";
import { Panel } from "@/components/common/Panel";
import { Pill } from "@/components/common/Pill";
import { SectionTitle } from "@/components/common/SectionTitle";
import { AppShell } from "@/components/layout/AppShell";

const timeline = [
  "06:15 Focused Study Block",
  "08:00 Break",
  "10:30 Chemistry/Study Block",
  "12:00 Revision",
  "22:30 Night Evaluation",
];

const outcomes = [
  "Full Protocol",
  "Partial Protocol",
  "Minimum Protocol",
  "Recovery Protocol",
  "External Interruption",
  "Zero Day",
  "Strategic Reschedule",
];

export default function SchedulePage() {
  const [generated, setGenerated] = useState(false);
  const [items, setItems] = useState([
    ["Focused Study Block", "Open"],
    ["Physical Conditioning", "Open"],
    ["Revision Minimum", "Open"],
    ["Night Evaluation", "Open"],
  ]);

  function updateItem(index: number, status: string) {
    setItems((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index ? [item[0], status] : item,
      ),
    );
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
              <select className="mt-2 w-full border border-amber-900/45 bg-black p-3 text-stone-100 outline-none">
                {["Normal Day", "School/Coaching Day", "Outside/Travel Day", "Low Energy Day", "Recovery Day", "High Performance Day", "Custom Day"].map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="text-[10px] font-semibold uppercase text-stone-500">Usable Hours</span>
              <input defaultValue="6.5" className="mt-2 w-full border border-amber-900/45 bg-black p-3 text-stone-100 outline-none" />
            </label>
            <label className="block">
              <span className="text-[10px] font-semibold uppercase text-stone-500">Energy Level</span>
              <select className="mt-2 w-full border border-amber-900/45 bg-black p-3 text-stone-100 outline-none">
                {["Low", "Medium", "High"].map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="text-[10px] font-semibold uppercase text-stone-500">Main Priority</span>
              <input defaultValue="Physics Revision" className="mt-2 w-full border border-amber-900/45 bg-black p-3 text-stone-100 outline-none" />
            </label>
            <label className="block md:col-span-2">
              <span className="text-[10px] font-semibold uppercase text-stone-500">Fixed Event</span>
              <input defaultValue="Coaching commute" className="mt-2 w-full border border-amber-900/45 bg-black p-3 text-stone-100 outline-none" />
            </label>
          </div>
          <button type="button" onClick={() => setGenerated(true)} className="mt-5 border border-amber-500/60 bg-amber-500/15 px-4 py-3 text-xs font-semibold uppercase text-amber-100">
            Generate Today&apos;s Protocol
          </button>
        </Panel>
        <Panel className="p-5">
          <p className="text-[10px] font-semibold uppercase text-amber-500">Priority Stack</p>
          <div className="mt-4 space-y-3">
            {["Board/JEE Study", "Physical Conditioning", "WHITEROOM Project", "Chess/Drawing/Coding side skills", "Entertainment"].map((item, index) => (
              <div key={item} className="border border-stone-800 bg-black/30 p-3 text-sm uppercase text-stone-300">
                Priority {index + 1}: {item}
              </div>
            ))}
          </div>
        </Panel>
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-2">
        <Panel className="p-5">
          <p className="text-[10px] font-semibold uppercase text-amber-500">Today&apos;s Timeline</p>
          <div className="mt-4 space-y-3">
            {timeline.map((item) => (
              <div key={item} className="border border-stone-800 bg-black/30 p-3 text-sm uppercase text-stone-300">{item}</div>
            ))}
          </div>
        </Panel>
        <Panel className="p-5">
          <p className="text-[10px] font-semibold uppercase text-amber-500">Today&apos;s Protocol Checklist</p>
          <div className="mt-4 space-y-3">
            {items.map(([item, status], index) => (
              <div key={item} className="border border-stone-800 bg-black/30 p-3">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="font-semibold uppercase text-stone-100">{item}</p>
                    <p className="mt-1 text-xs uppercase text-stone-500">{generated ? status : "Pending generation"}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {["Complete", "Fail", "Move Later", "Reduce", "Convert to Recovery"].map((action) => (
                      <button key={action} type="button" onClick={() => updateItem(index, action)} className="border border-amber-900/45 px-3 py-2 text-[10px] font-semibold uppercase text-stone-300">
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
          <div className="mt-4 flex flex-wrap gap-2">
            {outcomes.map((item) => <Pill key={item} tone="muted">{item}</Pill>)}
          </div>
          <p className="mt-5 text-sm leading-7 text-stone-500">
            The schedule is flexible. Protocol matters more than exact time. A task can be reduced instead of failed. Outside or travel days use minimum protocol. Moving a task repeatedly creates Priority Debt. Side skills are allowed after priority work.
          </p>
        </Panel>
        <Panel className="p-5">
          <Pill tone="danger">Priority Debt</Pill>
          <p className="mt-3 text-lg font-semibold text-amber-100">Physics Revision - 45 min unpaid</p>
          <p className="mt-2 text-sm text-stone-500">Reason: moved twice / replaced by chess</p>
        </Panel>
      </div>
    </AppShell>
  );
}
