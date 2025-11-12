document.addEventListener("DOMContentLoaded", () => {
  const elems = document.querySelectorAll(".fade-in");
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.style.animationDelay = "0.05s";
          e.target.classList.remove("fade-in"); // keep it clean after animate
        }
      }),
    { threshold: 0.18 }
  );
  elems.forEach((el) => io.observe(el));
});
