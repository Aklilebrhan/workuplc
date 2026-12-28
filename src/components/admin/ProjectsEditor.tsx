import { useState } from 'react';
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import { useSiteData } from '../../context/siteDataContextDef';
import type { ProjectCategory, ProjectItem } from '../../types/siteData';
import { ImageField } from './ImageField';

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Solar Pumping',
  'Deep Wells',
  'Electromechanical',
  'Solar Systems',
];

export function ProjectsEditor() {
  const { content, updateContent } = useSiteData();
  const { projects, projectsPage } = content;
  const [selectedId, setSelectedId] = useState<string | null>(() => projects[0]?.id ?? null);

  const selectedIndex = projects.findIndex((p) => p.id === selectedId);
  const currentProject: ProjectItem | undefined =
    selectedIndex >= 0 ? projects[selectedIndex] : projects[0];

  const handleAddProject = () => {
    const newProj: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: 'New Engineering Project',
      category: 'Solar Pumping',
      location: 'Amhara Region',
      wellDepth: 'Project Scale / Scope',
      capacity: 'System Capacity',
      client: 'Client Name',
      year: String(new Date().getFullYear()),
      image: '/images/projects/wonberia-water-supply.jpg',
      summary: 'Brief summary of engineering scope, installation, and commissioning.',
    };
    updateContent((prev) => ({
      ...prev,
      projects: [newProj, ...prev.projects],
    }));
    setSelectedId(newProj.id);
  };

  const updateProject = (id: string, patch: Partial<ProjectItem>) => {
    updateContent((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  };

  const moveProject = (idx: number, direction: -1 | 1) => {
    const target = idx + direction;
    if (target < 0 || target >= projects.length) return;
    updateContent((prev) => {
      const next = [...prev.projects];
      const [item] = next.splice(idx, 1);
      next.splice(target, 0, item);
      return { ...prev, projects: next };
    });
  };

  const deleteProject = (id: string) => {
    updateContent((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
    if (selectedId === id) {
      setSelectedId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Projects Page Header Settings */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <h3 className="font-heading text-sm font-bold text-[#16201B]">
          Projects Page Header &amp; CTA
        </h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <input
            type="text"
            value={projectsPage.eyebrow}
            onChange={(e) =>
              updateContent((prev) => ({
                ...prev,
                projectsPage: { ...prev.projectsPage, eyebrow: e.target.value },
              }))
            }
            placeholder="Eyebrow"
            className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
          />
          <input
            type="text"
            value={projectsPage.title}
            onChange={(e) =>
              updateContent((prev) => ({
                ...prev,
                projectsPage: { ...prev.projectsPage, title: e.target.value },
              }))
            }
            placeholder="Page Title"
            className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs font-semibold focus:border-[#193829] focus:bg-white focus:outline-none"
          />
          <input
            type="text"
            value={projectsPage.subtitle}
            onChange={(e) =>
              updateContent((prev) => ({
                ...prev,
                projectsPage: { ...prev.projectsPage, subtitle: e.target.value },
              }))
            }
            placeholder="Page Subtitle"
            className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs sm:col-span-2 focus:border-[#193829] focus:bg-white focus:outline-none"
          />
          <input
            type="text"
            value={projectsPage.ctaTitle}
            onChange={(e) =>
              updateContent((prev) => ({
                ...prev,
                projectsPage: { ...prev.projectsPage, ctaTitle: e.target.value },
              }))
            }
            placeholder="Bottom CTA Title"
            className="rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs sm:col-span-2 focus:border-[#193829] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Projects Master-Detail Editor */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Project List */}
        <div className="space-y-3 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-sm font-bold text-[#16201B]">
              Projects ({projects.length})
            </h3>
            <button
              type="button"
              onClick={handleAddProject}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#193829] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#214634]"
            >
              <Plus className="h-3.5 w-3.5 text-[#9DF01B]" />
              Add Project
            </button>
          </div>

          <div className="space-y-2.5">
            {projects.map((proj, idx) => {
              const active = currentProject?.id === proj.id;
              return (
                <div
                  key={proj.id}
                  onClick={() => setSelectedId(proj.id)}
                  className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-3 transition-all ${
                    active
                      ? 'border-[#193829] bg-white shadow-md ring-1 ring-[#193829]'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="h-14 w-16 shrink-0 overflow-hidden rounded-xl bg-[#101524]">
                    {proj.image && (
                      <img
                        src={proj.image}
                        alt={proj.title}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-bold text-[#16201B]">
                      {proj.title}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#5B6560]">
                      {proj.category} · {proj.year}
                    </div>
                  </div>
                  <div
                    className="flex flex-col gap-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveProject(idx, -1)}
                      className="rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-[#16201B] disabled:opacity-30"
                      title="Move up"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === projects.length - 1}
                      onClick={() => moveProject(idx, 1)}
                      className="rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-[#16201B] disabled:opacity-30"
                      title="Move down"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Project Editor */}
        <div className="lg:col-span-7">
          {currentProject ? (
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h3 className="font-heading text-base font-bold text-[#16201B]">
                  Edit Project
                </h3>
                <button
                  type="button"
                  onClick={() => deleteProject(currentProject.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>

              <ImageField
                label="Project Photo"
                value={currentProject.image}
                onChange={(src) => updateProject(currentProject.id, { image: src })}
                hint="Displayed on project cards"
              />

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-[#16201B]">
                    Project Title
                  </label>
                  <input
                    type="text"
                    value={currentProject.title}
                    onChange={(e) =>
                      updateProject(currentProject.id, { title: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs font-semibold focus:border-[#193829] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#16201B]">
                    Category
                  </label>
                  <select
                    value={currentProject.category}
                    onChange={(e) =>
                      updateProject(currentProject.id, {
                        category: e.target.value as ProjectCategory,
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
                  >
                    {PROJECT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#16201B]">
                    Year / Status
                  </label>
                  <input
                    type="text"
                    value={currentProject.year}
                    onChange={(e) =>
                      updateProject(currentProject.id, { year: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#16201B]">
                    Location
                  </label>
                  <input
                    type="text"
                    value={currentProject.location}
                    onChange={(e) =>
                      updateProject(currentProject.id, { location: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#16201B]">
                    Client / Reference
                  </label>
                  <input
                    type="text"
                    value={currentProject.client}
                    onChange={(e) =>
                      updateProject(currentProject.id, { client: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#16201B]">
                    Scale / Scope (Well Depth)
                  </label>
                  <input
                    type="text"
                    value={currentProject.wellDepth}
                    onChange={(e) =>
                      updateProject(currentProject.id, { wellDepth: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#16201B]">
                    Capacity / Engineering Scope
                  </label>
                  <input
                    type="text"
                    value={currentProject.capacity}
                    onChange={(e) =>
                      updateProject(currentProject.id, { capacity: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-[#16201B]">
                    Summary
                  </label>
                  <textarea
                    rows={3}
                    value={currentProject.summary}
                    onChange={(e) =>
                      updateProject(currentProject.id, { summary: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-[#F4F6F5] px-3 py-2 text-xs focus:border-[#193829] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-[#5B6560]">
              Add or select a project to edit.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
