"use client";

import { useState } from "react";
import { Monitor, Menu, X, Mail, Home, LayoutDashboard } from "lucide-react";
import { ModeToggle } from "./ModeToggle";
import Link from "next/link";

const navLinks = [
  { name: "Home", href: "/", icon: Home },
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Contact", href: "/contact", icon: Mail },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/90 shadow-md shadow-primary/10 backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300">
      <nav className="w-full">
        <div className="mx-auto flex h-16 max-w-screen-2xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2 text-xl font-extrabold tracking-tight text-foreground transition-all duration-300 hover:text-primary sm:text-2xl"
          >
            <Monitor
              size={25}
              className="shrink-0 transition-transform duration-300 group-hover:scale-110"
            />
            <span>Auto Dashboard</span>
          </Link>

          {/* Desktop Navigation */}

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-2 md:flex">
            {navLinks.map((link, index) => {
              const Icon = link.icon;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                  className="nav-link group relative flex items-center gap-2 overflow-hidden rounded-xl border border-transparent px-5 py-2.5 text-sm font-semibold uppercase text-foreground opacity-0 animate-nav-enter transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-accent hover:text-primary hover:shadow-lg hover:shadow-primary/10"
                >
                  {/* Navigation Icon */}
                  {Icon && (
                    <Icon
                      size={18}
                      strokeWidth={2}
                      className="relative z-10 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                    />
                  )}

                  <span className="relative z-10 inline-block transition-transform duration-300 group-hover:scale-105">
                    {link.name}
                  </span>

                  {/* Animated underline */}
                  <span className="absolute bottom-1 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-primary transition-all duration-300 ease-out group-hover:w-1/2" />

                  {/* Hover background effect */}
                  <span className="absolute inset-0 -translate-x-full bg-primary/5 transition-transform duration-500 ease-out group-hover:translate-x-0" />
                </a>
              );
            })}
          </div>
          <ModeToggle />

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-foreground transition-all duration-300 hover:border-primary/50 hover:bg-accent active:scale-90 md:hidden"
          >
            {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        {/* Mobile Navigation */}

        <div
          className={`grid overflow-hidden border-t border-border/70 transition-all duration-500 ease-in-out md:hidden ${
            mobileMenuOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] border-transparent opacity-0"
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="space-y-2 px-4 py-4 uppercase">
              {navLinks.map((link, index) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    transitionDelay: mobileMenuOpen ? `${index * 80}ms` : "0ms",
                  }}
                  className={`group flex items-center justify-between rounded-xl border border-border/60 bg-accent/30 px-4 py-3 text-sm font-semibold text-foreground transition-all duration-500 ease-out hover:translate-x-1 hover:border-primary/50 hover:bg-accent hover:text-primary ${
                    mobileMenuOpen
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-5 opacity-0"
                  }`}
                >
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    {link.name}
                  </span>

                  <span className="translate-x-0 text-muted-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary">
                    →
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
