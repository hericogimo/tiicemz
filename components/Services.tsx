import Image from "next/image";
import { services, company } from "@/lib/site-data";
import { SectionHeader } from "./SectionHeader";

export function Services() {
  return (
    <section id="servicos" className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader title="Nossos Serviços" description="Soluções técnicas completas para instalações elétricas, manutenção, comandos, segurança e fornecimento de material." />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map(({ title, description, image, icon: Icon }) => (
            <article key={title} className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
              <div className="relative aspect-[16/10]">
                <Image src={image} alt={title} fill className="object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-md bg-ink text-electric shadow-lg">
                  <Icon aria-hidden size={24} />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-black text-ink">{title}</h3>
                <p className="mt-3 min-h-16 text-sm leading-6 text-slate-600">{description}</p>
                <a
                  href={`${company.whatsapp}?text=${encodeURIComponent(`Olá, pretendo solicitar orçamento para: ${title}.`)}`}
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-md bg-navy px-4 py-2 text-sm font-bold text-white transition hover:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric"
                >
                  Solicitar orçamento
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
