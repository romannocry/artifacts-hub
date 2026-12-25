// Run from the artifact-hub folder: node make-library.mjs
import { readFileSync, writeFileSync, existsSync, copyFileSync } from "node:fs";

const read = (f) => readFileSync(f, "utf8").replace(/\r\n/g, "\n");
const save = (f, s) => {
  if (existsSync(f) && !existsSync(f + ".bak")) copyFileSync(f, f + ".bak");
  writeFileSync(f, s);
  console.log("written", f);
};
const swap = (src, find, make) => {
  if (!(typeof find === "string" ? src.includes(find) : find.test(src)))
    throw new Error("Not found in App.tsx: " + find);
  return src.replace(find, make);
};

let app = read("src/App.tsx");
app = swap(app, "export default function App() {",
  () => "export default function AppShell({ children }: { children?: ReactNode }) {");
app = swap(app, "useState } from 'react'", () => "useState, type ReactNode } from 'react'");
app = swap(app, /<main className="artifact-stage">[\s\S]*<\/main>/, () => "<main>{children}</main>");
app = swap(app, "const chooseArtifact = (artifact: Artifact) => {", (m) => m +
  "\n    const url = (artifact as Artifact & { url?: string }).url\n    if (url) window.location.href = url");
app = swap(app, '<div className="top-actions">', (m) => m +
  '<button className="icon-button" aria-label="Details" onClick={() => setRightOpen(true)}><PanelRightOpen size={17}/></button>');

const pkg = JSON.parse(read("package.json"));
delete pkg.private;
const newPkg = {
  ...pkg,
  files: ["dist"],
  exports: { ".": "./dist/index.js", "./style.css": "./dist/style.css" },
  scripts: { build: "vite build", prepare: "vite build" },
  dependencies: { "lucide-react": "^0.468.0" },
  peerDependencies: { react: ">=18", "react-dom": ">=18" },
  devDependencies: { "@vitejs/plugin-react": "^4", react: "^18.3.1", "react-dom": "^18.3.1", vite: "^6" },
};

save("src/AppShell.tsx", app);
save("src/index.ts", "import './styles.css'\nexport { default as AppShell } from './AppShell'\n");
save("src/main.tsx", `import ReactDOM from 'react-dom/client'
import AppShell from './AppShell'
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <AppShell><h1>My page</h1></AppShell>,
)
`);
save("package.json", JSON.stringify(newPkg, null, 2) + "\n");
save("vite.config.ts", `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    lib: { entry: 'src/index.ts', formats: ['es'], fileName: 'index', cssFileName: 'style' },
    rollupOptions: { external: ['react', 'react-dom', 'react/jsx-runtime', 'lucide-react'] },
  },
})
`);
