'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { MapPin, Calendar, Maximize2, Check, ArrowRight, X } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { PROJECTS_DATA, ProjectItem } from '@/lib/data/initial-data';

export function ProjectsGallerySection() {
  const [activeCategory, setActiveCategory] = useState<string>('Todos');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categories = ['Todos', 'Residencial', 'Comercial', 'Rural', 'Terrazas y Muros'];

  const filteredProjects =
    activeCategory === 'Todos'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 bg-brand-cream/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge variant="gold" className="mb-3">
            Obras Realizadas & Casos de Estudio
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark tracking-tight font-display">
            Disfruta nuestros proyectos recientemente entregados
          </h2>
          <p className="mt-4 text-base text-gray-600 leading-relaxed">
            Cada espacio es una obra única diseñada en estrecha colaboración con clientes residenciales e institucionales.
          </p>

          {/* Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-brand-forest text-white shadow-md'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <Card
              key={project.id}
              className="group cursor-pointer border border-gray-200 hover:border-brand-emerald/50 bg-white"
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative h-72 w-full overflow-hidden">
                <Image
                  src={project.coverImage}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="bg-brand-forest/90 backdrop-blur-md text-white text-xs font-bold px-3.5 py-1 rounded-full shadow">
                    {project.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-brand-dark shadow-md">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center gap-2 text-xs text-brand-gold mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{project.location}</span>
                    <span>•</span>
                    <span>Área: {project.area}</span>
                  </div>
                  <h3 className="text-xl font-bold font-display leading-tight text-white group-hover:text-brand-gold transition-colors">
                    {project.title}
                  </h3>
                </div>
              </div>

              <div className="p-6">
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                  {project.summary}
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                  <span className="text-xs font-semibold text-brand-forest flex items-center gap-1 group-hover:underline">
                    Ver caso de estudio completo
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[11px] text-gray-400">Cliente: {project.client}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <Modal
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          title={selectedProject.title}
          description={`${selectedProject.location} • Cliente: ${selectedProject.client} • Área: ${selectedProject.area}`}
          maxWidth="2xl"
        >
          <div className="space-y-6">
            <div className="relative h-64 sm:h-80 w-full rounded-2xl overflow-hidden shadow-md">
              <Image
                src={selectedProject.coverImage}
                alt={selectedProject.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200">
                <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wider mb-2">
                  El Desafío Técnico
                </h4>
                <p className="text-xs text-amber-950 leading-relaxed">
                  {selectedProject.challenge}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200">
                <h4 className="text-xs font-bold text-emerald-900 uppercase tracking-wider mb-2">
                  La Solución de GARDON
                </h4>
                <p className="text-xs text-emerald-950 leading-relaxed">
                  {selectedProject.solution}
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider mb-2">
                Impacto & Métricas Alcanzadas:
              </h4>
              <ul className="space-y-1.5">
                {selectedProject.results.map((res, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-gray-700">
                    <Check className="w-4 h-4 text-brand-emerald shrink-0" />
                    <span>{res}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-100">
              <Button variant="outline" size="md" onClick={() => setSelectedProject(null)}>
                Volver a la Galería
              </Button>
              <a href="#contact" onClick={() => setSelectedProject(null)}>
                <Button variant="gold" size="md" className="gap-2 font-bold shadow-md">
                  <span>Solicitar una Propuesta para mi Espacio</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}
