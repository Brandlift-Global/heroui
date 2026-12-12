import {StrictMode} from "react";
import {createRoot, hydrateRoot} from "react-dom/client";

import {App} from "./app";

import "./styles.css";

const root = document.getElementById("bl-home2");

if (root) {
  const app = (
    <StrictMode>
      <App />
    </StrictMode>
  );

  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
  root.classList.remove("no-js");
}
