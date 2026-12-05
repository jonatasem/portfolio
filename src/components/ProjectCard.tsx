'use client';

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LuExternalLink,
  LuGithub,
  LuFileText,
  LuX,
  LuLayers,
} from "react-icons/lu";
import Image from "next/image";
import { type DataProjectProps } from "@/data/projects";

interface ProjectCardProps {
  project: DataProjectProps;
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <motion.div
        onClick={() => setIsModalOpen(true)}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="w-[88%] sm:w-full mx-auto group relative bg-slate-900/50 border border-slate-800/80 hover:border-emerald-500/40 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-300 flex flex-col justify-between backdrop-blur-sm cursor-pointer active:scale-[0.99]"
      >
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl group-hover:bg-emerald-500/20 transition-all duration-500 pointer-events-none" />

        <div>
          <div className="w-full h-36 sm:h-44 overflow-hidden bg-slate-950 relative border-b border-slate-800/60">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 90vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover object-top group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/30 to-transparent" />

            <div className="absolute bottom-3 right-3 z-10 flex items-center gap-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  title="Ver Código no GitHub"
                  className="p-2 rounded-full bg-slate-950/85 backdrop-blur-md border border-slate-800 hover:border-emerald-500/50 text-slate-300 hover:text-white transition-colors"
                >
                  <LuGithub size={14} />
                </a>
              )}

              <a
                href={project.deployUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="px-3 py-1 rounded-full bg-emerald-500 text-slate-950 text-[11px] font-extrabold flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 hover:bg-emerald-400 transition-colors"
              >
                <LuExternalLink size={12} /> Ver ao vivo
              </a>
            </div>
          </div>

          <div className="p-4 sm:p-5 space-y-2">
            <h3 className="text-base sm:text-lg font-extrabold text-white group-hover:text-emerald-400 transition-colors leading-snug">
              {project.title}
            </h3>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed line-clamp-2">
              {project.description}
            </p>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-400 hover:text-emerald-300 pt-1 transition-colors"
            >
              <LuFileText size={13} /> Ler arquitetura & detalhes
            </button>
          </div>
        </div>

        <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0">
          <div className="flex items-center flex-wrap gap-1.5 pt-3 border-t border-slate-800/60">
            {project.techs.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="text-[10px] font-mono px-2 py-0.5 bg-slate-950/90 text-emerald-400/90 rounded-md border border-slate-800 font-semibold"
              >
                #{tech}
              </span>
            ))}
            {project.techs.length > 4 && (
              <span className="text-[10px] font-mono px-2 py-0.5 bg-slate-900 text-slate-400 rounded-md border border-slate-800 font-semibold">
                +{project.techs.length - 4}
              </span>
            )}
          </div>
        </div>
      </motion.div>

      {/* MODAL COM TEXTO COMPLETO E ARQUITETURA */}
      <AnimatePresence>
        {isModalOpen && (
          <div
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-5 sm:p-7 space-y-6"
            >
              {/* Header do Modal */}
              <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
                <div className="space-y-1">
                  <span className="text-[11px] font-mono font-bold text-emerald-400 uppercase tracking-wider bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                    {project.category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-white pt-1">
                    {project.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Fechar detalhes"
                  className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
                >
                  <LuX size={18} />
                </button>
              </div>

              {/* Visão Geral Completa */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                  Visão Geral
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {project.details.overview}
                </p>
              </div>

              {/* Decisões de Arquitetura */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                  <LuLayers size={14} /> Arquitetura & Decisões Técnicas
                </h4>
                <ul className="space-y-2.5">
                  {project.details.architecture.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed bg-slate-950/60 border border-slate-800/80 p-3 rounded-2xl"
                    >
                      <LuX
                        size={16}
                        className="text-emerald-400 shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Todas as Tecnologias */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                  Stack Utilizada
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.techs.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2.5 py-1 bg-slate-950 text-emerald-400 rounded-lg border border-slate-800 font-semibold"
                    >
                      #{tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Ações no Rodapé */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4 border-t border-slate-800">
                <a
                  href={project.deployUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 justify-center px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold rounded-2xl transition-all flex items-center gap-2 text-sm"
                >
                  <LuExternalLink size={16} /> Acessar Aplicação
                </a>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 justify-center px-5 py-3 bg-slate-950 hover:bg-slate-800 text-white font-bold rounded-2xl border border-slate-800 hover:border-slate-700 transition-all flex items-center gap-2 text-sm"
                  >
                    <LuGithub size={16} /> Repositório GitHub
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};