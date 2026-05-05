import { values } from "@/lib/site-data";
import { SectionHeader } from "./SectionHeader";

export function MissionVisionValues() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader title="Missão, Visão e Valores" />
        <div className="grid gap-6 lg:grid-cols-3">
          {values.map(({ title, text, icon: Icon }) => (
            <article key={title} className="rounded-lg border border-slate-200 bg-slate-50 p-7">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-md bg-navy p-3 text-electric">
                <Icon aria-hidden size={28} />
              </div>
              <h3 className="text-2xl font-black text-ink">{title}</h3>
              <p className="mt-4 text-base leading-7 text-slate-700">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
