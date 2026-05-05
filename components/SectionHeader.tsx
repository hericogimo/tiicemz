type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  light?: boolean;
};

export function SectionHeader({ eyebrow, title, description, light = false }: SectionHeaderProps) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      {eyebrow ? <p className="mb-3 text-sm font-black uppercase tracking-wide text-electric">{eyebrow}</p> : null}
      <h2 className={`text-3xl font-black leading-tight sm:text-4xl ${light ? "text-white" : "text-ink"}`}>{title}</h2>
      {description ? <p className={`mt-4 text-base leading-7 ${light ? "text-slate-200" : "text-slate-600"}`}>{description}</p> : null}
    </div>
  );
}
