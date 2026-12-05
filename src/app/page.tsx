'use client';

import { Navbar } from "@/components/Navbar";
import { ProjectCard } from "@/components/ProjectCard";
import {
  LuArrowUpRight,
  LuMail,
  LuShieldCheck,
  LuTerminal,
  LuCpu,
  LuDatabase,
  LuServer,
  LuGraduationCap,
  LuActivity,
} from "react-icons/lu";
import { motion } from "framer-motion";
import { DataProjects } from "@/data/projects";

const techStacks = [
  {
    category: "Frontend & Fullstack",
    icon: LuCpu,
    items: ["Next.js (App Router / SSR)", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS"],
  },
  {
    category: "Backend & Dados",
    icon: LuDatabase,
    items: ["Node.js", "Fastify", "Express.js", "Prisma ORM", "PostgreSQL", "MongoDB", "Redis", "Zod", "JWT"],
  },
  {
    category: "Arquitetura & Qualidade",
    icon: LuShieldCheck,
    items: ["Controller-Service", "Jest (Unit Tests)", "Mensageria Assíncrona", "Diagnóstico de Falhas", "Clean Code"],
  },
  {
    category: "Infra & DevOps",
    icon: LuServer,
    items: ["Docker", "Linux", "Oracle Cloud (VPS)", "Railway", "Git / GitHub"],
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 selection:bg-emerald-500/30 selection:text-emerald-400 font-sans relative overflow-x-hidden">
      {/* Glows de fundo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[320px] sm:w-150 h-75 bg-emerald-500/10 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-200 right-0 w-75 sm:w-125 h-125 bg-teal-500/5 blur-[140px] pointer-events-none rounded-full" />

      <Navbar />

      {/* HERO SECTION */}
      <section id="home" className="pt-28 sm:pt-36 pb-16 px-4 sm:px-6 max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Desenvolvedor Full Stack • TypeScript | Node.js | Next.js
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-black text-white tracking-tight leading-[1.12]">
              Arquitetura resiliente,{" "}
              <span className="bg-linear-to-r from-emerald-400 via-teal-300 to-emerald-500 bg-clip-text text-transparent">
                diagnóstico preciso e software pronto para produção.
              </span>
            </h1>

            <p className="text-sm sm:text-lg text-slate-400 leading-relaxed max-w-2xl">
              Graduando em Engenharia da Computação com atuação prática na resolução de gargalos de performance, modelagem relacional e não relacional, mensageria assíncrona e deploy com Docker em VPS Linux na Oracle Cloud e Railway.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a
                href="#projects"
                className="w-full sm:w-auto justify-center px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold rounded-2xl shadow-lg shadow-emerald-500/20 transition-all active:scale-95 flex items-center gap-2 text-sm"
              >
                Explorar Projetos <LuArrowUpRight size={18} />
              </a>
              <a
                href="mailto:jonatas.em25@gmail.com"
                className="w-full sm:w-auto justify-center px-6 py-3.5 bg-slate-900/90 hover:bg-slate-800 text-white font-bold rounded-2xl border border-slate-800 hover:border-slate-700 transition-all active:scale-95 flex items-center gap-2 text-sm"
              >
                <LuMail size={16} className="text-emerald-400" />
                Entrar em Contato
              </a>
            </div>

            {/* Pilares Técnicos */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-6 border-t border-slate-900 max-w-2xl">
              <div className="p-3.5 sm:p-0 rounded-2xl bg-slate-900/40 sm:bg-transparent border border-slate-800/60 sm:border-none">
                <span className="text-base sm:text-lg font-black text-white block">Controller-Service</span>
                <span className="text-[11px] text-slate-400 font-mono">Arquitetura & RBAC</span>
              </div>
              <div className="p-3.5 sm:p-0 rounded-2xl bg-slate-900/40 sm:bg-transparent border border-slate-800/60 sm:border-none">
                <span className="text-base sm:text-lg font-black text-emerald-400 block">Zod & Jest</span>
                <span className="text-[11px] text-slate-400 font-mono">Validação & Testes Unitários</span>
              </div>
              <div className="p-3.5 sm:p-0 rounded-2xl bg-slate-900/40 sm:bg-transparent border border-slate-800/60 sm:border-none">
                <span className="text-base sm:text-lg font-black text-white block">Docker & Linux</span>
                <span className="text-[11px] text-slate-400 font-mono">Deploy Oracle Cloud VPS</span>
              </div>
            </div>
          </motion.div>

          {/* TERMINAL / SPEC CARD */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 bg-linear-to-b from-slate-900/90 to-slate-950 border border-slate-800 p-5 sm:p-6 rounded-3xl space-y-4 shadow-2xl relative"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3.5">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                </div>
                <span className="text-[11px] font-mono text-slate-500 ml-2 flex items-center gap-1">
                  <LuTerminal size={12} /> jonatas.spec.ts
                </span>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                production: ready
              </span>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80 text-slate-300 space-y-2.5 leading-relaxed font-mono text-xs overflow-x-auto">
              <p>
                <span className="text-purple-400">const</span>{" "}
                <span className="text-blue-400">coreStack</span> = &#123;
              </p>
              <p className="pl-4">
                <span className="text-slate-400">backend:</span> [&quot;Node.js&quot;, &quot;Fastify&quot;, &quot;TypeScript&quot;, &quot;Prisma&quot;],
              </p>
              <p className="pl-4">
                <span className="text-slate-400">frontend:</span> [&quot;Next.js App Router&quot;, &quot;SSR&quot;, &quot;Tailwind&quot;],
              </p>
              <p className="pl-4">
                <span className="text-slate-400">data:</span> [&quot;PostgreSQL&quot;, &quot;MongoDB&quot;, &quot;Redis&quot;],
              </p>
              <p className="pl-4">
                <span className="text-slate-400">infra:</span> [&quot;Docker&quot;, &quot;Oracle Cloud VPS&quot;, &quot;Linux&quot;],
              </p>
              <p>&#125;;</p>
              <p className="pt-1">
                <span className="text-emerald-400">export default</span>{" "}
                <span className="text-amber-300">&quot;Foco em estabilidade, mensageria e baixo MTTR.&quot;</span>;
              </p>
            </div>

            <div className="p-3.5 bg-emerald-500/5 rounded-2xl border border-emerald-500/20 flex items-start gap-3">
              <LuShieldCheck className="text-emerald-400 shrink-0 mt-0.5" size={20} />
              <p className="text-xs text-slate-300 leading-relaxed">
                Abordagem orientada a diagnóstico: identificação de gargalos, validação defensiva em runtime e cobertura de testes automatizados.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROJETOS EM DESTAQUE */}
      <section id="projects" className="py-14 sm:py-20 px-4 sm:px-6 max-w-7xl mx-auto border-t border-slate-900/80">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <span className="text-[11px] sm:text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              Engenharia de Software
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white mt-3">
              Projetos em Produção
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md">
            Sistemas desenvolvidos de ponta a ponta para resolver gargalos operacionais reais com arquitetura modular e alta disponibilidade.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {DataProjects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </section>

      {/* STACK TÉCNICA & TRAJETÓRIA */}
      <section id="skills" className="py-14 sm:py-20 px-4 sm:px-6 max-w-7xl mx-auto border-t border-slate-900/80">
        <div className="mb-10 sm:mb-12">
          <span className="text-[11px] sm:text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            Arsenal Técnico & Base Analítica
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white mt-3">
            Especialidades & Formação
          </h2>
        </div>

        {/* Grid de Habilidades */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {techStacks.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.category}
                className="bg-slate-900/50 border border-slate-800/80 hover:border-emerald-500/30 transition-colors p-5 rounded-3xl space-y-4"
              >
                <div className="flex items-center gap-2.5 text-white font-bold text-sm">
                  <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <Icon size={18} />
                  </div>
                  {group.category}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-950 text-slate-300 border border-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Cards de Experiência Analítica & Formação */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-slate-900/40 border border-slate-800/80 p-6 rounded-3xl flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 font-bold">
                  <LuActivity size={14} /> Diagnóstico & Sistemas Críticos
                </span>
                <span className="text-xs font-mono text-slate-500">Set/2025 – Presente</span>
              </div>
              <h3 className="text-lg font-bold text-white">
                Zilor Energia e Alimentos
              </h3>
              <p className="text-xs font-mono text-slate-400">
                Auxiliar de Agricultura de Precisão & Automação
              </p>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Investigação e resolução de incidentes em sistemas críticos em operação, isolando falhas por análise lógica de sinais, telemetria, computadores de bordo (Solinftec) e sistemas de piloto automático (John Deere, Trimble, Topcon).
            </p>
          </div>

          <div className="bg-slate-900/40 border border-slate-800/80 p-6 rounded-3xl flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 font-bold">
                  <LuGraduationCap size={14} /> Formação Acadêmica
                </span>
                <span className="text-xs font-mono text-slate-500">Prev. Jul/2028</span>
              </div>
              <h3 className="text-lg font-bold text-white">
                Bacharelado em Engenharia da Computação
              </h3>
              <p className="text-xs font-mono text-slate-400">
                UNIVESP — Universidade Virtual do Estado de São Paulo
              </p>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Base sólida em algoritmos, estrutura de dados, arquitetura de computadores e engenharia de software, complementada por formação Técnica em Agropecuária (ETEC Herval Bellusci) e Inglês Técnico (A2).
            </p>
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contact" className="py-12 sm:py-20 px-4 sm:px-6 max-w-7xl mx-auto text-center">
        <div className="relative overflow-hidden bg-linear-to-b from-slate-900 via-slate-900 to-slate-950 border border-emerald-500/30 px-5 py-10 sm:p-16 rounded-3xl shadow-2xl space-y-6">
          <div className="absolute top-0 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-emerald-500/10 blur-3xl pointer-events-none rounded-full" />

          <span className="inline-block text-[11px] sm:text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            Contato
          </span>

          <h2 className="text-2xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Pronto para construir ou escalar o seu produto?
          </h2>

          <p className="text-slate-400 mx-auto text-sm sm:text-base leading-relaxed max-w-xl">
            Disponível para oportunidades Full Stack, arquitetura de APIs, resolução de gargalos e projetos sob demanda.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href="mailto:jonatas.em25@gmail.com"
              className="w-full sm:w-auto justify-center px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold rounded-2xl shadow-lg shadow-emerald-500/20 transition-all active:scale-95 flex items-center gap-2 text-sm"
            >
              <LuMail size={18} />
              jonatas.em25@gmail.com
            </a>
            <a
              href="https://wa.me/5518997215026"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto justify-center px-6 py-3.5 bg-slate-950 hover:bg-slate-800 text-white font-bold rounded-2xl border border-slate-800 hover:border-emerald-500/40 transition-all active:scale-95 flex items-center gap-2 text-sm"
            >
              WhatsApp <LuArrowUpRight size={18} className="text-emerald-400" />
            </a>
          </div>
        </div>
      </section>

      <footer className="py-8 px-4 text-center border-t border-slate-900 text-slate-500 text-xs font-mono">
        © 2026 Jonatas Elieser Moreira • Lucélia, SP
      </footer>
    </div>
  );
}