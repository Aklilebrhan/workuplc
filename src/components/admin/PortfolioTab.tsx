import { useState } from 'react';
import { Briefcase, FileText, FolderKanban, PhoneCall } from 'lucide-react';
import { ContactsEditor } from './ContactsEditor';
import { PagesEditor } from './PagesEditor';
import { ProjectsEditor } from './ProjectsEditor';
import { ServicesEditor } from './ServicesEditor';

type PortfolioSection = 'projects' | 'services' | 'pages' | 'contacts';

const SUB_TABS: Array<{
  id: PortfolioSection;
  label: string;
  icon: typeof FolderKanban;
}> = [
  { id: 'projects', label: 'Projects & Photos', icon: FolderKanban },
  { id: 'services', label: 'Services & Service Pages', icon: Briefcase },
  { id: 'pages', label: 'Home, About & All Pages', icon: FileText },
  { id: 'contacts', label: 'Contacts & Brand', icon: PhoneCall },
];

export function PortfolioTab() {
  const [subTab, setSubTab] = useState<PortfolioSection>('projects');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-xs">
        {SUB_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                active
                  ? 'bg-[#193829] text-[#9DF01B] shadow-xs'
                  : 'text-[#5B6560] hover:bg-[#F4F6F5] hover:text-[#16201B]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {subTab === 'projects' && <ProjectsEditor />}
      {subTab === 'services' && <ServicesEditor />}
      {subTab === 'pages' && <PagesEditor />}
      {subTab === 'contacts' && <ContactsEditor />}
    </div>
  );
}
