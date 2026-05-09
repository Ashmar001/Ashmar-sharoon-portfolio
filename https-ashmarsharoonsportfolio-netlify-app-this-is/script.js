const glow = document.querySelector(".cursor-glow");
const marqueeTrack = document.querySelector(".marquee-track");
const softTrack = document.querySelector(".soft-track");
const contactModal = document.querySelector(".contact-modal");
const contactOpenButtons = document.querySelectorAll("[data-contact-open]");
const contactCloseButtons = document.querySelectorAll("[data-contact-close]");

window.addEventListener("pointermove", (event) => {
  if (!glow) return;
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
});

[marqueeTrack, softTrack].forEach((track) => {
  if (track) track.innerHTML += track.innerHTML;
});

const openContactModal = () => {
  if (!contactModal) return;
  contactModal.classList.add("is-open");
  contactModal.setAttribute("aria-hidden", "false");
};

const closeContactModal = () => {
  if (!contactModal) return;
  contactModal.classList.remove("is-open");
  contactModal.setAttribute("aria-hidden", "true");
};

contactOpenButtons.forEach((button) => {
  button.addEventListener("click", openContactModal);
});

contactCloseButtons.forEach((button) => {
  button.addEventListener("click", closeContactModal);
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeContactModal();
});

const hasGsap = typeof window.gsap !== "undefined";

if (hasGsap) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.to(".marquee-track", {
    xPercent: -50,
    duration: 18,
    ease: "none",
    repeat: -1,
  });

  gsap.to(".soft-track", {
    xPercent: -50,
    duration: 24,
    ease: "none",
    repeat: -1,
  });

  gsap.to(".portrait-stage img", {
    y: -18,
    scale: 1.035,
    duration: 5.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  gsap.to(".orbit-one", {
    rotate: 360,
    duration: 28,
    repeat: -1,
    ease: "none",
  });

  gsap.to(".orbit-two", {
    rotate: -360,
    duration: 34,
    repeat: -1,
    ease: "none",
  });

  gsap.utils.toArray(".reveal").forEach((element) => {
    gsap.fromTo(
      element,
      { y: 42, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: element,
          start: "top 86%",
        },
      }
    );
  });

  gsap.utils.toArray(".panel").forEach((panel) => {
    gsap.fromTo(
      panel,
      { backgroundPosition: "50% 0%" },
      {
        backgroundPosition: "50% 100%",
        ease: "none",
        scrollTrigger: {
          trigger: panel,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );
  });
} else {
  document.querySelectorAll(".reveal").forEach((element) => {
    element.style.opacity = "1";
  });
}
