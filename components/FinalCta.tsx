import { MessageCircle } from "lucide-react";
import { company } from "@/lib/site-data";
import { ButtonLink } from "./ButtonLink";

export function FinalCta() {
  return (
    <section className="bg-navy px-4 py-16 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
        <div>
          <p className="text-sm font-black uppercase tracking-wide text-electric">Pronto para avançar?</p>
          <h2 className="mt-3 text-3xl font-black sm:text-4xl">{company.slogan}</h2>
        </div>
        <ButtonLink href={company.whatsapp} variant="secondary" className="w-full sm:w-auto">
          <MessageCircle className="mr-2" size={18} aria-hidden />
          Falar no WhatsApp
        </ButtonLink>
      </div>
    </section>
  );
}
