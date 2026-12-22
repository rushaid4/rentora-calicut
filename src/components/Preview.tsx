"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Heart,
  X,
  BedDouble,
  Bath,
  Maximize2,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import type { Property } from "@/data/properties";
import { money } from "@/config";
type Query = {
  location?: string;
  type?: string;
  budget?: number;
  saved?: boolean;
  detail?: Property;
};
const Context = createContext<{
  open: (q: Query) => void;
  saved: string[];
  toggle: (id: string) => void;
}>({ open: () => {}, saved: [], toggle: () => {} });
export const usePreview = () => useContext(Context);
export function Browse({
  children,
  query = {},
  className = "btn",
}: {
  children: React.ReactNode;
  query?: Query;
  className?: string;
}) {
  const { open } = usePreview();
  return (
    <button className={className} onClick={() => open(query)}>
      {children}
    </button>
  );
}
export function Card({
  p,
  expanded = false,
}: {
  p: Property;
  expanded?: boolean;
}) {
  const { saved, toggle, open } = usePreview();
  const liked = saved.includes(p.id);
  return (
    <article data-home={p.id}>
      <div className="photo">
        <Image
          fill
          sizes={
            expanded
              ? "(max-width:980px) 90vw, 920px"
              : "(max-width:760px) 95vw, 48vw"
          }
          src={p.images[0]}
          alt={p.title + " illustration"}
        />
        <motion.button
          whileTap={{ scale: 0.8 }}
          className="circle save"
          aria-label={"Save " + p.title}
          aria-pressed={liked}
          onClick={() => toggle(p.id)}
        >
          <Heart fill={liked ? "currentColor" : "none"} />
        </motion.button>
      </div>
      <div className="listing">
        <div>
          <h3>
            {expanded ? (
              p.title
            ) : (
              <button onClick={() => open({ detail: p })}>
                {p.title} <ArrowUpRight />
              </button>
            )}
          </h3>
          <p>
            {p.location} · {p.propertyType}
          </p>
        </div>
        <div className="price">
          <strong>{money(p.monthlyRent)}</strong> / month
        </div>
      </div>
      <div className="specs flex flex-wrap gap-3">
        <span>
          <BedDouble /> {p.bedrooms} {p.bedrooms === 1 ? "bed" : "beds"}
        </span>
        <span>
          <Bath /> {p.bathrooms} {p.bathrooms === 1 ? "bath" : "baths"}
        </span>
        <span>
          <Maximize2 /> {p.builtUpArea} ft²
        </span>
      </div>
      <div className="status">
        <span>{p.furnishingStatus}</span>
        <small>Demo · {p.availabilityStatus}</small>
      </div>
      {expanded && (
        <p>
          {p.description} Deposit {money(p.securityDeposit)} ·{" "}
          {p.amenities.join(" · ")} · {p.referenceId}
        </p>
      )}
    </article>
  );
}
export function Preview({
  homes,
  children,
}: {
  homes: Property[];
  children: React.ReactNode;
}) {
  const [saved, setSaved] = useState<string[]>([]);
  const [query, setQuery] = useState<Query>();
  const [previous, setPrevious] = useState<Query>();
  const lastResult = useRef<string | undefined>(undefined);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    function restoreSaved() {
      try {
        const ids: unknown = JSON.parse(
          localStorage.getItem("rentora-saved") || "[]",
        );
        if (Array.isArray(ids))
          setSaved(homes.filter((p) => ids.includes(p.id)).map((p) => p.id));
      } catch {}
    }
    const frame = requestAnimationFrame(restoreSaved);
    window.addEventListener("storage", restoreSaved);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("storage", restoreSaved);
    };
  }, [homes]);
  function toggle(id: string) {
    const next = saved.includes(id)
      ? saved.filter((v) => v !== id)
      : [...saved, id];
    setSaved(next);
    try {
      localStorage.setItem("rentora-saved", JSON.stringify(next));
    } catch {}
  }
  function open(q: Query) {
    if (q.detail && dialog.current?.open) lastResult.current = q.detail.id;
    setPrevious(q.detail ? query : undefined);
    setQuery(q);
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
    dialog.current?.querySelector("button")?.focus();
  }
  const results = query
    ? homes.filter(
        (p) =>
          (!query.location || p.location === query.location) &&
          (!query.type || p.propertyType === query.type) &&
          (!query.budget || p.monthlyRent <= query.budget) &&
          (!query.saved || saved.includes(p.id)),
      )
    : [];
  return (
    <MotionConfig reducedMotion="user">
      <Context.Provider value={{ saved, toggle, open }}>
        {children}
        <dialog
          ref={dialog}
          onClose={() => setQuery(undefined)}
          aria-label="Rental preview"
        >
          <div className="dialogBar">
            <button
              className="circle"
              aria-label="Close preview"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
            {previous && (
              <button
                onClick={() => {
                  const id = lastResult.current;
                  open(previous);
                  requestAnimationFrame(() => {
                    const link = Array.from(
                      dialog.current?.querySelectorAll("article") ?? [],
                    )
                      .find((el) => el.dataset.home === id)
                      ?.querySelector("h3 button");
                    if (link instanceof HTMLElement) {
                      link.focus({ preventScroll: true });
                      link
                        .closest("article")
                        ?.scrollIntoView({
                          block: "center",
                          behavior: "instant",
                        });
                    }
                  });
                }}
              >
                ← Back to results
              </button>
            )}
          </div>
          {query?.detail ? (
            <Card p={query.detail} expanded />
          ) : (
            <>
              <h2>
                {query?.saved ? "Saved homes" : "Rental preview"} (
                {results.length})
              </h2>
              <p>
                {[
                  query?.location,
                  query?.type,
                  query?.budget ? "Up to " + money(query.budget) : "",
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              {!results.length && (
                <p>
                  {query?.saved
                    ? "Save a home using the heart button."
                    : "No sample homes match these filters."}{" "}
                  <button className="underline" onClick={() => open({})}>
                    See all samples
                  </button>
                </p>
              )}
            </>
          )}
          <p className="my-5">
            These sample homes, prices and availability are for demonstration
            only.
          </p>
          {!query?.detail && (
            <div className="results">
              {results.map((p) => (
                <Card key={p.id} p={p} />
              ))}
            </div>
          )}
        </dialog>
      </Context.Provider>
    </MotionConfig>
  );
}
