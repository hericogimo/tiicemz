import Image from "next/image";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { ButtonLink } from "./ButtonLink";
import { company, highlights } from "@/lib/site-data";

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-ink text-white">
      <div className="absolute inset-0">
        <Image src="/assets/hero.jpg" alt="Serviços elétricos profissionais da TIICE" fill className="object-cover opacity-30" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-navy/50" />
      </div>

      <div className="relative mx-auto grid min-h-[calc(100vh-76px)] max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div>
          <p className="mb-5 inline-flex rounded-md border border-electric/40 bg-electric/10 px-4 py-2 text-sm font-bold text-electric">
            {company.slogan}
          </p>
          <h1 className="max-w-4xl text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
            Soluções Elétricas Profissionais para Residências, Empresas e Indústrias
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200">
            A TIICE oferece serviços de instalações elétricas, comandos elétricos, manutenção, segurança electrónica e fornecimento de material elétrico com qualidade, segurança e responsabilidade.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#contactos">Pedir Orçamento</ButtonLink>
            <ButtonLink href={company.whatsapp} variant="outline">
              <MessageCircle className="mr-2" size={18} aria-hidden />
              Falar no WhatsApp
            </ButtonLink>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {highlights.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-md border border-white/10 bg-white/10 px-4 py-3 backdrop-blur">
                <CheckCircle2 className="h-5 w-5 flex-none text-electric" aria-hidden />
                <span className="text-sm font-semibold text-white">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-white/15 bg-white/10 p-4 shadow-soft backdrop-blur">
          <div className="relative aspect-[4/3] overflow-hidden rounded-md">
            <Image src="/assets/quadros.jpg" alt="Quadros e comandos elétricos profissionais" fill className="object-cover" />
          </div>
          <div className="grid grid-cols-3 gap-3 pt-4 text-center">
            <div className="rounded-md bg-white p-3 text-ink">
              <strong className="block text-xl">24h</strong>
              <span className="text-xs font-semibold text-steel">Resposta</span>
            </div>
            <div className="rounded-md bg-electric p-3 text-ink">
              <strong className="block text-xl">100%</strong>
              <span className="text-xs font-semibold">Foco técnico</span>
            </div>
            <div className="rounded-md bg-white p-3 text-ink">
              <strong className="block text-xl">Mz</strong>
              <span className="text-xs font-semibold text-steel">Moçambique</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
