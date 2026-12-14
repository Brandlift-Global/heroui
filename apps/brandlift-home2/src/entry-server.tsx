import type {PageKey} from "./pages/registry";

import {StrictMode} from "react";
import {renderToString} from "react-dom/server";

import {Shell} from "./layout/shell";
import {loaders} from "./pages/load";
import {pages} from "./pages/registry";

export {pages};
export {THEME_BOOT_SCRIPT} from "./theme";

export const render = async (key: PageKey) => {
  const {default: Page} = await loaders[key]();

  return renderToString(
    <StrictMode>
      <Shell bare={"bare" in pages[key]} path={pages[key].path}>
        <Page />
      </Shell>
    </StrictMode>,
  );
};
