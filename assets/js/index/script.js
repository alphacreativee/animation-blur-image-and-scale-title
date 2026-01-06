document.addEventListener("DOMContentLoaded", () => {
  const lenis = new Lenis();
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
  gsap.registerPlugin(ScrollTrigger);

  const heroTitle = document.querySelector(".hero-title");
  const heroImage = document.querySelector(".hero-img");

  gsap.to(heroTitle, {
    scale: 2,

    scrollTrigger: {
      trigger: heroTitle,
      start: "top 30%",
      end: "bottom 10%",
      scrub: true,
      markers: true,
    },
  });

  gsap.to(heroImage, {
    scale: 1,
    filter: "blur(0px)",
    z: -100, // padding 2 bên chia đôi 100 thì mỗi bên là 50
    scrollTrigger: {
      trigger: heroImage,
      start: "top 70%",
      end: "bottom center",
      scrub: 1,
      // markers: true,
    },
  });
});
