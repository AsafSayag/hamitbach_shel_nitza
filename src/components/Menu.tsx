"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CATEGORIES, PROMO, WA, type Product } from "@/lib/content";
import { IMAGES } from "@/lib/images";
import { Sparkle, WhatsAppIcon } from "./Icons";

// How wide a product photo is drawn, so the browser fetches a file of that size and not the 900px original.
// Follows the .grid rules in globals.css: 2 columns on phones, 3 from 700px, and from 1040px by the number of products.
function cardSizes(count: number) {
  if (count === 2) return "(min-width: 700px) 304px, 46vw";
  const desktop = count === 5 ? "210px" : count === 6 ? "350px" : "260px";
  return `(min-width: 1040px) ${desktop}, (min-width: 700px) 31vw, 46vw`;
}

function Price({ value }: { value: number }) {
  return (
    <span className="price">
      <bdi>{value}</bdi> <span className="price-cur">₪</span>
    </span>
  );
}

export default function Menu() {
  const [active, setActive] = useState(CATEGORIES[0].id);
  const [open, setOpen] = useState<Product | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const navRef = useRef<HTMLDivElement>(null);

  // מסמן בסרגל את הקטגוריה שנמצאת עכשיו על המסך
  useEffect(() => {
    const sections = CATEGORIES.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => !!el,
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // גולל את הסרגל כך שהלשונית הפעילה תמיד נראית במובייל
  useEffect(() => {
    const nav = navRef.current;
    const el = nav?.querySelector<HTMLElement>(`[data-cat="${active}"]`);
    if (!nav || !el) return;
    const target = el.offsetLeft - (nav.clientWidth - el.offsetWidth) / 2;
    nav.scrollTo({ left: target, behavior: "smooth" });
  }, [active]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <section id="menu" className="section menu">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">התפריט</p>
          <h2 className="h2">מה בא לכם היום?</h2>
          <p className="lead">
            בוחרים, לוחצים, ושולחים לי הודעה בוואטסאפ. אפשר להזמין גם באמצע השבוע.
          </p>
        </header>
      </div>

      <div className="catbar">
        <div className="catbar-scroll" ref={navRef} role="navigation" aria-label="קטגוריות התפריט">
          {CATEGORIES.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              data-cat={c.id}
              className={`cat-pill${active === c.id ? " is-active" : ""}`}
              aria-current={active === c.id ? "true" : undefined}
            >
              {c.title}
            </a>
          ))}
          <a href="#events" className="cat-pill cat-pill--events">
            <Sparkle className="cat-spark" />
            אירועים
          </a>
        </div>
      </div>

      <div className="container">
        <a className="promo" href={WA.promo} target="_blank" rel="noopener">
          <span className="promo-label">{PROMO.label}</span>
          <span className="promo-title">{PROMO.title}</span>
          <span className="promo-text">{PROMO.text}</span>
          <span className="promo-cta">
            <WhatsAppIcon className="ico" />
            להזמנת המבצע
          </span>
        </a>

        {CATEGORIES.map((cat) => (
          <div key={cat.id} id={cat.id} className="cat">
            <div className="cat-head">
              <h3 className="h3">{cat.title}</h3>
              <p>{cat.blurb}</p>
            </div>
            <ul className={`grid grid-n${cat.products.length}`}>
              {cat.products.map((p) => (
                <li key={p.id} className="card">
                  <button
                    type="button"
                    className="card-open"
                    onClick={() => setOpen(p)}
                    aria-label={`${[p.tag, p.name, p.note].filter(Boolean).join(" ")}, לפרטים נוספים`}
                  >
                    <span className="card-img">
                      <Image
                        src={IMAGES[p.image]}
                        alt={p.name}
                        width={900}
                        height={1125}
                        sizes={cardSizes(cat.products.length)}
                      />
                      {p.tag && <span className="card-tag">{p.tag}</span>}
                    </span>
                    {/* The spaces between the parts draw nothing (flex columns). They keep the words apart
                        for tools that read the button's text, so it matches the aria-label word for word. */}{" "}
                    <span className="card-body">
                      <span className="card-name">{p.name}</span>
                      {p.note && " "}
                      {p.note && <span className="card-note">{p.note}</span>}
                    </span>
                  </button>
                  <div className="card-foot">
                    <Price value={p.price} />
                    <a
                      className="card-order"
                      href={WA.product(p.name)}
                      target="_blank"
                      rel="noopener"
                      aria-label={`להזמנה בוואטסאפ: ${p.name}`}
                    >
                      <WhatsAppIcon className="ico" />
                      להזמנה
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="sheet"
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(null);
        }}
        aria-labelledby="sheet-title"
      >
        {open && (
          <div className="sheet-inner">
            <button type="button" className="sheet-close" onClick={() => setOpen(null)} aria-label="סגירה">
              ×
            </button>
            <div className="sheet-img">
              <Image
                src={IMAGES[open.image]}
                alt={open.name}
                width={900}
                height={1125}
                sizes="(min-width: 760px) 432px, 100vw"
                loading="eager"
              />
            </div>
            <div className="sheet-body">
              <h3 id="sheet-title" className="h3">
                {open.name}
              </h3>
              {open.desc && <p className="sheet-desc">{open.desc}</p>}
              {open.note && <p className="sheet-note">{open.note}</p>}
              <div className="sheet-foot">
                <Price value={open.price} />
                <a className="btn btn-primary" href={WA.product(open.name)} target="_blank" rel="noopener">
                  <WhatsAppIcon className="ico" />
                  להזמנה בוואטסאפ
                </a>
              </div>
              <p className="sheet-small">מטבח כשר · כל המוצרים בכשרות בד״ץ · איסוף מנתניה</p>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
