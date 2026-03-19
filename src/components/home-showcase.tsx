"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import type { Project, Testimonial } from "@/types";
import { siteConfig } from "@/lib/site";

export function HomeShowcase({
  projects,
  testimonials,
}: {
  projects: Project[];
  testimonials: Testimonial[];
}) {
  return (
    <div className="space-y-28">
      {/* ── Hero ── */}
      <section className="relative pt-8 pb-4 md:pt-14">
        <div className="mb-10 h-px w-14 bg-(--gold)" />
        <p className="text-[10px] uppercase tracking-[0.38em] text-neutral-400 mb-7">
          Arquitetura de alto padrao
        </p>
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-5xl leading-[1.08] text-neutral-900 md:text-7xl max-w-4xl"
        >
          Espacos que traduzem{" "}
          <em className="font-serif italic text-neutral-700">elegancia</em>
          {", "}identidade e permanencia.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="mt-8 max-w-xl text-neutral-600 text-base md:text-lg leading-relaxed"
        >
          Projetamos ambientes com linguagem autoral, funcionalidade precisa e experiencia sensorial sofisticada.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-10 flex flex-wrap items-center gap-6"
        >
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center rounded-full bg-neutral-900 px-8 text-sm tracking-wide text-neutral-50 transition-colors duration-200 hover:bg-neutral-700"
          >
            Falar no WhatsApp
          </a>
          <Link
            href="/projetos"
            className="text-sm tracking-wide text-neutral-700 border-b border-neutral-400 pb-px transition-colors duration-200 hover:text-neutral-900 hover:border-neutral-900"
          >
            Ver portfolio &rarr;
          </Link>
        </motion.div>

        <div className="mt-16 grid grid-cols-3 gap-8 border-t border-neutral-200 pt-10 max-w-lg">
          {[
            { value: "15+", label: "Projetos entregues" },
            { value: "8", label: "Anos de experiencia" },
            { value: "100%", label: "Satisfacao" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-3xl text-neutral-900">{stat.value}</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-neutral-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Projetos em destaque ── */}
      <section className="space-y-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-(--gold) mb-2">Portfolio</p>
            <h2 className="font-serif text-3xl text-neutral-900 md:text-4xl">Projetos em destaque</h2>
          </div>
          <Link
            href="/projetos"
            className="text-sm tracking-wide text-neutral-600 border-b border-neutral-400 pb-px transition-colors duration-200 hover:text-neutral-900 hover:border-neutral-900 shrink-0"
          >
            Ver todos &rarr;
          </Link>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="group"
            >
              <div className="overflow-hidden rounded-xl">
                <Image
                  src={project.coverImage}
                  alt={project.title}
                  width={800}
                  height={560}
                  className="h-60 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-4 space-y-1">
                <p className="text-[10px] uppercase tracking-[0.3em] text-(--gold)">
                  {project.category}
                </p>
                <h3 className="text-lg text-neutral-900">{project.title}</h3>
                <div className="flex items-center justify-between pt-1">
                  <p className="text-sm text-neutral-500">{project.location}</p>
                  <Link
                    href={`/projetos/${project.slug}`}
                    className="text-xs tracking-wide text-neutral-600 border-b border-neutral-300 pb-px transition-colors duration-200 hover:text-neutral-900 hover:border-neutral-900"
                  >
                    Explorar &rarr;
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* ── Depoimentos ── */}
      <section className="space-y-8">
        <div>
          <p className="text-[10px] uppercase tracking-[0.35em] text-(--gold) mb-2">Clientes</p>
          <h2 className="font-serif text-3xl text-neutral-900 md:text-4xl">Depoimentos</h2>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {testimonials.map((item, index) => (
            <motion.blockquote
              key={item.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -18 : 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="border-l-[1.5px] border-(--gold) pl-7 py-1"
            >
              <p className="font-serif text-xl italic leading-relaxed text-neutral-800">
                &ldquo;{item.content}&rdquo;
              </p>
              <footer className="mt-5 flex items-center gap-3">
                <span className="h-px w-8 bg-neutral-300 shrink-0" />
                <span className="text-xs tracking-wide text-neutral-500">
                  {item.name} &middot; {item.role}
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative overflow-hidden rounded-3xl bg-neutral-950 px-8 py-16 md:px-16 md:py-20">
        <div className="absolute top-0 left-0 h-px w-full bg-[linear-gradient(90deg,transparent,var(--gold),transparent)] opacity-40" />
        <p className="text-[10px] uppercase tracking-[0.35em] text-neutral-500 mb-5">Proximo passo</p>
        <h2 className="font-serif text-3xl text-neutral-50 md:text-5xl">
          Pronto para iniciar{" "}
          <em className="italic text-neutral-300">seu projeto?</em>
        </h2>
        <p className="mt-5 max-w-lg text-sm leading-relaxed text-neutral-400">
          Transforme seu espaco com planejamento tecnico, curadoria estetica e acompanhamento dedicado do inicio ao fim.
        </p>
        <a
          href={siteConfig.whatsapp}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex h-11 items-center rounded-full bg-(--gold) px-8 text-sm tracking-wide text-neutral-950 transition-colors duration-200 hover:bg-(--gold-light)"
        >
          Solicitar atendimento
        </a>
        <div className="absolute bottom-0 right-0 h-px w-full bg-[linear-gradient(90deg,transparent,var(--gold),transparent)] opacity-40" />
      </section>
    </div>
  );
}

