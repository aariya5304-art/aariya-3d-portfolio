import { NavLink } from 'react-router-dom';
import {
  Award,
  BookOpen,
  FileText,
  FolderKanban,
  GraduationCap,
  Layers,
  LayoutDashboard,
  Mail,
  PanelLeftClose,
  PanelLeftOpen,
  User,
  Wrench,
  X,
} from 'lucide-react';
import { profile } from '../data/profile';

const NAV_GROUPS = [
  {
    label: 'Workspace',
    items: [
      { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
      { to: '/about', label: 'About', icon: User },
      { to: '/projects', label: 'Projects', icon: FolderKanban },
      { to: '/skills', label: 'Skills', icon: Wrench },
    ],
  },
  {
    label: 'Background',
    items: [
      { to: '/education', label: 'Education', icon: GraduationCap },
      { to: '/certifications', label: 'Certifications', icon: Award },
      { to: '/learning', label: 'Learning', icon: BookOpen },
    ],
  },
  {
    label: 'Connect',
    items: [
      { to: '/resume', label: 'Resume', icon: FileText },
      { to: '/contact', label: 'Contact', icon: Mail },
    ],
  },
];

function SidebarContent({ collapsed, onToggleCollapse, onCloseMobile, isMobile = false }) {
  const brandTitle = profile.fullName || 'Portfolio';
  const showFull = !collapsed || isMobile;

  return (
    <div
      className="flex h-full flex-col border-r border-slate-800/80 text-slate-200"
      style={{ backgroundColor: 'var(--color-sidebar)' }}
    >
      {/* Brand Header */}
      <div
        className={`flex h-16 shrink-0 items-center border-b border-slate-800/90 px-4 ${
          showFull ? 'justify-between' : 'justify-center'
        }`}
      >
        <NavLink
          to="/"
          onClick={onCloseMobile}
          className="flex items-center gap-2.5 overflow-hidden focus:outline-none"
        >
          <div
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white shadow-xs"
            style={{ backgroundColor: 'var(--color-primary)' }}
          >
            <Layers className="h-4 w-4" />
          </div>
          {showFull && (
            <div className="min-w-0">
              <span className="block truncate text-sm font-semibold tracking-tight text-white">
                {brandTitle}
              </span>
              <span className="block truncate text-[11px] text-slate-400">
                Developer Workspace
              </span>
            </div>
          )}
        </NavLink>

        {isMobile ? (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        ) : (
          showFull && (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          )
        )}
      </div>

      {/* Expand Trigger (Collapsed Desktop) */}
      {!isMobile && collapsed && (
        <div className="flex justify-center border-b border-slate-800/90 py-2.5">
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Expand sidebar"
            title="Expand sidebar"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
          >
            <PanelLeftOpen className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Navigation Groups */}
      <nav
        className="flex-1 space-y-5 overflow-y-auto px-3 py-5"
        aria-label="Portfolio navigation"
      >
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            {showFull && (
              <p className="mb-1.5 px-3 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                {group.label}
              </p>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      onClick={onCloseMobile}
                      title={!showFull ? item.label : undefined}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                          !showFull ? 'justify-center px-2' : ''
                        } ${
                          isActive
                            ? 'bg-blue-600 text-white shadow-xs'
                            : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                        }`
                      }
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      {showFull && <span className="truncate">{item.label}</span>}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom Workspace Indicator */}
      <div className="border-t border-slate-800/90 p-3">
        {showFull ? (
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2.5">
            <p className="truncate text-xs font-medium text-slate-200">
              {profile.availability || 'Portfolio Workspace'}
            </p>
            <p className="mt-0.5 truncate text-[11px] text-slate-400">
              {profile.location || 'Data synced from src/data'}
            </p>
          </div>
        ) : (
          <div
            title={profile.availability || 'Portfolio Workspace'}
            className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800/80 text-xs font-semibold text-slate-300"
          >
            PW
          </div>
        )}
      </div>
    </div>
  );
}

export function Sidebar({ collapsed, onToggleCollapse, mobileOpen, onCloseMobile }) {
  return (
    <>
      {/* Fixed Collapsible Left Sidebar (Desktop) */}
      <aside
        className={`hidden shrink-0 transition-[width] duration-200 ease-out lg:block ${
          collapsed ? 'w-[72px]' : 'w-64'
        }`}
      >
        <div className="fixed top-0 left-0 z-30 h-screen" style={{ width: collapsed ? '72px' : '256px' }}>
          <SidebarContent
            collapsed={collapsed}
            onToggleCollapse={onToggleCollapse}
            onCloseMobile={onCloseMobile}
          />
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 h-full w-64 max-w-[85vw] shadow-xl">
            <SidebarContent
              collapsed={false}
              onToggleCollapse={onToggleCollapse}
              onCloseMobile={onCloseMobile}
              isMobile
            />
          </aside>
        </div>
      )}
    </>
  );
}
