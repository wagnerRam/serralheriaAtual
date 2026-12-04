"use client";

import Image from "next/image";
import logo from "../../../public/logo.png";
import { useState } from "react";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="container_nav bg-zinc-900">
      <a className="logo" href="#inicio" aria-label="Serralheria Atual — início" onClick={closeMenu}>
        <Image src={logo} alt="Serralheria Atual" height={50} priority />
      </a>

      <nav
        id="menu-principal"
        className={`nav_links ${menuOpen ? "open" : ""} text-white`}
        aria-label="Navegação principal"
      >
        <ul>
          <li><a href="#inicio" onClick={closeMenu}>Home</a></li>
          <li><a href="#sobre" onClick={closeMenu}>Quem Somos</a></li>
          <li><a href="#galeria" onClick={closeMenu}>Galeria</a></li>
          <li><a href="#contato" onClick={closeMenu}>Contato</a></li>
        </ul>
        <a className="nav-mobile-cta" href="#contato" onClick={closeMenu}>
          Solicite um orçamento
        </a>
      </nav>

      <a className="nav-desktop-cta" href="#contato">
        Solicite um orçamento
      </a>

      <button
        type="button"
        className="menu_toggle"
        aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        aria-expanded={menuOpen}
        aria-controls="menu-principal"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="bar" />
        <span className="bar" />
        <span className="bar" />
      </button>
    </header>
  );
}
