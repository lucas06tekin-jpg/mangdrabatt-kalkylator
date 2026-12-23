// Lokal server: förhandsvisar docs/ som på GitHub Pages och lägger till AI-chatten (panel 5).
// Lyssnar bara på den egna datorn, så att ingen annan i nätverket kan använda chatten.

import { skapaApp } from "./src/lokalApp.js";

const PORT = process.env.PORT || 8000;

skapaApp().listen(PORT, "127.0.0.1", () => {
  console.log(`Appen körs på http://localhost:${PORT}`);
});
