"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  IceCream,
  FolderTree,
  Star,
  Images,
  PartyPopper,
  LogOut,
  Menu,
  X,
  ExternalLink,
  Loader2,
} from "lucide-react";
import { adminFetch, logout, getToken } from "@/lib/admin-api";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/products", label: "Products", icon: IceCream },
  { href: "/admin/categories", label: "Categories", icon: FolderTree },
  { href: "/admin/bulk-orders", label: "Bulk Orders", icon: PartyPopper },
  { href: "/admin/testimonials", label: "Testimonials", icon: Star },
  { href: "/admin/gallery", label: "Gallery", icon: Images },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [admin, setAdmin] = useState<{ name?: string; email?: string } | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      if (!getToken()) {
        router.replace("/admin/login");
        return;
      }
      try {
        const res = await adminFetch<{ admin: { name?: string; email?: string } }>("/auth/me");
        if (mounted) {
          setAdmin(res.admin);
          setReady(true);
        }
      } catch {
        router.replace("/admin/login");
      }
    })();
    return () => {
      mounted = false;
    };
  }, [router]);

  useEffect(() => setOpen(false), [pathname]);

  async function handleLogout() {
    await logout();
    router.replace("/admin/login");
  }

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center text-muted-foreground">
        <Loader2 className="w-6 h-6 animate-spin" />
      </div>
    );
  }

  const Sidebar = (
    <div className="flex flex-col h-full">
      <Link href="/admin" className="flex items-center gap-2.5 px-5 py-5 border-b border-border">
        <span className="w-9 h-9 rounded-full bg-gradient-gold flex items-center justify-center">
          <span className="font-display font-bold text-primary-foreground">R</span>
        </span>
        <span className="font-display text-lg text-foreground leading-tight">
          Kulfi Admin
        </span>
      </Link>
      <nav className="flex-1 p-3 space-y-1">
        {links.map((l) => {
          const active = l.exact ? pathname === l.href : pathname.startsWith(l.href);
          return (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors",
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground/75 hover:bg-secondary"
              )}
            >
              <l.icon size={18} />
              {l.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-3 border-t border-border space-y-1">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-foreground/75 hover:bg-secondary transition"
        >
          <ExternalLink size={18} /> View site
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-destructive hover:bg-destructive/10 transition"
        >
          <LogOut size={18} /> Log out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[260px_1fr]">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block bg-card border-r border-border sticky top-0 h-screen">
        {Sidebar}
      </aside>

      {/* Mobile top bar */}
      <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-card border-b border-border sticky top-0 z-40">
        <button
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="w-10 h-10 rounded-xl border border-border flex items-center justify-center"
        >
          <Menu size={20} />
        </button>
        <span className="font-display text-lg">Kulfi Admin</span>
        <div className="w-10" />
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <aside className="relative w-72 max-w-[80%] bg-card h-full shadow-xl">
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="absolute top-4 right-4 w-9 h-9 rounded-lg flex items-center justify-center hover:bg-secondary"
            >
              <X size={18} />
            </button>
            {Sidebar}
          </aside>
        </div>
      )}

      <div className="min-w-0">
        <div className="hidden lg:flex items-center justify-end gap-3 px-8 py-4 border-b border-border bg-card/60">
          <span className="text-sm text-muted-foreground">
            {admin?.name} · {admin?.email}
          </span>
        </div>
        <main className="p-5 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
