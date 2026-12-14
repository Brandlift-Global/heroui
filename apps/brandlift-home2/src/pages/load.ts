import type {PageKey} from "./registry";
import type {ComponentType} from "react";

type PageModule = {default: ComponentType};

/** One chunk per page, so each URL only downloads its own page code. */
export const loaders: Record<PageKey, () => Promise<PageModule>> = {
  about: () => import("./about"),
  automations: () => import("./automations"),
  blog: () => import("./blog"),
  branding: () => import("./branding"),
  "case-studies": () => import("./case-studies"),
  contact: () => import("./contact"),
  "free-audit": () => import("./free-audit"),
  geo: () => import("./geo"),
  home: () => import("./home"),
  "how-it-works": () => import("./how-it-works"),
  maintenance: () => import("./maintenance"),
  notfound: () => import("./not-found"),
  post: () => import("./post"),
  privacy: () => import("./privacy"),
  resources: () => import("./resources"),
  services: () => import("./services"),
  social: () => import("./social"),
  terms: () => import("./terms"),
  web: () => import("./web"),
};
