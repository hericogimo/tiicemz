import { aboutCards } from "@/lib/site-data";
import { SectionHeader } from "./SectionHeader";

export function About() {
  return (
    <section id="sobre" className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader title="Sobre a TIICE" eyebrow="Sobre Nós" />
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="rounded-lg bg-slate-50 p-6 shadow-soft sm:p-8">
            <img
              src="/assets/logo.png"
              alt="Sobre a TIICE"
              className="mb-6 w-96 h-full rounded-lg object-cover object-center"
            />

            <p className="text-lg leading-8 text-slate-700">
              A Técnica de Instalações Industriais e Comandos Elétricos E.I (TIICE) é uma empresa especializada em soluções elétricas para o sector residencial, comercial e industrial.
            </p>
            <p className="mt-5 text-lg leading-8 text-slate-700">
              Actuamos com foco na segurança, qualidade e inovação, oferecendo serviços completos desde o fornecimento de materiais até à instalação e manutenção.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-3 lg:grid-cols-1">
            {aboutCards.map(({ title, description, icon: Icon }) => (
              <article key={title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-electric/15 text-flame">
                  <Icon aria-hidden size={24} />
                </div>
                <h3 className="text-lg font-black text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
