"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { company, navItems } from "@/lib/site-data";
import { ButtonLink } from "./ButtonLink";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/95 shadow-lg shadow-ink/10 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8" aria-label="Navegação principal">
        <Link href="#inicio" className="flex items-center gap-3" aria-label="TIICE - Início">
          <span className="relative h-12 w-32 overflow-hidden rounded bg-white p-1">
            <Image src="/assets/logo.png" alt="Logotipo da TIICE" fill className="object-contain" priority />
          </span>
          <span className="hidden max-w-52 text-sm font-bold leading-tight text-white lg:block">{company.name}</span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-semibold text-white/80 transition hover:text-electric">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <ButtonLink href="#contactos" className="min-h-10 px-4 py-2">
            Pedir Orçamento
          </ButtonLink>
          <ButtonLink href={company.whatsapp} variant="outline" className="min-h-10 px-4 py-2">
            WhatsApp
          </ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 text-white lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          {open ? <X aria-hidden size={22} /> : <Menu aria-hidden size={22} />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-white/10 bg-ink px-4 py-4 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-3 text-sm font-semibold text-white/85 hover:bg-white/10 hover:text-electric"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="grid gap-3 pt-3 sm:grid-cols-2">
              <ButtonLink href="#contactos">Pedir Orçamento</ButtonLink>
              <ButtonLink href={company.whatsapp} variant="outline">Falar no WhatsApp</ButtonLink>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
