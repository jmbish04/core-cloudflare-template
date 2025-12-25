import { Link, useLocation } from 'react-router-dom';
import { navConfig } from '@/config/nav';
import { cn } from '@/lib/utils';
import { ModeToggle } from '@/components/mode-toggle';

const Sidebar = () => {
  const location = useLocation();

  return (
    <div className="h-full bg-sidebar border-r border-sidebar-border p-4 w-64 flex flex-col gap-4 text-sidebar-foreground">
      <div className="flex items-center justify-between px-2">
        <div className="font-bold text-xl">Colby Platform</div>
        <ModeToggle />
      </div>

      <nav className="flex flex-col gap-1 overflow-y-auto flex-1">
        {navConfig.map((item, index) => {
          if (item.type === 'header') {
            return (
              <div key={index} className="px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 mt-4 first:mt-0">
                {item.title}
              </div>
            );
          }

          const Icon = item.icon;
          const isActive = location.pathname === item.href;

          if (item.external) {
            return (
              <a
                key={index}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "flex items-center gap-2 px-2 py-1.5 text-sm rounded-md transition-colors",
                  "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <Icon className="w-4 h-4" />
                {item.title}
              </a>
            );
          }

          return (
            <Link
              key={index}
              to={item.href}
              className={cn(
                "flex items-center gap-2 px-2 py-1.5 text-sm rounded-md transition-colors",
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <Icon className="w-4 h-4" />
              {item.title}
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
