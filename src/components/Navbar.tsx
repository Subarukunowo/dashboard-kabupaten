"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { NAV_ITEMS } from "@/src/data/bengkalis";
import { isAllowedPortalHref, isSafeInternalHref } from "@/src/lib/kecamatan";
import type { NavChildItem, NavItem } from "@/src/types/bengkalis";
import {
  ChevronDownIcon,
  CloseIcon,
  ExternalLinkIcon,
  MenuIcon,
} from "@/src/components/Icons";

interface NavLinkItemProps {
  item: NavItem;
  openMenu: string | null;
  onToggleMenu: (label: string) => void;
  onCloseAll: () => void;
}

function SubMenuLink({
  child,
  onSelect,
}: {
  child: NavChildItem;
  onSelect: () => void;
}) {
  const safeHref = isAllowedPortalHref(child.href) ? child.href : "/";
  if (child.external) {
    return (
      <a
        href={safeHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onSelect}
        className="flex items-center justify-between gap-3 rounded-md px-3 py-2 text-xs font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-surface-alt)] hover:text-[var(--color-primary)]"
      >
        <span>{child.label}</span>
        <ExternalLinkIcon className="h-3.5 w-3.5 shrink-0 text-[var(--color-ink-muted)]" />
      </a>
    );
  }
  return (
    <Link
      href={safeHref}
      onClick={onSelect}
      className="block rounded-md px-3 py-2 text-xs font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-surface-alt)] hover:text-[var(--color-primary)]"
    >
      {child.label}
    </Link>
  );
}

function NavLinkItem({
  item,
  openMenu,
  onToggleMenu,
  onCloseAll,
}: NavLinkItemProps) {
  const [isPressed, setIsPressed] = useState(false);
  const hasChildren = Boolean(item.children && item.children.length > 0);
  const isOpen = openMenu === item.label;
  const safeHref = isSafeInternalHref(item.href) ? item.href : "/";

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      setIsPressed(true);
    }
    if (event.key === "Escape") {
      onCloseAll();
    }
  };

  const handleRelease = () => {
    setIsPressed(false);
  };

  if (hasChildren) {
    return (
      <div className="relative">
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => onToggleMenu(item.label)}
          onPointerDown={() => setIsPressed(true)}
          onPointerUp={handleRelease}
          onPointerLeave={handleRelease}
          onPointerCancel={handleRelease}
          onKeyDown={handleKeyDown}
          onKeyUp={handleRelease}
          className="relative inline-flex items-center gap-1 whitespace-nowrap py-1.5 text-sm font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]"
        >
          <span>{item.label}</span>
          <ChevronDownIcon
            className={`h-3.5 w-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`}
          />
          <span
            aria-hidden="true"
            className="nav-ink-line"
            data-pressed={isPressed ? "true" : "false"}
          />
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 z-50 mt-2 w-56 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-1.5 shadow-lg">
            {item.children?.map((child) => (
              <SubMenuLink
                key={child.label}
                child={child}
                onSelect={onCloseAll}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href={safeHref}
      onClick={onCloseAll}
      onPointerDown={() => setIsPressed(true)}
      onPointerUp={handleRelease}
      onPointerLeave={handleRelease}
      onPointerCancel={handleRelease}
      onKeyDown={handleKeyDown}
      onKeyUp={handleRelease}
      className="relative inline-flex items-center whitespace-nowrap py-1.5 text-sm font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]"
    >
      <span>{item.label}</span>
      <span
        aria-hidden="true"
        className="nav-ink-line"
        data-pressed={isPressed ? "true" : "false"}
      />
    </Link>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const toggleDropdown = (label: string) => {
    setOpenMenu((prev) => (prev === label ? null : label));
  };

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-bg)]/95 backdrop-blur-sm"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={closeAll}
          className="inline-flex items-center gap-2.5 text-base font-bold tracking-tight text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]"
        >
          <Image
            src="/images/lambang-bengkalis.png"
            alt="Lambang Kabupaten Bengkalis"
            width={32}
            height={38}
            className="h-9 w-auto object-contain"
            priority
          />
          <div className="leading-tight">
            <span className="block whitespace-nowrap text-sm font-bold sm:text-base">
              Pemerintah Kabupaten Bengkalis
            </span>
            <span className="hidden text-[11px] font-medium text-[var(--color-ink-muted)] sm:block">
              Portal Resmi Negeri Junjungan
            </span>
          </div>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-6 lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavLinkItem
              key={item.label}
              item={item}
              openMenu={openMenu}
              onToggleMenu={toggleDropdown}
              onCloseAll={closeAll}
            />
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)] lg:hidden"
        >
          {mobileOpen ? (
            <CloseIcon className="h-5 w-5" />
          ) : (
            <MenuIcon className="h-5 w-5" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navigasi seluler"
          className="max-h-[80vh] overflow-y-auto border-t border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <li key={item.label} className="border-b border-[var(--color-border)]/60 pb-2 last:border-b-0">
                <NavLinkItem
                  item={item}
                  openMenu={openMenu}
                  onToggleMenu={toggleDropdown}
                  onCloseAll={closeAll}
                />
                {item.children && (
                  <div className="mt-1.5 ml-3 flex flex-col gap-1 border-l-2 border-[var(--color-border)] pl-3">
                    {item.children.map((child) => (
                      <SubMenuLink
                        key={child.label}
                        child={child}
                        onSelect={closeAll}
                      />
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
