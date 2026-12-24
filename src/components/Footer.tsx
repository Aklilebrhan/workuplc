import { Link } from 'react-router-dom';
import { useSiteData } from '../context/siteDataContextDef';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const { content } = useSiteData();
  const COMPANY_INFO = content.companyInfo;

  return (
    <footer className="bg-[#193829] text-white">
      <div className="hatch-band h-3 w-full border-b border-white/10" />
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 py-10 md:flex-row md:items-center">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-slate-200">
          <Link to="/about" className="hover:text-[#9DF01B]">About Us</Link>
          <Link to="/solar-systems" className="hover:text-[#9DF01B]">Solar Systems</Link>
          <Link to="/water-solutions" className="hover:text-[#9DF01B]">Water Solutions</Link>
          <Link to="/engineering-consultancy" className="hover:text-[#9DF01B]">Consultancy</Link>
          <Link to="/installation-support" className="hover:text-[#9DF01B]">Support</Link>
          <Link to="/who-we-serve" className="hover:text-[#9DF01B]">Who We Serve</Link>
          <Link to="/projects" className="hover:text-[#9DF01B]">Projects</Link>
          <Link to="/contact" className="font-semibold text-[#9DF01B] hover:underline">Contact</Link>
          <Link to="/admin" className="text-slate-400 transition-colors hover:text-[#9DF01B]">Admin</Link>
        </div>

        <div className="text-xs text-slate-300 md:text-right">
          © {CURRENT_YEAR} {COMPANY_INFO.name} · {COMPANY_INFO.contractorGrade}
        </div>
      </div>
    </footer>
  );
}
