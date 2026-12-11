import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Адреса в стиле Tilda: /preparaty/ и /<slug>/.
// Редиректы со старых /shop/<slug>/ — в public/.htaccess.
export default defineConfig({
  site: "https://test.drkotlyarov.ru",
  output: "static",
  trailingSlash: "always",
  integrations: [
    sitemap({
      // Тестовая версия закрыта от индексации, поэтому карта сайта не нужна
      // до официального запуска. Включим при переезде на drkotlyarov.ru.
      filter: () => false,
    }),
  ],
});
