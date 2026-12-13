// src/app/escolas/page.tsx
//
// Página de campanha (destino dos anúncios pagos) — Plano de campanha PEIx
// dez/2026 a fev/2027. Uma única ação principal: o Diagnóstico de
// Conformidade, embutido na própria página. Cabeçalho mínimo, sem menu, para
// não dispersar quem chega pelo anúncio.
//
// Regras de mensagem (guia de reposicionamento): nenhum número de ganho de
// tempo, nenhuma menção a escolas clientes, nenhum recurso do roadmap.

import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, AlertTriangle, Compass, MessageCircle, Users, ShieldCheck } from "lucide-react";
import { Footer } from "@/components/site/Footer";
import { Logo } from "@/components/site/Logo";
import { DiagnosticoWizard } from "@/components/site/DiagnosticoWizard";
import { Card } from "@/components/ui/Card";
import { Eyebrow } from "@/components/ui/Eyebrow";

const TITULO = "O PEI de 2027 começa antes das aulas — PEIx";
const DESCRICAO =
  "Diagnóstico gratuito em 4 perguntas: veja o que já está a favor da sua escola e onde estão os riscos diante do Decreto nº 12.773/2025.";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRICAO,
  alternates: { canonical: "/escolas" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "PEIx",
    url: "/escolas",
    title: "O PEI de 2027 começa antes das aulas. Sua escola está pronta?",
    description: DESCRICAO,
    images: [{ url: "/og-peix.jpg", width: 1200, height: 630, alt: "PEIx — Gestão da Inclusão Pedagógica" }],
  },
};

const RESULTADO = [
  {
    icone: CheckCircle2,
    titulo: "O que já está a seu favor",
    texto: "As práticas da sua escola que já ajudam a comprovar o atendimento individualizado.",
  },
  {
    icone: AlertTriangle,
    titulo: "Onde estão os riscos",
    texto: "Os pontos que deixam a escola exposta diante do Decreto e da fiscalização.",
  },
  {
    icone: Compass,
    titulo: "Em que estágio vocês estão",
    texto: "Iniciante, em transição ou avançada — um ponto de partida para o planejamento de 2027.",
  },
];

const DIFERENCIAIS = [
  {
    icone: MessageCircle,
    titulo: "O aluno é ouvido",
    texto:
      "O PEIx pergunta ao próprio estudante como ele aprende, do que gosta e o que o ajuda, registra como essa escuta foi feita e usa as respostas nas sugestões de atividade.",
  },
  {
    icone: Users,
    titulo: "A equipe inteira no mesmo plano",
    texto:
      "Professora regente, AEE, acompanhante e família contribuem com o que cada um vê, o ano todo — não só na reunião anual.",
  },
  {
    icone: ShieldCheck,
    titulo: "Regras claras, IA opcional",
    texto:
      "O que precisa de atenção é definido por regras auditáveis. A IA nunca recebe o nome da criança, e a escola pode desligá-la.",
  },
];

const PERGUNTAS = [
  {
    p: "O diagnóstico tem custo ou compromisso?",
    r: "Não. É gratuito e o resultado aparece na hora. Se quiser, depois você agenda uma conversa de 30 minutos para ver o sistema funcionando.",
  },
  {
    p: "O que vocês fazem com o meu e-mail?",
    r: "Usamos para enviar o resultado e um material sobre o PEI, e para entrar em contato sobre o PEIx. Você pode pedir a exclusão a qualquer momento.",
  },
  {
    p: "Preciso informar dados de alunos?",
    r: "Não. As perguntas são sobre o processo da escola. Nenhum dado de aluno é pedido ou guardado neste site.",
  },
];

export default function EscolasPage() {
  return (
    <>
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl items-center px-6 py-4">
          <Link href="/" className="flex items-center gap-2 font-semibold text-white">
            <Logo className="h-8 w-8" />
            PEIx
          </Link>
        </div>
      </header>

      <main className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background: "radial-gradient(60% 40% at 50% 0%, rgba(99,102,241,0.22), transparent)",
          }}
        />

        {/* Abertura: a dor e a oferta, antes da dobra no celular */}
        <section className="mx-auto max-w-3xl px-6 pb-12 pt-10 text-center sm:pt-20">
          <Eyebrow>Para direção e coordenação pedagógica</Eyebrow>
          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl">
            O PEI de 2027 começa antes das aulas.{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Sua escola está pronta?
            </span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-300">
            O Decreto nº 12.773/2025 pede um plano individual para cada estudante público-alvo da
            educação especial, atualizado ao longo do ano. Responda 4 perguntas e veja na hora
            onde sua escola está.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3">
            <a
              href="#diagnostico"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-purple-950/40 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
            >
              Fazer o diagnóstico gratuito
              <ArrowRight size={18} aria-hidden />
            </a>
            <p className="text-sm text-slate-400">4 perguntas · resultado na hora · e-mail só no final</p>
          </div>
        </section>

        {/* O que o diagnóstico entrega */}
        <section aria-labelledby="resultado-titulo" className="mx-auto max-w-5xl px-6 pb-16">
          <h2 id="resultado-titulo" className="sr-only">
            O que o diagnóstico mostra
          </h2>
          <ul className="grid gap-4 sm:grid-cols-3">
            {RESULTADO.map(({ icone: Icone, titulo, texto }) => (
              <li key={titulo}>
                <Card className="h-full p-6">
                  <Icone className="mb-3 text-indigo-400" size={24} aria-hidden />
                  <h3 className="font-semibold text-white">{titulo}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{texto}</p>
                </Card>
              </li>
            ))}
          </ul>
        </section>

        {/* O diagnóstico, na própria página */}
        <section id="diagnostico" aria-labelledby="diagnostico-titulo" className="scroll-mt-6 px-6 pb-20">
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>Diagnóstico gratuito</Eyebrow>
            <h2 id="diagnostico-titulo" className="text-3xl font-bold text-white">
              Qual o nível de conformidade da sua escola?
            </h2>
          </div>
          <div className="mt-10">
            <DiagnosticoWizard />
          </div>
        </section>

        {/* Por que o PEIx — sem promessas de resultado */}
        <section aria-labelledby="peix-titulo" className="border-t border-white/10 px-6 py-20">
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto max-w-2xl text-center">
              <Eyebrow>O PEIx</Eyebrow>
              <h2 id="peix-titulo" className="text-3xl font-bold text-white">
                Um PEI feito com a equipe inteira. E com o aluno.
              </h2>
            </div>
            <ul className="mt-10 grid gap-4 sm:grid-cols-3">
              {DIFERENCIAIS.map(({ icone: Icone, titulo, texto }) => (
                <li key={titulo}>
                  <Card className="h-full p-6">
                    <Icone className="mb-3 text-purple-400" size={24} aria-hidden />
                    <h3 className="font-semibold text-white">{titulo}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{texto}</p>
                  </Card>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-center text-sm text-slate-400">
              Prefere ver o sistema funcionando?{" "}
              <Link href="/contato" className="text-indigo-400 underline hover:text-indigo-300">
                Agende uma conversa de 30 minutos
              </Link>
            </p>
          </div>
        </section>

        {/* Dúvidas que travam o clique */}
        <section aria-labelledby="duvidas-titulo" className="border-t border-white/10 px-6 py-20">
          <div className="mx-auto max-w-3xl">
            <h2 id="duvidas-titulo" className="text-center text-2xl font-bold text-white">
              Antes de começar
            </h2>
            <dl className="mt-8 space-y-6">
              {PERGUNTAS.map(({ p, r }) => (
                <div key={p}>
                  <dt className="font-semibold text-white">{p}</dt>
                  <dd className="mt-1 leading-relaxed text-slate-300">{r}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-12 text-center">
              <a
                href="#diagnostico"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-purple-950/40 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
              >
                Fazer o diagnóstico gratuito
                <ArrowRight size={18} aria-hidden />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
