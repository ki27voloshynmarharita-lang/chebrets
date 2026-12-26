import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const vendorGroups = [
  { name: "react", test: /node_modules[\\/](react|react-dom|react-router|scheduler)[\\/]/ },
  { name: "data", test: /node_modules[\\/](@reduxjs|immer|redux|react-redux|reselect|zod)[\\/]/ },
];

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 5173, strictPort: true },
  build: { rolldownOptions: { output: { codeSplitting: { groups: vendorGroups } } } },
});
