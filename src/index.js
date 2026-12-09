import React from "react";
import ReactDOM from "react-dom/client"; // Use react-dom/client instead of react-dom
import reportWebVitals from "./reportWebVitals";

const root = ReactDOM.createRoot(document.getElementById("root"));

// Live project previews (/preview/:id/...) are Tailwind apps. They load as a
// separate bundle so their styles and the site's Bootstrap styles never mix.
const isPreview = window.location.pathname.startsWith("/preview/");
const loadRoot = isPreview ? import("./preview/PreviewApp") : import("./App");

loadRoot.then(({ default: Root }) => {
  root.render(
    <React.StrictMode>
      <Root />
    </React.StrictMode>
  );
});

reportWebVitals();
