"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  House,
  IndianRupee,
  ChevronDown,
  Search,
  Heart,
  Menu,
  X,
} from "lucide-react";

import { site, locations, types, money } from "@/config";
import { usePreview } from "./Preview";
export function Logo() {
  return (
    <a href="#home" className="logo">
      <svg aria-hidden="true" viewBox="0 0 44 44">
        <path d="M3 39V16L19 5l16 11v23H24V21l-5-4-5 4v18H3ZM19 5v12M35 16l6 4v19h-6" />
      </svg>
      <span>
        {site.brand}
        <b>.</b>
        <small>{site.city}</small>
      </span>
    </a>
  );
}
const links = [
  ["Home", "home"],
  ["Explore Rentals", "rentals"],
  ["About Us", "about"],
  ["Contact", "contact"],
];
export function Hero() {
  const { open, saved } = usePreview();
  const [solid, setSolid] = useState(false);
  const [slide, setSlide] = useState(0);

  const [active, setActive] = useState("home");
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    function update() {
      setSolid(scrollY > 40);
      const current = links
        .filter(
          ([, id]) =>
            (document.getElementById(id)?.getBoundingClientRect().top ??
              Infinity) <= 140,
        )
        .at(-1);
      setActive(
        window.innerHeight + scrollY >=
          document.documentElement.scrollHeight - 3
          ? "contact"
          : current?.[1] || "home",
      );
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const nav = links.map(([label, id]) => (
    <a
      aria-current={active === id ? "location" : undefined}
      key={id}
      href={"#" + id}
      onClick={() => menu.current?.close()}
    >
      {label}
    </a>
  ));

  return (
    <>
      <header className={solid ? "solid" : ""}>
        <Logo />
        <nav>{nav}</nav>
        <div className="flex items-center gap-5">
          <button
            aria-label={"Saved homes, " + saved.length}
            onClick={() => open({ saved: true })}
          >
            <Heart fill={saved.length ? "currentColor" : "none"} />
          </button>
          <a className="btn" href="#contact">
            Get in touch <ArrowUpRight />
          </a>
          <button
            className="mobile"
            aria-haspopup="dialog"
            aria-label="Open menu"
            onClick={() => menu.current?.showModal()}
          >
            <Menu />
          </button>
        </div>
      </header>
      <dialog className="menu" ref={menu} aria-label="Navigation">
        <button aria-label="Close menu" onClick={() => menu.current?.close()}>
          <X />
        </button>
        {nav}
      </dialog>
      <section id="home" aria-labelledby="hero-heading" className="hero">
        <div className="intro">
          <div className="eyebrow">Kozhikode, Kerala</div>
          <h1 id="hero-heading">
            <span>A place to</span> <span>feel at home.</span>
          </h1>
          <p>
            Discover thoughtfully selected rental homes and apartments across
            Kozhikode.
          </p>
          <a className="btn" href="#rentals">
            Explore Rentals <ArrowRight />
          </a>
        </div>
        <div className="gallery">
          <div className="scene">
            <Image
              key={slide}
              preload={slide === 0}
              loading={slide ? "eager" : undefined}
              fill
              sizes="(max-width:760px) 95vw, 52vw"
              src={["/living.webp", "/2.webp", "/hero.webp"][slide]}
              alt={
                [
                  "A sunlit living room with warm wood and linen",
                  "Garden villa with a pool",
                  "A villa framed by palms at dusk",
                ][slide]
              }
            />
          </div>
          <div className="controls">
            <span aria-live="polite">
              0{slide + 1} <i /> 03
            </span>
            <button
              aria-label="Previous image"
              onClick={() => setSlide((slide + 2) % 3)}
            >
              <ArrowLeft />
            </button>
            <button
              aria-label="Next image"
              onClick={() => setSlide((slide + 1) % 3)}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
        <form
          role="search"
          aria-label="Find a rental home"
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            open({
              location: String(data.get("Location")),
              type: String(data.get("Property type")),
              budget: Number(data.get("Monthly budget")),
            });
          }}
        >
          {[
            {
              label: "Location",
              Icon: MapPin,
              options: locations,
              placeholder: "All locations",
            },
            {
              label: "Property type",
              Icon: House,
              options: types,
              placeholder: "All types",
            },
            {
              label: "Monthly budget",
              Icon: IndianRupee,
              options: [15000, 20000, 25000, 30000, 40000, 50000],
              placeholder: "Any budget",
            },
          ].map(({ label, Icon, options, placeholder }) => (
            <label key={label}>
              <Icon />
              <span>
                {label}
                <select name={label} aria-label={label}>
                  <option value="">{placeholder}</option>
                  {options.map((v) => (
                    <option value={v} key={v}>
                      {typeof v === "number" ? "Up to " + money(v) : v}
                    </option>
                  ))}
                </select>
              </span>
              <ChevronDown size={16} />
            </label>
          ))}
          <button className="btn">
            <Search /> Search
          </button>
        </form>
      </section>
    </>
  );
}
