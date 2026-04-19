"use client";

import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { LucideChevronRight, LucideHome } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav className={cn("flex items-center gap-1 text-sm", className)}>
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-1">
          {index > 0 && (
            <LucideChevronRight className="w-4 h-4 text-muted-foreground" />
          )}
          {item.href ? (
            <a
              href={item.href}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.label}
            </a>
          ) : (
            <span className="text-foreground font-medium">{item.label}</span>
          )}
        </div>
      ))}
    </nav>
  );
}

export function BreadcrumbNav({ className }: { className?: string }) {
  const pathname = usePathname();
  const router = useRouter();

  const paths = pathname.split("/").filter(Boolean);

  const items: BreadcrumbItem[] = [
    { label: "Home", href: "/" },
  ];

  let currentPath = "";
  for (let i = 0; i < paths.length; i++) {
    currentPath += "/" + paths[i];
    const label = paths[i].charAt(0).toUpperCase() + paths[i].slice(1);
    const isLast = i === paths.length - 1;
    
    items.push({
      label: isLast ? label.replace(/-/g, " ") : label,
      href: isLast ? undefined : currentPath,
    });
  }

  return <Breadcrumb items={items} className={className} />;
}