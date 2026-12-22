import Image from "next/image";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Logo, Hero } from "@/components/Hero";
import { Scroll } from "@/components/Scroll";
import { Preview, Browse, Card } from "@/components/Preview";
import { site, types, validPhone } from "@/config";
import { getRentals } from "@/services/rentals";
function Photo({ id, alt }: { id: number; alt: string }) {
  return (
    <span className="photo">
      <Image
        fill
        src={"/" + id + ".webp"}
        alt={alt}
        sizes="(max-width:760px) 92vw, 52vw"
      />
    </span>
  );
}
const places = [
  ["Beach Road", 6, "A palm-lined stretch of the coast"],
  ["Chevayur", 7, "A leafy residential lane"],
  ["Thondayad", 5, "Sunlight on an apartment balcony"],
] as const;
const steps = [
  [
    "Discover your home",
    "Choose a neighbourhood, set your budget and save homes you like.",
  ],
  [
    "Connect with Rentora",
    "Share your shortlist with us. We’ll check the details with the owners.",
  ],
  [
    "Visit and move in",
    "We’ll arrange a visit. Agree on terms and complete paperwork and payments offline.",
  ],
];
const phone = validPhone(site.phone),
  whatsapp = validPhone(site.whatsapp);
export default function Home() {
  const homes = getRentals();
  return (
    <Preview homes={homes}>
      <Scroll />
      <Hero />
      <main>
        <section id="categories">
          <h2>Explore by property type</h2>
          <div className="categories">
            {types.map((type, i) => (
              <Browse key={type} className="category" query={{ type }}>
                <Photo id={i} alt={type} />
                {type}s <ArrowUpRight />
              </Browse>
            ))}
          </div>
        </section>
        <section id="rentals">
          <div className="eyebrow">Rentora selection</div>
          <h2>Featured homes</h2>
          <p>
            Sample listings for preview. Prices and availability are
            illustrative.
          </p>
          <div className="featured">
            {homes
              .filter((p) => p.isFeatured)
              .map((p) => (
                <Card p={p} key={p.id} />
              ))}
          </div>
          <Browse>
            View all rentals <ArrowUpRight />
          </Browse>
        </section>
        <section className="story">
          <div className="local">
            <div className="eyebrow">Neighbourhoods</div>
            <h2>Discover Kozhikode</h2>
            <p>
              From the seafront to tree-lined lanes, explore homes by
              neighbourhood.
            </p>
          </div>
          <div>
            {places.map(([location, id, alt]) => (
              <Browse key={id} className="category" query={{ location }}>
                <Photo id={id} alt={alt} />
                {location} <ArrowUpRight />
              </Browse>
            ))}
          </div>
        </section>
        <section className="process">
          <div>
            <div className="eyebrow">The process</div>
            <h2>How Rentora works</h2>
          </div>
          <div className="steps">
            {steps.map(([title, text], i) => (
              <div key={title}>
                <em>0{i + 1}</em>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="split" id="about">
          <Photo id={8} alt="A sunlit dining room with teak chairs" />
          <div>
            <div className="eyebrow">About Rentora</div>
            <h2>
              Local help for
              <br />
              your next <em>move.</em>
            </h2>
            <p>
              Rentora Calicut brings rental homes across Kozhikode into one
              collection managed by our team. We speak with owners on your
              behalf, answer questions and coordinate visits so you have one
              point of contact throughout your search.
            </p>
          </div>
        </section>
        <section id="contact">
          <h2>
            Your next chapter
            <br />
            <em>starts here.</em>
          </h2>
          <div className="flex justify-center flex-wrap gap-3">
            <a href="#rentals" className="btn">
              Explore Rentals <ArrowUpRight />
            </a>
            {phone || site.email ? (
              <a
                className="btn outlineBtn"
                href={phone ? "tel:" + site.phone : "mailto:" + site.email}
              >
                Contact Rentora
              </a>
            ) : (
              <button disabled className="btn outlineBtn">
                Contact Rentora
              </button>
            )}
            {whatsapp ? (
              <a
                className="btn outlineBtn"
                href={"https://wa.me/" + site.whatsapp.slice(1)}
              >
                <MessageCircle /> WhatsApp
              </a>
            ) : (
              <button disabled className="btn outlineBtn">
                <MessageCircle /> WhatsApp
              </button>
            )}
          </div>
          {!whatsapp && !phone && !site.email && (
            <p>This is a preview. Live enquiries are not yet available.</p>
          )}
        </section>
      </main>
      <footer>
        <div>
          <Logo />
          <p>Rental homes across Kozhikode, Kerala.</p>
        </div>
        <div>
          <a href="#home">Home</a>
          <a href="#rentals">Explore Rentals</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </div>
        <div>
          {types.map((type) => (
            <Browse key={type} className="text-left" query={{ type }}>
              {type}s
            </Browse>
          ))}
        </div>
        <div>
          {phone && <a href={"tel:" + site.phone}>{site.phone}</a>}
          {site.email && <a href={"mailto:" + site.email}>{site.email}</a>}
          {site.socials.map((s) => (
            <a key={s.url} href={s.url}>
              {s.name}
            </a>
          ))}
          © {new Date().getFullYear()} Rentora Calicut
        </div>
      </footer>
    </Preview>
  );
}
