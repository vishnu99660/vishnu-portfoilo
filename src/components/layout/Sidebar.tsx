import { Github, Linkedin } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Resume", path: "/resume" },
  { label: "Projects", path: "/projects" },
  { label: "Skills", path: "/skills" },
  { label: "Certifications", path: "/certifications" },
  { label: "Contact", path: "/contact" },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <header className="hidden md:block fixed left-0 top-0 right-0 h-20 bg-background/95 backdrop-blur border-b border-border z-50">
      <div className="max-w-6xl h-full mx-auto px-10 lg:px-14 flex items-center justify-between">
        <NavLink to="/" className="font-bold text-lg tracking-tight text-foreground">
          Pappuleti Vishnu
        </NavLink>
        <nav className="flex items-center gap-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={cn(
                "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                isActive
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              {item.label}
            </NavLink>
          );
        })}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a href="https://github.com/vishnu99660" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-muted-foreground hover:text-primary transition-colors"><Github className="h-4 w-4" /></a>
          <a href="https://www.linkedin.com/in/pappuleti-vishnu-548bb032b/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin className="h-4 w-4" /></a>
        </div>
      </div>
    </header>
  );
}
