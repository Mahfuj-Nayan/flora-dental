import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "bn"],
  defaultLocale: "en",

  // Every locale is prefixed
  localePrefix: "always",
});
