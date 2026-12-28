// Used only at build time (scripts/prerender-head.js) to read each page's <Helmet> tags.
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.jsx";
import POSTS from "./pages/blogData";

export const routes = [
  "/about", "/services", "/why", "/team", "/contact", "/blog",
  ...POSTS.map((p) => `/blog/${p.slug}`),
];

export function getHead(url) {
  const context = {};
  renderToString(
    <HelmetProvider context={context}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HelmetProvider>
  );
  const { title, meta, link } = context.helmet;
  return { title: title.toString(), meta: meta.toString(), link: link.toString() };
}
