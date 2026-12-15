import { Home, FileText, FolderOpen, Wrench, Mail, Award } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { icon: Home, label: "Home", path: "/" },
  { icon: FileText, label: "Resume", path: "/resume" },
  { icon: FolderOpen, label: "Projects", path: "/projects" },
  { icon: Wrench, label: "Skills", path: "/skills" },
  { icon: Award, label: "Certs", path: "/certifications" },
  { icon: Mail, label: "Contact", path: "/contact" },
];

export function MobileNav() {
  const location = useLocation();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border card-shadow z-50">
      <div className="flex justify-around items-center py-2 px-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <item.icon className={cn("h-5 w-5", isActive && "text-primary")} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
        <div className="flex flex-col items-center gap-1 px-2 py-2">
          <ThemeToggle />
          <span className="text-xs font-medium text-muted-foreground">Theme</span>
        </div>
      </div>
    </nav>
  );
}
