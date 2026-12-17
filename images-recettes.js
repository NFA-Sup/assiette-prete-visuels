/* Correspondance exacte avec les clés du fichier Assiette Prête. */
const RECIPE_IMAGES = {
  "r1": "images/webp/r1.webp",
  "r2": "images/webp/r2.webp",
  "r3": "images/webp/r3.webp",
  "shak": "images/webp/shak.webp",
  "carbo": "images/webp/carbo.webp",
  "gratin": "images/webp/gratin.webp",
  "curry": "images/webp/curry.webp",
  "fondants": "images/webp/fondants.webp",
  "pdj": "images/webp/pdj.webp",
  "brunch": "images/webp/brunch.webp",
  "boite": "images/webp/boite.webp",
  "col": "images/webp/col.webp",
  "boiteG": "images/webp/gratin.webp"
};

function recipeImageFor(slot) {
  const key = slot.main ? slot.r : (slot.id === "boite" && slot.n === "2e portion du gratin" ? "boiteG" : slot.id);
  return RECIPE_IMAGES[key] || null;
}
