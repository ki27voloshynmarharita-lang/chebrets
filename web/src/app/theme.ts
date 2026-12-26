import { createSlice } from "@reduxjs/toolkit";
import { z } from "zod";

export const storedThemeSchema = z.enum(["light", "dark"]).nullable();

export type Theme = z.infer<typeof storedThemeSchema>;

const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

export const isDark = (theme: Theme) => (theme ? theme === "dark" : darkQuery.matches);

const themeSlice = createSlice({
  name: "theme",
  initialState: (): Theme => null,
  reducers: {
    themeToggled: (theme): Theme => (isDark(theme) ? "light" : "dark"),
  },
});

export const { themeToggled } = themeSlice.actions;
export const themeReducer = themeSlice.reducer;

export function applyTheme(theme: Theme): void {
  if (theme) {
    document.documentElement.dataset.theme = theme;
  }
}
