import { features } from "@/lib/site-data";
import { SectionHeader } from "./SectionHeader";

export function Features() {
  return (
    <section id="diferenciais" className="bg-ink px-4 py-20 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader title="Porquê escolher a TIICE?" light description="Trabalho técnico com responsabilidade, atenção ao cliente e rigor nas soluções entregues." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {features.map(({ title, icon: Icon }) => (
            <article key={title} className="rounded-lg border border-white/10 bg-white/10 p-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-md bg-electric text-ink">
                <Icon aria-hidden size={26} />
              </div>
              <h3 className="text-base font-black text-white">{title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
