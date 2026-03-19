"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

type Project = {
  id: string;
  title: string;
  slug: string;
  category: string;
  location: string;
  coverImage: string;
  type: string;
};

export function ProjectsFilter({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState("Todos");

  const categories = useMemo(() => {
    const unique = new Set(projects.map((item) => item.category));
    return ["Todos", ...Array.from(unique)];
  }, [projects]);

  const filtered = useMemo(
    () => (selected === "Todos" ? projects : projects.filter((item) => item.category === selected)),
    [projects, selected],
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              selected === category
                ? "border-neutral-900 bg-neutral-900 text-neutral-100"
                : "border-neutral-300 bg-neutral-100 text-neutral-700 hover:border-neutral-600"
            }`}
            onClick={() => setSelected(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08, duration: 0.4 }}
            className="overflow-hidden rounded-2xl border border-neutral-200 bg-white"
          >
            <Image
              src={project.coverImage}
              alt={project.title}
              width={800}
              height={560}
              className="h-56 w-full object-cover"
            />
            <div className="space-y-2 p-5">
              <p className="text-xs tracking-[0.2em] text-neutral-500">{project.type}</p>
              <h3 className="text-lg text-neutral-900">{project.title}</h3>
              <p className="text-sm text-neutral-600">{project.location}</p>
              <Link href={`/projetos/${project.slug}`} className="text-sm text-neutral-900 underline">
                Ver projeto
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
