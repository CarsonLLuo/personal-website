import { NAV_ITEMS, SITE_VIEWS, parseNoteView, parseProjectView } from '../../constants/site.js';
import { pickTheme } from '../../lib/theme.js';

export default function SiteNavigation({
  currentView,
  isDark,
  loadStage,
  showNav,
  onToggleTheme,
  onViewChange,
}) {
  const theme = pickTheme(isDark);
  const isHome = currentView === SITE_VIEWS.HOME;
  const isNavVisible = !showNav && (!isHome || loadStage >= 3);

  return (
    <nav className="pointer-events-none fixed top-0 right-0 left-0 z-50">
      <div className="relative mx-auto flex max-w-[1120px] items-center justify-between px-4 pt-5 text-xs tracking-wide sm:px-6 sm:text-sm">
        <div
          className={`flex flex-1 items-center justify-between rounded-full px-3 py-3 backdrop-blur-md transition-opacity duration-500 sm:px-6 ${
            theme(
              'border border-white/8 bg-zinc-900/70',
              'border border-black/8 bg-white/75'
            )
          } ${
            isNavVisible ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
          }`}
        >
          <button
            onClick={() => onViewChange(SITE_VIEWS.HOME)}
            className={`motion-nav-link cursor-pointer font-display transition-colors ${theme('text-zinc-400 hover:text-zinc-300', 'text-zinc-500 hover:text-zinc-700')}`}
          >
            Carson
          </button>

          <div className={`flex items-center gap-2 font-display sm:gap-8 ${theme('text-zinc-400', 'text-zinc-500')}`}>
            {NAV_ITEMS.map((item) => {
              const isActive =
                currentView === item.view ||
                (item.view === SITE_VIEWS.ABOUT && currentView === SITE_VIEWS.ABOUT_EN) ||
                (item.view === SITE_VIEWS.PROJECTS && !!parseProjectView(currentView)) ||
                (item.view === SITE_VIEWS.NOTES && !!parseNoteView(currentView));

              return (
                <button
                  key={item.view}
                  onClick={() => onViewChange(item.view)}
                  className={`motion-nav-link relative cursor-pointer py-2 transition-colors ${
                    isActive
                      ? theme('text-zinc-100', 'text-zinc-900')
                      : theme('hover:text-zinc-100', 'hover:text-zinc-900')
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`motion-nav-line absolute right-0 bottom-0 left-0 h-px ${
                      isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                    } ${theme('bg-zinc-300/80', 'bg-zinc-700/65')}`}
                  />
                </button>
              );
            })}

            <button
              onClick={onToggleTheme}
              className={`motion-theme-button relative cursor-pointer py-2 transition-colors ${theme('text-zinc-400 hover:text-zinc-200', 'text-zinc-500 hover:text-zinc-700')}`}
              aria-label="Toggle dark mode"
            >
              <span className={`motion-theme-icon inline-block ${isDark ? 'rotate-0 scale-100' : '-rotate-12 scale-[1.06]'}`}>
                {isDark ? '☀' : '☾'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
