// Eenvoudige lightbox: klik op een foto om ze groot te bekijken, pijltjes om te bladeren, Esc om te sluiten.
(function () {
  const items = Array.from(document.querySelectorAll(".gallery .item"));
  if (!items.length) return;
  let idx = 0, box, img;

  function show(i) {
    idx = (i + items.length) % items.length;
    img.src = items[idx].getAttribute("href");
  }
  function open(i) {
    box = document.createElement("div");
    box.className = "lightbox";
    box.innerHTML = '<img alt=""><button class="prev" aria-label="Vorige">&#8249;</button>' +
      '<button class="next" aria-label="Volgende">&#8250;</button><button class="close" aria-label="Sluiten">&times;</button>';
    img = box.querySelector("img");
    box.addEventListener("click", (e) => {
      if (e.target.classList.contains("prev")) { show(idx - 1); return; }
      if (e.target.classList.contains("next")) { show(idx + 1); return; }
      close();
    });
    document.body.appendChild(box);
    document.addEventListener("keydown", onKey);
    show(i);
  }
  function close() {
    if (box) box.remove();
    box = null;
    document.removeEventListener("keydown", onKey);
  }
  function onKey(e) {
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  }
  items.forEach((a, i) => a.addEventListener("click", (e) => { e.preventDefault(); open(i); }));
})();
