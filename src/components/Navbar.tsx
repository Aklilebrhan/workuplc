import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, Mail, MapPin, Menu, MessageCircle, Phone, Send, X } from 'lucide-react';
import { useSiteData } from '../context/siteDataContextDef';
import { WorkuLogo } from './WorkuLogo';

const SERVICE_LINKS = [
  { label: 'Solar Systems', path: '/solar-systems' },
  { label: 'Water Solutions', path: '/water-solutions' },
  { label: 'Engineering & Consultancy', path: '/engineering-consultancy' },
  { label: 'Installation & Support', path: '/installation-support' },
];

export function Navbar() {
  const { content } = useSiteData();
  const COMPANY_INFO = content.companyInfo;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'bg-[#193829] text-[#9DF01B] font-semibold shadow-sm'
        : 'text-[#16201B]/85 hover:bg-white/60 hover:text-[#193829]'
    }`;

  return (
    <>
      {/* Top Utility Bar (Deep Forest Green + Slanted Electric Lime Right Wedge) */}
      <div className="hidden bg-[#193829] text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <div className="flex flex-wrap items-center gap-6 py-2 text-xs text-slate-200">
            <a href={COMPANY_INFO.phoneHref} className="flex items-center gap-1.5 hover:text-[#9DF01B]">
              <Phone className="h-3.5 w-3.5 text-[#9DF01B]" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
            <a href={`mailto:${COMPANY_INFO.email}`} className="flex items-center gap-1.5 hover:text-[#9DF01B]">
              <Mail className="h-3.5 w-3.5 text-[#9DF01B]" />
              <span>{COMPANY_INFO.email}</span>
            </a>
            <span className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-[#9DF01B]" />
              <span>{COMPANY_INFO.address}</span>
            </span>
          </div>

          <div
            className="flex items-center gap-2 bg-[#9DF01B] py-1.5 pl-8 pr-4 text-[#16201B]"
            style={{ clipPath: 'polygon(14px 0, 100% 0, 100% 100%, 0 100%)' }}
          >
            <a
              href={COMPANY_INFO.phoneHref}
              aria-label="Call Worku PLC"
              className="flex h-6 w-6 items-center justify-center rounded-full bg-[#193829] text-white transition-transform hover:scale-105"
            >
              <Phone className="h-3 w-3" />
            </a>
            <a
              href={COMPANY_INFO.whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="flex h-6 w-6 items-center justify-center rounded-full bg-[#193829] text-white transition-transform hover:scale-105"
            >
              <MessageCircle className="h-3 w-3" />
            </a>
            <a
              href={COMPANY_INFO.telegram}
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram"
              className="flex h-6 w-6 items-center justify-center rounded-full bg-[#193829] text-white transition-transform hover:scale-105"
            >
              <Send className="h-3 w-3" />
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              aria-label="Email"
              className="flex h-6 w-6 items-center justify-center rounded-full bg-[#193829] text-white transition-transform hover:scale-105"
            >
              <Mail className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Floating Fluid iOS Clear Glass Navigation Bar */}
      <header className="sticky top-3 z-50 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="ios-clear-glass rounded-full px-4 py-2 sm:px-6">
          <div className="flex items-center justify-between">
            {/* Vectorized Worku PLC Logo */}
            <Link
              to="/"
              className="flex items-center gap-3"
              onClick={() => setMobileOpen(false)}
            >
              <WorkuLogo className="h-11 w-auto shrink-0" />
              <div className="hidden border-l border-[#193829]/15 pl-3 leading-tight xl:block">
                <span className="block text-[11px] font-semibold tracking-tight text-[#193829]">
                  {COMPANY_INFO.name}
                </span>
                <span className="block text-[11px] font-medium text-[#5B6560]">
                  {COMPANY_INFO.tagline}
                </span>
              </div>
            </Link>

            {/* Desktop Links */}
            <nav className="hidden items-center gap-1 lg:flex">
              <NavLink to="/" end className={navLinkClass}>
                Home
              </NavLink>
              <NavLink to="/about" className={navLinkClass}>
                About Us
              </NavLink>

              <div
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setServicesOpen((v) => !v)}
                  className="flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-medium text-[#16201B]/85 transition-all duration-200 hover:bg-white/60 hover:text-[#193829]"
                >
                  Services <ChevronDown className="h-4 w-4 text-[#193829]" />
                </button>
                {servicesOpen && (
                  <div className="absolute left-0 top-full w-64 pt-3">
                    <div className="ios-clear-glass rounded-2xl p-2 shadow-2xl">
                      {SERVICE_LINKS.map((item) => (
                        <NavLink
                          key={item.path}
                          to={item.path}
                          onClick={() => setServicesOpen(false)}
                          className={({ isActive }) =>
                            `block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                              isActive
                                ? 'bg-[#193829] text-[#9DF01B]'
                                : 'text-[#16201B] hover:bg-white/70'
                            }`
                          }
                        >
                          {item.label}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <NavLink to="/who-we-serve" className={navLinkClass}>
                Who We Serve
              </NavLink>
              <NavLink to="/projects" className={navLinkClass}>
                Projects
              </NavLink>
              <NavLink to="/contact" className={navLinkClass}>
                Contact
              </NavLink>

              <Link
                to="/contact"
                className="ml-2 inline-flex items-center gap-2 rounded-full bg-[#193829] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#214634] hover:shadow-md"
              >
                Request a Site Survey
              </Link>
            </nav>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex items-center justify-center rounded-full border border-white/60 bg-white/40 p-2 text-[#193829] backdrop-blur-md lg:hidden"
              aria-label="Toggle navigation"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer (iOS Clear Glass) */}
        {mobileOpen && (
          <div className="ios-clear-glass mt-2 rounded-3xl px-6 py-5 lg:hidden">
            <div className="flex flex-col space-y-2.5">
              <NavLink to="/" end className={navLinkClass} onClick={() => setMobileOpen(false)}>
                Home
              </NavLink>
              <NavLink to="/about" className={navLinkClass} onClick={() => setMobileOpen(false)}>
                About Us
              </NavLink>
              <div className="space-y-2 border-l-2 border-[#9DF01B] py-1 pl-3">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#5B6560]">
                  Services
                </div>
                {SERVICE_LINKS.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `block text-sm ${isActive ? 'font-semibold text-[#193829]' : 'text-[#16201B]/80'}`
                    }
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
              <NavLink to="/who-we-serve" className={navLinkClass} onClick={() => setMobileOpen(false)}>
                Who We Serve
              </NavLink>
              <NavLink to="/projects" className={navLinkClass} onClick={() => setMobileOpen(false)}>
                Projects
              </NavLink>
              <NavLink to="/contact" className={navLinkClass} onClick={() => setMobileOpen(false)}>
                Contact / Request a Quote
              </NavLink>
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-[#193829] px-5 py-3 text-xs font-semibold text-white"
              >
                Request a Site Survey →
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
