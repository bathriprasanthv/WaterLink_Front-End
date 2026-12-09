export function Tabs({ tabs = [], activeTab, onChange, className = '' }) {
  return (
    <div className={`border-b border-surface-border flex items-center gap-1 overflow-x-auto scrollbar-thin ${className}`}>
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 whitespace-nowrap transition-colors duration-fast flex items-center gap-2 ${
              isActive
                ? 'border-aqua-500 text-navy-900 dark:text-aqua-300'
                : 'border-transparent text-ink-muted hover:text-ink hover:border-surface-border'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
            {tab.count !== undefined && (
              <span
                className={`px-2 py-0.5 rounded-full text-xs ${
                  isActive ? 'bg-aqua-100 text-aqua-800 dark:bg-aqua-900 dark:text-aqua-200' : 'bg-surface-muted text-ink-muted'
                }`}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
