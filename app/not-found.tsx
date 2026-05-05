import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-ink px-4 text-white">
      <div className="max-w-xl text-center">
        <p className="text-sm font-black uppercase tracking-wide text-electric">Página não encontrada</p>
        <h1 className="mt-4 text-4xl font-black">Não encontrámos esta página.</h1>
        <p className="mt-4 text-slate-300">Volte ao início para continuar a navegar pelos serviços da TIICE.</p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-md bg-electric px-5 py-3 text-sm font-black text-ink transition hover:bg-flame"
        >
          Voltar ao início
        </Link>
      </div>
    </main>
  );
}
