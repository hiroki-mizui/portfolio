gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

ScrollSmoother.create({
    wrapper: "#smooth-wrapper",
    content: "#smooth-content",
    smooth: 1.0,
    effects: true,
    smoothTouch: 0.1
});

const waterTl = gsap.timeline({
    scrollTrigger: {
        trigger: ".water-intro",
        start: "top top",
        end: "+=2000",
        pin: true,
        scrub: 1,
        markers: false
    }
});

// 泡が少しずつ異なる距離を上昇する
waterTl.fromTo(".bubble",
    { y: 150, opacity: 0 },
    {
        y: (index) => -150 - (index % 4) * 60,
        opacity: 1,
        duration: 2,
        stagger: 0.08,
        ease: "none"
    }
);

// 泡と同時に光が左から中央へ移動する
waterTl.fromTo(".water-light",
    { x: -100, opacity: 0.4 },
    { x: 100, opacity: 1, duration: 2, ease: "none" },
    0
);

// 光の移動後、文字が消えるタイミングに合わせて光も薄くなる
waterTl.to(".water-light", {
    opacity: 0,
    duration: 1,
    ease: "none"
}, ">");

// 文字が上に移動して消える
waterTl.to(".water-content", {
    opacity: 0,
    y: -80,
    duration: 1
}, "<");

// 最後に背景と泡をフェードアウトする
waterTl.to([".water-background", ".water-bubbles"], {
    opacity: 0,
    duration: 1
});

const headings = [
    "#about-heading",
    "#skills-heading",
    "#works-heading",
    "#contact-heading"
];

headings.forEach((heading) => {
    gsap.from(heading, {
        opacity: 0,
        y: 50,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
            trigger: heading,
            start: "top 80%",
            once: true
        }
    });
});

gsap.from(".skill-card", {
    opacity: 0,
    y: 50,
    delay: 0.3,
    stagger: 0.6,
    duration: 1.5,
    ease: "power3.out",
    scrollTrigger: {
        trigger: ".skills-grid",
        start: "top 80%",
        once: true
    }
});

gsap.from(".hero-art", {
    opacity: 0,
    y: 50,
    duration: 1.5,
    ease: "power3.out",
    scrollTrigger: {
        trigger: ".hero-art",
        start: "top 80%",
        once: true
    }
});

const tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".hero",
        start: "top 80%",
        once: true
    }
});

tl.from(".hero-title", {
    opacity: 0, y: 50, duration: 1.5, ease: "power3.out"
});
tl.from(".hero-lead", {
    opacity: 0, y: 50, duration: 1.5, ease: "power3.out"
}, "-=0.4");
tl.from(".hero-description", {
    opacity: 0, y: 50, duration: 1.5, ease: "power3.out"
}, "-=0.4");
tl.from(".hero-button", {
    opacity: 0, y: 50, duration: 1.5, ease: "power3.out"
}, "-=0.4");

const heroButton = document.querySelector(".hero-button");
if (heroButton) {
    heroButton.addEventListener("mouseenter", () => {
        gsap.to(heroButton, { scale: 1.1, duration: 0.3, ease: "power2.out" });
    });
    heroButton.addEventListener("mouseleave", () => {
        gsap.to(heroButton, { scale: 1, duration: 0.3, ease: "power2.out" });
    });
}
