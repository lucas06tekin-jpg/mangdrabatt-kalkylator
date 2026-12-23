// Avgör om texten i rutan får skickas. Ren funktion utan DOM-anrop, testas i chatt.test.js.
// granskad är exakt den text som anonymiserades och visades, eller null när inget är granskat.

export function nastaSteg(text, granskad) {
  if (granskad === null) return 'granska';
  return text === granskad ? 'skicka' : 'granska-igen';
}
