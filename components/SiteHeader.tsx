"use client";

import { useState } from "react";
import { House, Menu, X, ClipboardList, FileText } from "lucide-react";
import { menuItems, type MenuKey } from "@/lib/content";

export type NavKey = "home" | "overview" | "summary" | MenuKey | "future" | "demand";

type SiteHeaderProps = {
  activeKey?: NavKey;
  boardActive?: boolean;
  requestsActive?: boolean;
};

// 자료 요청 메뉴는 당분간 숨김(2026-12-10 사용자 지시). 다시 보이려면 true로 바꾼다.
const SHOW_REQUESTS = false;

export function SiteHeader({ activeKey, boardActive = false, requestsActive = false }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const brandHref = activeKey === "home" && !boardActive && !requestsActive ? "#top" : "/";

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <header className="site-header">
        <a className="brand" href={brandHref} aria-label="한신대 학사구조개편 공론화 홈">
          <span className="brand-mark">ㅎ</span>
          <span>
            <strong>한신대 학사구조개편</strong>
            <small>공론화 자료</small>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="주 메뉴">
          <a className={activeKey === "home" ? "nav-button active" : "nav-button"} href="/">
            <House aria-hidden="true" size={18} />홈
          </a>
          <a className={activeKey === "overview" ? "nav-button active" : "nav-button"} href="/overview">
            <FileText aria-hidden="true" size={18} />
            종합(요약)
          </a>
          {menuItems.map((item) => (
            <a key={item.key} className={item.key === activeKey ? "nav-button active" : "nav-button"} href={item.href}>
              <item.icon aria-hidden="true" size={18} />
              {item.label}
            </a>
          ))}
          {SHOW_REQUESTS ? (
            <a className={requestsActive ? "nav-button active" : "nav-button"} href="/requests">
              <ClipboardList aria-hidden="true" size={18} />
              자료 요청
            </a>
          ) : null}
        </nav>
        <button
          className="icon-button mobile-toggle"
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-label="메뉴 열기"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      {mobileOpen ? (
        <nav className="mobile-nav" aria-label="모바일 메뉴">
          <a
            className={activeKey === "home" ? "mobile-nav-button active" : "mobile-nav-button"}
            href="/"
            onClick={closeMobile}
          >
            <House aria-hidden="true" size={18} />
            <span>홈</span>
          </a>
          <a
            className={activeKey === "overview" ? "mobile-nav-button active" : "mobile-nav-button"}
            href="/overview"
            onClick={closeMobile}
          >
            <FileText aria-hidden="true" size={18} />
            <span>종합(요약)</span>
          </a>
          {menuItems.map((item) => (
            <a
              key={item.key}
              className={item.key === activeKey ? "mobile-nav-button active" : "mobile-nav-button"}
              href={item.href}
              onClick={closeMobile}
            >
              <item.icon aria-hidden="true" size={18} />
              <span>{item.label}</span>
            </a>
          ))}
          {SHOW_REQUESTS ? (
            <a
              className={requestsActive ? "mobile-nav-button active" : "mobile-nav-button"}
              href="/requests"
              onClick={closeMobile}
            >
              <ClipboardList aria-hidden="true" size={18} />
              <span>자료 요청</span>
            </a>
          ) : null}
        </nav>
      ) : null}
    </>
  );
}
