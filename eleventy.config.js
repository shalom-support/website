// Configuración de Eleventy para shalomsupport.org
// Nota: este archivo NO empieza por punto, así que se sube a GitHub
// aunque el explorador no muestre archivos ocultos (lección del proyecto de Carey).
import markdownIt from "markdown-it";

export default function (eleventyConfig) {
  // --- Markdown: enlaces externos en pestaña nueva -------------------------
  const md = markdownIt({ html: true, breaks: false, linkify: true, typographer: true });
  const defaultLinkOpen =
    md.renderer.rules.link_open ||
    ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options));
  md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
    const href = tokens[idx].attrGet("href") || "";
    if (/^https?:\/\//i.test(href) && !/shalomsupport\.org/i.test(href)) {
      tokens[idx].attrSet("target", "_blank");
      tokens[idx].attrSet("rel", "noopener noreferrer");
    }
    return defaultLinkOpen(tokens, idx, options, env, self);
  };
  eleventyConfig.setLibrary("md", md);

  // Filtros para pintar Markdown escrito en campos del panel de edición
  eleventyConfig.addFilter("md", (text) => (text ? md.render(String(text)) : ""));
  eleventyConfig.addFilter("mdInline", (text) => (text ? md.renderInline(String(text)) : ""));

  // Año actual para el pie
  eleventyConfig.addShortcode("year", () => String(new Date().getFullYear()));

  // --- Archivos que se copian tal cual -------------------------------------
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/admin");
  eleventyConfig.ignores.add("src/admin/**"); // el panel se copia tal cual, sin procesar
  eleventyConfig.addPassthroughCopy({
    "src/favicon.svg": "favicon.svg",
    "src/favicon-32.png": "favicon-32.png",
    "src/apple-touch-icon-180.png": "apple-touch-icon-180.png",
  });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["md", "njk", "html"],
  };
}
