import Image from "next/image";
import Link from "next/link";
import { company, navItems } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="bg-ink px-4 py-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.3fr_0.7fr_0.7fr]">
        <div>
          <div className="relative h-14 w-36 overflow-hidden rounded bg-white p-2">
            <Image src="/assets/logo.png" alt="Logotipo da TIICE" fill className="object-contain" />
          </div>
          <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300">{company.name} presta serviços elétricos profissionais para residências, empresas e indústrias em Moçambique.</p>
        </div>
        <div>
          <h3 className="font-black text-white">Navegação</h3>
          <div className="mt-4 grid gap-2">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-slate-300 hover:text-electric">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-black text-white">Contactos</h3>
          <div className="mt-4 grid gap-2 text-sm text-slate-300">
            <span>{company.phone}</span>
            <span>{company.email}</span>
            <span>{company.domain}</span>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 pt-6 text-sm text-slate-400">
        © {new Date().getFullYear()} TIICE. Todos os direitos reservados.
      </div>
    </footer>
  );
}
