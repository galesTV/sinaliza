"use client";

import Image from "next/image";

import { PWA_URL } from "../../lib/site";

const navigation = [
  { label: "A conexão", href: "#v4c-act2-title" },
  { label: "O aprendizado", href: "#v4c-act3-title" },
  { label: "A prática", href: "#v4c-act4-title" },
  { label: "O futuro", href: "#v4c-act5-title" },
];

export function Navbar() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo principal
      </a>

      <header className="site-header cinematic-header">
        <div className="site-header-inner">
          <a
            href="#inicio"
            className="site-brand"
            aria-label="Sinaliza — início"
          >
            <Image
              src="/brand/sinaliza-horizontal.svg"
              alt=""
              width={240}
              height={72}
              priority
              className="site-brand-image"
            />
          </a>

          <nav className="desktop-nav" aria-label="Navegação principal">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={PWA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-cta"
          >
            Experimentar
            <span aria-hidden="true">↗</span>
          </a>

          <details
            className="mobile-nav"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
            }}
            onKeyDown={(event) => {
              if (event.key !== "Escape" || !event.currentTarget.open) return;
              event.currentTarget.open = false;
              event.currentTarget.querySelector("summary")?.focus();
            }}
          >
            <summary aria-label="Menu de navegação">
              <span />
              <span />
              <span />
            </summary>

            <nav
              aria-label="Navegação mobile"
              onClick={(event) => {
                if (event.target instanceof Element && event.target.closest("a")) {
                  const menu = event.currentTarget.closest("details");
                  if (menu) menu.open = false;
                }
              }}
            >
              {navigation.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}

              <a
                href={PWA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-nav-cta"
              >
                Experimentar o Sinaliza ↗
              </a>
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}
