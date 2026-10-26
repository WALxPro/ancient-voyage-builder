import { Link } from "@tanstack/react-router";
import { NAV } from "@/lib/site-data";
import { CurrentLines, DustMotes } from "./Atmosphere";
import { NewsletterForm } from "./NewsletterForm";
import { Facebook, Instagram, Youtube, Twitter } from "lucide-react";

const socials = [
  { Icon: Facebook, label: "Facebook", url: "https://www.facebook.com/people/The-Persistent-Preposition/61595322874462/" },

];

 const RETAILERS = [
  { name: "Amazon Kindle", short: "amazon", url: "https://www.amazon.com/DELIVERANCE-Principle-David-Leroy-Goble/dp/B0HKGSBJSN/ref=sr_1_1?crid=3QPWTBN1VI30Q&dib=eyJ2IjoiMSJ9.FzCdfFtGzdlK4sSxFKnx_YinQT1Go9olCJMf0_nFc-bGjHj071QN20LucGBJIEps.FSkNCvXN2INNt4lfd9bvzgJDmi-0Bsn2yIlMw6EScW0&dib_tag=se&keywords=the+deliverance+david+leroy&qid=1792786344&s=books&sprefix=the+deliverance+david+lero%2Cstripbooks-intl-ship%2C387&sr=1-1" },
 
] 

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-gold/25 bg-card/50">
      <div className="map-lines pointer-events-none absolute inset-0 opacity-60" />
      <CurrentLines className="pointer-events-none absolute inset-x-0 bottom-0 h-64 w-full text-teal" opacity={0.28} />
      <DustMotes count={18} />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4 md:px-8">
        <div>
          <h3 className="font-display text-xl uppercase tracking-[0.2em] text-gold-foil">Deliverance</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            The Pᵉlêyṭâh Principle  a linguistic voyage across the Great Circle Oceanic Gyre by David Leroy Goble.
          </p>
          <p className="mt-4 font-script text-lg text-parchment/80" dir="rtl">
            עַל־צֹר קִינָה
          </p>
        </div>

        <div>
          <h4 className="font-display text-xs uppercase tracking-[0.24em] text-gold">Explore</h4>
          <ul className="mt-4 space-y-2">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  className="group relative text-sm text-muted-foreground transition-colors hover:text-parchment"
                >
                  {n.label}
                  <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-gold transition-all duration-400 group-hover:w-full" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-xs uppercase tracking-[0.24em] text-gold">Buy the Book</h4>
          <ul className="mt-4 space-y-2">
            {RETAILERS.map((r) => (
              <li key={r.name}>
                <a
                  href={r.url}
                  className="text-sm text-muted-foreground transition-colors hover:text-gold"
                >
                  {r.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex gap-3">
            {socials.map(({ Icon, label, url }) => (
              <a
                key={label}
                href={url}
                aria-label={label}
                className="rounded-sm border border-gold/30 p-2 text-gold transition-all hover:scale-110 hover:bg-gold/10"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-xs uppercase tracking-[0.24em] text-gold">Ship's Log</h4>
          <p className="mt-4 text-sm text-muted-foreground">
            Occasional dispatches on the research, new findings and release news.
          </p>
          <div className="mt-4">
            <NewsletterForm compact />
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pb-8 md:px-8">
        <div className="hairline-rule" />
        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} David Leroy Goble. All rights reserved.</p>
          <p className="tracking-[0.2em] uppercase">Made by Chicagowrite</p>
        </div>
      </div>
    </footer>
  );
}
