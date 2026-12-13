import { useEffect } from "react";
import { loja } from "./store";

export function useMotion(id: string) {
  useEffect(() => {
    const dock = document.querySelector(".dock");
    const hero = document.querySelector(".hero");
    const finish = document.querySelector(".finish");
    const update = () => {
      if (!hero || !dock || !finish) return;
      dock.classList.toggle(
        "visible",
        hero.getBoundingClientRect().bottom < 0 &&
          finish.getBoundingClientRect().top > innerHeight &&
          !Array.from(
            document.querySelectorAll(
              ".lookup .btn, .job .btn, .job summary, .visit a, .visit button",
            ),
          ).some((el) => {
            const r = el.getBoundingClientRect();
            return r.bottom > innerHeight - 98 && r.top < innerHeight;
          }),
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    let active = true;
    let reset = () => {};
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (!active) return;
        gsap.registerPlugin(ScrollTrigger);
        const mm = gsap.matchMedia();
        reset = () => mm.revert();
        mm.add("(prefers-reduced-motion:no-preference)", () => {
          if (hero) {
            const scrollTrigger = {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: true,
            };
            gsap.to(".heroPic", {
              yPercent: matchMedia("(max-width:700px)").matches ? 6 : 18,
              ease: "none",
              scrollTrigger,
            });
            gsap.to(".intro", {
              opacity: 0,
              scrollTrigger: { ...scrollTrigger, end: "70% top" },
            });
          }
          document
            .querySelectorAll(
              ".lookupHead,.collection>h2,.studio h2,.finish h2,.destination h2,.banner h2,.banner .tabs,.pair a,.mosaic button,.job,.finish .btn,.reviews blockquote",
            )
            .forEach((el) => {
              if (el.getBoundingClientRect().top < innerHeight) return;
              const mask = el.closest(".pair") || el.matches("h2");
              gsap.from(el, {
                scrollTrigger: { trigger: el, start: "top 96%", once: true },
                ...(mask
                  ? {
                      clipPath: el.matches("a")
                        ? "inset(0 100% 0 0)"
                        : "inset(0 0 100% 0)",
                    }
                  : { opacity: 0 }),
                x: el.matches(".banner .tabs")
                  ? 24
                  : el.matches(".banner h2")
                    ? -24
                    : 0,
                y: mask ? 10 : 24,
                duration: 0.8,
                ease: "power3.out",
                delay: el.matches(".pair a+a,.mosaic button:nth-child(even)")
                  ? 0.12
                  : 0,
                clearProps: "transform,opacity,clipPath",
              });
            });
          const store = document.querySelector(".unitPhoto img");
          if (store)
            gsap.from(store, {
              scale: 0.85,
              scrollTrigger: {
                trigger: store,
                start: "top bottom",
                end: "center center",
                scrub: true,
              },
            });
        });
      },
    );
    return () => {
      active = false;
      reset();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [id]);
}

export function Reviews() {
  const { nota, total, url, avaliacoes } = loja.google;
  const reviews = avaliacoes as {
    autor: string;
    texto: string;
    foto?: string;
    nota?: number;
  }[];
  if (!reviews.length || !nota || !total || !url) return null;
  return (
    <section className="wrap reviews">
      <h2>
        Quem conhece, recomenda<em>.</em>
      </h2>
      <a href={url}>
        Google · {nota} / 5 · {total} avaliações ↗
      </a>
      <div>
        {reviews.map(({ autor, texto, foto, nota }, i) => (
          <blockquote key={i}>
            {foto && (
              <img src={foto} width="48" height="48" loading="lazy" alt="" />
            )}
            <cite>{autor}</cite>
            {nota && (
              <strong aria-label={nota + " de 5"}>
                {"★".repeat(Math.min(5, Math.max(0, nota)))}
              </strong>
            )}
            <p>{texto}</p>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
