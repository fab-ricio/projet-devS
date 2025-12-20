/* scripts/hero-bg.js
 * Gère le changement d'images de fond du `.hero` avec fondu.
 * Pour changer/ajouter des images : modifier le tableau `images` ci-dessous.
 * Dépendances : aucun. Le script s'exécute quand le fichier est chargé (utiliser `defer` dans HTML).
 */

(function () {
  // Liste d'images : modifiez ce tableau pour changer/ajouter des images
  const images = ["Images/hero1.jpg", "Images/hero2.jpg", "Images/hero3.jpg"];

  const hero = document.querySelector(".hero");
  if (!hero || images.length === 0) return;

  // Préchargement
  const loaders = images.map(
    (src) =>
      new Promise((resolve) => {
        const img = new Image();
        img.src = src;
        img.onload = img.onerror = () => resolve(src);
      })
  );

  Promise.all(loaders).then(() => {
    const a = document.createElement("div");
    const b = document.createElement("div");
    a.className = "hero-bg";
    b.className = "hero-bg";
    // Insérer en premier pour que le contenu textuel apparaisse au-dessus
    hero.insertBefore(a, hero.firstChild);
    hero.insertBefore(b, hero.firstChild);

    a.style.backgroundImage = `url(${images[0]})`;
    a.classList.add("visible");

    let current = 0;
    let next = 1;
    const transitionMs = 1000; // correspond à transition CSS (en ms)
    const intervalMs = 5000; // intervalle entre changements (5s)
    let timer = setInterval(showNext, intervalMs);

    function showNext() {
      const hidden = a.classList.contains("visible") ? b : a;
      hidden.style.backgroundImage = `url(${images[next]})`;
      hidden.classList.add("visible");
      setTimeout(() => {
        const visible = a.classList.contains("visible") ? a : b;
        visible.classList.remove("visible");
        current = next;
        next = (next + 1) % images.length;
      }, transitionMs);
    }

    // Pause au survol
    hero.addEventListener("mouseenter", () => clearInterval(timer));
    hero.addEventListener("mouseleave", () => {
      timer = setInterval(showNext, intervalMs);
    });

    // Recalc if needed on resize (keeps behaviour consistent)
    window.addEventListener("resize", () => {});
  });
})();
