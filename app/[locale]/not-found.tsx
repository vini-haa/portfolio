import { Link } from "@/i18n/routing";

export default function NotFound() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-md mx-auto text-center border-2 border-border py-14 px-8">
        <div className="text-[11px] uppercase tracking-[2px] text-accent font-bold mb-4">
          ⚠ Edição Especial
        </div>
        <h2 className="font-display text-3xl font-bold mb-3 leading-tight">
          A página que você procura não foi encontrada.
        </h2>
        <p className="text-sm text-text-secondary leading-relaxed mb-6">
          Nossos repórteres estão investigando o caso.
          <br />
          Enquanto isso, que tal voltar à página inicial?
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-2.5 bg-text-primary text-white text-[13px] font-semibold rounded hover:opacity-80 transition-all"
        >
          Voltar à página inicial
        </Link>
      </div>
    </section>
  );
}
