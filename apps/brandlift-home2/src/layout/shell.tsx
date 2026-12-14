import type {ReactNode} from "react";

import {Footer} from "./footer";
import {Navbar} from "./navbar";

export const Shell = ({children, path}: {path: string; children: ReactNode}) => (
  <>
    <a
      className="fixed top-3 left-3 z-[100] -translate-y-24 rounded-xl bg-white px-4 py-2 text-sm font-bold text-accent shadow-lg focus:translate-y-0"
      href="#main"
    >
      Skip to content
    </a>
    <Navbar path={path} />
    <main id="main">{children}</main>
    <Footer />
  </>
);
