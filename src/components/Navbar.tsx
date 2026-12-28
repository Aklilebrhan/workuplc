import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Briefcase,
  Building2,
  ChevronDown,
  ChevronLeft,
  Compass,
  Droplets,
  Home,
  Layers,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Send,
  Settings,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { useSiteData } from '../context/siteDataContextDef';
import { WorkuLogo } from './WorkuLogo';

const SERVICE_LINKS = [
  {
    label: 'Solar Systems',
    path: '/solar-systems',
    icon: Sun,
    heading: 'Reliable solar power systems built for homes, farms, and industry',
    description:
      'From off-grid solar arrays to hybrid backup installations, we design and supply durable renewable energy solutions tailored to Ethiopian site conditions.',
    image: '/images/3d-solar-system.jpg',
  },
  {
    label: 'Water Solutions',
    path: '/water-solutions',
    icon: Droplets,
    heading: 'End-to-end borehole pumping and water supply engineering',
    description:
      'Complete submersible pumping, storage, treatment, and solar-powered water distribution systems for rural communities, institutions, and agriculture.',
    image: '/images/project-solar-borehole.jpg',
  },
  {
    label: 'Engineering & Consultancy',
    path: '/engineering-consultancy',
    icon: Compass,
    heading: 'Specialist electromechanical design and technical supervision',
    description:
      'Feasibility studies, system sizing, electrical schematics, and on-site engineering supervision to keep complex projects on schedule and within specification.',
    image: '/images/hero-electromechanical.jpg',
  },
  {
    label: 'Installation & Support',
    path: '/installation-support',
    icon: Settings,
    heading: 'Professional commissioning and responsive maintenance teams',
    description:
      'Certified installation, testing, operator training, and ongoing preventative maintenance across Ethiopia so your infrastructure performs year after year.',
    image: '/images/feature-workshop.jpg',
  },
];

export function Navbar() {
  const { content } = useSiteData();
  const { pathname } = useLocation();
  const COMPANY_INFO = content.companyInfo;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  const activeService = SERVICE_LINKS[activeServiceIdx] ?? SERVICE_LINKS[0];
  const isServiceRoute = SERVICE_LINKS.some((item) => pathname.startsWith(item.path));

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
        <div className="ios-clear-glass relative rounded-full px-4 py-2 sm:px-6">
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
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setServicesOpen((v) => !v)}
                  className={`flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-200 ${
                    servicesOpen
                      ? 'text-[#193829] underline decoration-[#9DF01B] decoration-2 underline-offset-8'
                      : 'text-[#16201B]/85 hover:bg-white/60 hover:text-[#193829]'
                  }`}
                >
                  Services{' '}
                  <ChevronDown
                    className={`h-4 w-4 text-[#193829] transition-transform duration-200 ${
                      servicesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {servicesOpen && (
                  <div className="absolute left-0 right-0 top-full pt-3">
                    <div
                      className="overflow-hidden rounded-3xl border border-white/15 shadow-2xl backdrop-blur-md"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(16, 36, 26, 0.98) 0%, rgba(25, 56, 41, 0.94) 68%, rgba(16, 36, 26, 0.82) 100%)',
                      }}
                    >
                      <div className="grid grid-cols-12">
                        {/* Left Column: Description & Preview Image */}
                        <div className="col-span-4 flex flex-col justify-between gap-5 border-r border-white/20 p-7">
                          <div>
                            <h3 className="text-lg font-bold leading-snug text-white">
                              {activeService.heading}
                            </h3>
                            <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                              {activeService.description}
                            </p>
                          </div>
                          <div className="overflow-hidden rounded-lg border border-white/15 bg-black/20">
                            <img
                              src={activeService.image}
                              alt={activeService.label}
                              className="h-36 w-full object-cover transition-transform duration-300"
                            />
                          </div>
                        </div>

                        {/* Right Column: Service Links */}
                        <div className="col-span-8 flex flex-col justify-center gap-1 p-8">
                          {SERVICE_LINKS.map((item, idx) => (
                            <NavLink
                              key={item.path}
                              to={item.path}
                              onMouseEnter={() => setActiveServiceIdx(idx)}
                              onFocus={() => setActiveServiceIdx(idx)}
                              onClick={() => setServicesOpen(false)}
                              className={({ isActive }) =>
                                `group flex w-fit items-center gap-3 rounded-lg px-3 py-2 text-base font-medium transition-colors ${
                                  isActive
                                    ? 'text-[#9DF01B]'
                                    : activeServiceIdx === idx
                                      ? 'text-white'
                                      : 'text-slate-200 hover:text-white'
                                }`
                              }
                            >
                              <span>{item.label}</span>
                              <span
                                className={`text-sm text-[#9DF01B] transition-opacity duration-200 ${
                                  activeServiceIdx === idx ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                                }`}
                              >
                                →
                              </span>
                            </NavLink>
                          ))}
                        </div>
                      </div>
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

      </header>

      {/* Mobile Emerald Glass Sidebar Drawer */}
      <div
        className={`fixed inset-0 z-[60] flex transition-opacity duration-300 lg:hidden ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-[#0A1912]/55 backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
        />

        {/* Left Vertical Emerald Sidebar */}
        <aside
          className={`relative z-10 flex h-full w-[278px] max-w-[84vw] flex-col justify-between overflow-y-auto border-r border-white/20 px-4 py-6 text-white shadow-2xl transition-transform duration-300 ease-out ${
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          style={{
            background:
              'linear-gradient(180deg, #1E7A54 0%, #17543B 42%, #0D271C 78%, #07140E 100%)',
          }}
        >
          <div>
            {/* Top Row: Frosted Logo Badge + Circular Collapse Button */}
            <div className="mb-7 flex items-center justify-between px-1">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/95 p-1.5 shadow-md">
                  <WorkuLogo className="h-full w-full object-contain" />
                </div>
                <span className="text-sm font-semibold tracking-tight text-white/95">
                  {COMPANY_INFO.name}
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white transition-all hover:bg-white/25"
                aria-label="Close navigation"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
            </div>

            {/* Vertical Nav Items */}
            <nav className="flex flex-col gap-2.5">
              {[
                { to: '/', label: 'Home', icon: Home, end: true },
                { to: '/about', label: 'About Us', icon: Building2 },
              ].map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `group flex items-center gap-3 py-2 pl-2 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? '-mr-4 rounded-l-full bg-white pr-6 text-[#163828] shadow-lg'
                        : 'rounded-full bg-white/10 pr-4 text-white/90 hover:bg-white/15 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                          isActive ? 'bg-[#193829]/10 text-[#193829]' : 'bg-white/15 text-white'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className={isActive ? 'font-semibold' : ''}>{label}</span>
                    </>
                  )}
                </NavLink>
              ))}

              {/* Expandable Services Item */}
              <div className="flex flex-col">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((v) => !v)}
                  className={`flex items-center justify-between py-2 pl-2 text-sm font-medium transition-all duration-200 ${
                    isServiceRoute
                      ? '-mr-4 rounded-l-full bg-white pr-5 text-[#163828] shadow-lg'
                      : 'rounded-full bg-white/10 pr-4 text-white/90 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                        isServiceRoute ? 'bg-[#193829]/10 text-[#193829]' : 'bg-white/15 text-white'
                      }`}
                    >
                      <Layers className="h-4 w-4" />
                    </span>
                    <span className={isServiceRoute ? 'font-semibold' : ''}>Services</span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      mobileServicesOpen ? 'rotate-180' : ''
                    } ${isServiceRoute ? 'text-[#193829]' : 'text-white/75'}`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    mobileServicesOpen ? 'mt-2 max-h-80 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="ml-5 flex flex-col gap-1.5 border-l border-white/20 pl-3">
                    {SERVICE_LINKS.map((item) => {
                      const ServiceIcon = item.icon;
                      return (
                        <NavLink
                          key={item.path}
                          to={item.path}
                          onClick={() => {
                            setMobileOpen(false);
                            setMobileServicesOpen(false);
                          }}
                          className={({ isActive }) =>
                            `flex items-center gap-2.5 rounded-full px-3 py-2 text-xs font-medium transition-colors ${
                              isActive
                                ? 'bg-white text-[#163828] font-semibold shadow-sm'
                                : 'text-white/80 hover:bg-white/10 hover:text-white'
                            }`
                          }
                        >
                          <ServiceIcon className="h-3.5 w-3.5 shrink-0" />
                          <span>{item.label}</span>
                        </NavLink>
                      );
                    })}
                  </div>
                </div>
              </div>

              {[
                { to: '/who-we-serve', label: 'Who We Serve', icon: Users },
                { to: '/projects', label: 'Projects', icon: Briefcase },
                { to: '/contact', label: 'Contact', icon: Mail },
              ].map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `group flex items-center gap-3 py-2 pl-2 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? '-mr-4 rounded-l-full bg-white pr-6 text-[#163828] shadow-lg'
                        : 'rounded-full bg-white/10 pr-4 text-white/90 hover:bg-white/15 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                          isActive ? 'bg-[#193829]/10 text-[#193829]' : 'bg-white/15 text-white'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className={isActive ? 'font-semibold' : ''}>{label}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Bottom CTA */}
          <div className="pt-6">
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#9DF01B] px-4 py-3 text-xs font-bold text-[#10241A] shadow-lg transition-transform active:scale-[0.98]"
            >
              Request a Site Survey →
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
