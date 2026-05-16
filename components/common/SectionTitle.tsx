type SectionTitleProps = {
  eyebrow: string;
  title: string;
  action?: React.ReactNode;
};

export function SectionTitle({ eyebrow, title, action }: SectionTitleProps) {
  return (
    <div className="mb-5 flex flex-col gap-3 border-b border-amber-900/35 pb-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-[10px] font-semibold uppercase text-amber-500">
          {eyebrow}
        </p>
        <h1 className="mt-1 text-2xl font-semibold uppercase text-stone-100 sm:text-3xl">
          {title}
        </h1>
      </div>
      {action}
    </div>
  );
}
