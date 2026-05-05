"use client";

import { FormEvent, useState } from "react";
import { Clock, Globe2, Mail, MapPin, Phone, Send } from "lucide-react";
import { company, services } from "@/lib/site-data";
import { SectionHeader } from "./SectionHeader";

const contactItems = [
  { label: "Telefone / WhatsApp", value: "856 131 320", icon: Phone },
  { label: "Email", value: "geral@tiicemz.com", icon: Mail },
  { label: "Website", value: "https://tiicemz.com", icon: Globe2 },
  { label: "Localização", value: "Maputo / Matola", icon: MapPin },
  { label: "Horário", value: "Segunda a Sábado", icon: Clock }
];

export function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: services[0].title,
    message: ""
  });

  function updateField(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = [
      "Olá, TIICE. Pretendo solicitar um orçamento.",
      `Nome: ${form.name}`,
      `Telefone: ${form.phone}`,
      `Serviço: ${form.service}`,
      `Mensagem: ${form.message}`
    ].join("\n");

    window.open(`${company.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contactos" className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader title="Contactos" description="Peça um orçamento ou fale directamente com a equipa técnica da TIICE." />
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-lg bg-ink p-6 text-white sm:p-8">
            <h3 className="text-2xl font-black">Informações</h3>
            <div className="mt-6 grid gap-4">
              {contactItems.map(({ label, value, icon: Icon }) => (
                <div key={label} className="flex gap-4 rounded-md border border-white/10 bg-white/10 p-4">
                  <div className="flex h-11 w-11 flex-none items-center justify-center rounded-md bg-electric text-ink">
                    <Icon aria-hidden size={21} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-300">{label}</p>
                    <p className="mt-1 font-black text-white">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="rounded-lg border border-slate-200 bg-slate-50 p-6 shadow-sm sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-bold text-ink">Nome</span>
                <input
                  required
                  value={form.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  className="mt-2 min-h-12 w-full rounded-md border border-slate-300 bg-white px-4 text-ink outline-none transition focus:border-electric focus:ring-4 focus:ring-electric/20"
                  placeholder="O seu nome"
                />
              </label>
              <label className="block">
                <span className="text-sm font-bold text-ink">Telefone</span>
                <input
                  required
                  value={form.phone}
                  onChange={(event) => updateField("phone", event.target.value)}
                  className="mt-2 min-h-12 w-full rounded-md border border-slate-300 bg-white px-4 text-ink outline-none transition focus:border-electric focus:ring-4 focus:ring-electric/20"
                  placeholder="856 131 320"
                />
              </label>
            </div>

            <label className="mt-5 block">
              <span className="text-sm font-bold text-ink">Serviço</span>
              <select
                value={form.service}
                onChange={(event) => updateField("service", event.target.value)}
                className="mt-2 min-h-12 w-full rounded-md border border-slate-300 bg-white px-4 text-ink outline-none transition focus:border-electric focus:ring-4 focus:ring-electric/20"
              >
                {services.map((service) => (
                  <option key={service.title} value={service.title}>
                    {service.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="mt-5 block">
              <span className="text-sm font-bold text-ink">Mensagem</span>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(event) => updateField("message", event.target.value)}
                className="mt-2 w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-ink outline-none transition focus:border-electric focus:ring-4 focus:ring-electric/20"
                placeholder="Descreva o serviço pretendido"
              />
            </label>

            <button
              type="submit"
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-electric px-5 py-3 text-sm font-black text-ink transition hover:bg-flame focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric sm:w-auto"
            >
              <Send className="mr-2" size={18} aria-hidden />
              Enviar pelo WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
