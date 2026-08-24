# Ancient Currents

Website Build Prompt — "Deliverance: The Pᵉlêyṭâh Principle" Author Site

Copy everything below and paste it into your website builder / AI tool (Lovable, v0.dev, Bolt.new, Cursor, or hand it straight to a developer). It's written as one complete brief so nothing gets lost in translation.

PROMPT START

Build a long-scroll, heavily animated, colorful author website for a published book. The site should feel alive — motion on nearly every section, smooth scroll-triggered reveals, parallax layers, and a rich, cinematic footer. Reference the density and liveliness of animation and color seen on sites like veronaslibrary.com, but do NOT copy its layout or theme — this site needs its own distinct visual identity built around the book's cover art and subject matter (see below). Use React + Tailwind CSS + Framer Motion (or GSAP + ScrollTrigger) as the default stack; if built in Webflow or WordPress/Elementor instead, replicate the same animation behavior with their native interaction/animation tools.

1. Book & Author Details

Title: Deliverance — The Pᵉlêyṭâh Principle

Author: David Leroy Goble

Genre/subject: Biblical-linguistic nonfiction / ancient history research — argues that Hebrew words appear diffused throughout Native American (Siouan/Lakota/Dakota) place names and language, tracing possible ancient transoceanic voyages by the "ships of Tarshish" across "Havilah, The Great Circle Oceanic Gyre."

Key flavor text (from the back cover — use as hero/book-page copy, feel free to style it like an ancient inscription):

עַל־צֹר קִינָה — qîynâh Tsôr ʿal — "for Tyrus a lamentation" A model for the ships of Tarshish to sail forth on the currents of Havilah, The Great Circle Oceanic Gyre, on a three-year round-trip voyage westward to the isles afar off.

Themes/keywords to lean on visually and in copy: ancient maps, ocean currents, compass roses, Hebrew script, Phoenician ships, Tyrian purple dye, lost civilizations, biblical archaeology, linguistic detective work, remnant/deliverance.

Assets provided: full front/back cover artwork (aged nautical-map design with gold title lettering, compass rose, ocean-current map, Hebrew inscription band), and an author headshot photo (older gentleman, warm/approachable, outdoor natural-light portrait).

Retailers to link/sell on: Amazon Kindle, Barnes & Noble, Apple Books, Kobo, Google Play Books. (Client will supply the actual URLs — use # placeholders labeled clearly so they're easy to swap.)

Footer credit line required: "Made by Chicagowrite" (small, tasteful, but visible in the footer).

2. Visual Direction

Pull the palette directly from the cover: deep charcoal/black background, aged parchment/cream and warm gold accents, sepia-brown ink tones, and a muted nautical-map blue/teal for highlights and interactive elements. Typography: an elegant serif or engraved-style display font for headings (evoking old book titling/gold foil stamping), paired with a clean, highly readable sans-serif for body text. Use subtle textures throughout — aged paper grain, parchment scroll edges, faint compass/map linework — without hurting readability or load speed. This should read as premium, museum-quality, and slightly mysterious/adventurous — not childish or generic-corporate.

3. Animation & Interaction Requirements

Hero section: animated entrance (fade/slide/typewriter on the title), a subtle looping background animation (drifting ocean current lines, a slowly rotating compass rose, or gentle particle/dust motes), and a prominent glowing/pulsing "Buy Now on Amazon" button.

Retailer logo strip: an auto-scrolling, infinite-loop horizontal carousel (marquee-style) of the five retailer logos (Amazon Kindle, Barnes & Noble, Apple Books, Kobo, Google Play Books), each logo clickable and slightly enlarging on hover, pausing the marquee on hover.

Scroll-triggered reveals on every section (fade-up, slide-in, staggered text reveal) using ScrollTrigger/Framer Motion whileInView.

The floating/animated 3D-style book mockup (cover tilting, subtle rotation or float loop) in the About the Book teaser section.

Hover micro-interactions on all buttons/cards (scale, glow, underline draw-in).

Smooth-scroll navigation and a sticky/animated header that shrinks or changes style on scroll.

Page transition animation when navigating between the 4 subpages (fade or wipe transition).

Footer: an animated, visually rich closing section — think a subtle wave/current animation, gently drifting particles, or a parallax map background — not a flat static footer.

Keep mobile performance in mind: reduce particle counts / disable heavier parallax on small screens, but preserve fade/slide reveals everywhere.

4. Site Map

Home (single long scrolling page, sections below)

About the Author

About the Book

Contact Us

FAQs

5. Home Page — Section by Section

Hero (Animated Banner)

Full-viewport-height hero using the cover art as a stylized background/side element.

Book title, author name, and the Hebrew lamentation quote as a poetic subheadline.

Primary CTA button: "Buy Now on Amazon" (large, animated, impossible to miss).

Subtle looping background animation (map lines / compass / particles).

Retailer Slider (Auto-Moving)

Continuous auto-scrolling logo carousel: Barnes & Noble, Apple Books, Kobo, Amazon Kindle, Google Play Books.

Each logo links out to its respective store page.

About the Book (Teaser)

Animated floating/rotating 3D book cover.

2–3 sentence hook about the book's premise (ancient Hebrew words hidden in Native American language, a lost transoceanic voyage).

"Buy on Amazon" button.

"Read More" button linking through to the full About the Book page.

About Us / About the Author (Teaser)

Author photo with a soft animated frame/glow entrance.

Short 2–3 sentence author intro.

Button linking through to the full About the Author page.

"The Discovery" — Animated Feature Section

A crazy/creative animated section illustrating the book's core idea: Hebrew word → Native American word connection. Consider an interactive reveal (hover or scroll-triggered) showing a Hebrew word transforming/morphing into its Lakota/Dakota counterpart, with the meaning revealed.

"The Voyage" — Animated Map/Timeline Section

An animated, illustrated version of the ocean-current map from the cover (Havilah / The Great Circle Oceanic Gyre), with an animated dotted line tracing the three-year voyage route, scroll-driven.

Reviews / Endorsements Carousel

Auto-rotating testimonial/review cards (placeholder quotes until client supplies real ones), star ratings, subtle fade/slide transitions.

Newsletter / Final CTA Section

Bold closing section with a strong visual (parchment/scroll unrolling animation or a compass spinning into place), an email signup field, and a repeated "Buy Now on Amazon" button.

Footer (Crazy/Animated)

Rich multi-column footer: quick links (Home, About the Author, About the Book, Contact, FAQs), retailer icons again, social media icons, newsletter mini-form.

Animated background detail (drifting current lines / particles / subtle parallax map).

Small credit line: "Made by Chicagowrite".

6. Subpages — Detailed Specs

About the Author

Large animated hero with the author photo (entrance animation), name, and a short tagline.

Full biography section (placeholder text block — client to supply final bio copy) with scroll-triggered paragraph reveals.

A "Why I Wrote This Book" or "The Research Journey" animated pull-quote section.

Photo gallery or timeline strip if more author photos become available (build the component even if only one image exists today).

Closing CTA back to the book / Amazon link.

About the Book

Animated hero featuring the full front cover art.

Synopsis section (placeholder copy — client to supply final book description) with the Hebrew lamentation quote styled as a pull-quote.

"Inside the Book" section highlighting key themes (linguistic diffusion, ancient voyages, biblical cross-references) as animated icon/text cards.

Retailer buttons repeated (Amazon, B&N, Apple Books, Kobo, Google Play).

Reviews section (can reuse/extend the homepage carousel with more detail).

Contact Us

Animated hero/header.

Contact form (name, email, subject, message) with animated field focus states and a satisfying success animation on submit.

Direct contact details (email/social links) and a short note on response time.

FAQs

Animated hero/header.

Accordion-style FAQ list with smooth expand/collapse animation (placeholder Q&A about the book, shipping/where to buy, format availability, etc. — client to confirm final questions).

CTA at the bottom linking back to Amazon / the book page.

7. Notes for the Builder

Every button labeled "Buy Now" or "Buy on Amazon" should be styled as the site's primary, most eye-catching CTA (consistent color/animation across the whole site).

Use # or clearly labeled placeholder links for retailer URLs, the author bio text, book synopsis, and testimonials until the client provides final copy — structure the code so swapping in real content/links is a one-line change.

Keep the whole experience cohesive: reuse the same color palette, animation timing/easing, and section-transition style everywhere so it doesn't feel like disconnected sections stitched together.

Fully responsive: the animations should degrade gracefully (fewer particles, simpler transitions) on mobile without breaking layout.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://ancient-voyage-builder.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/deaf5411-31db-46a4-bdf0-176be398c875).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
