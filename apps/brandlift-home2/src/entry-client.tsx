import type {PageKey} from "./pages/registry";

import {StrictMode} from "react";
import {createRoot, hydrateRoot} from "react-dom/client";

import {Shell} from "./layout/shell";
import {bindMailLinks} from "./mail";
import {initMotion} from "./motion";
import {loaders} from "./pages/load";
import {pages} from "./pages/registry";
import {initTheme} from "./theme";
import {SlotProvider, readSlots} from "./wp";

import "./styles.css";

const boot = async () => {
  const root = document.getElementById("bl-site");
  const key = root?.dataset["page"] as PageKey | undefined;

  if (!root || !key || !(key in loaders)) return;
  const slots = readSlots(root);
  const {default: Page} = await loaders[key]();
  const app = (
    <StrictMode>
      <SlotProvider value={slots}>
        <Shell bare={"bare" in pages[key]} path={pages[key].path}>
          <Page />
        </Shell>
      </SlotProvider>
    </StrictMode>
  );

  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
  root.classList.remove("no-js");
};

bindMailLinks();
initTheme();
initMotion();
void boot();
