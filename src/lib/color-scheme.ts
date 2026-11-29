import { createColorScheme, createLocalStorage } from "@ui-sdk/core";

/** The visitor's System / Light / Dark choice, saved in localStorage and applied to <html data-color-scheme>. */
export const colorScheme = createColorScheme({
  storage: createLocalStorage("color-scheme"),
  global: true,
});
