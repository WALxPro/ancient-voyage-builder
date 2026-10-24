
import { createFileRoute } from "@tanstack/react-router";
import {
  Compass,
  Languages,
  Ship,
  ScrollText,
  Waves,
  BookOpen,
  ArrowDown,
} from "lucide-react";

import {
  PageShell,
  PageHero,
  Section,
  SectionTitle,
} from "@/components/site/PageShell";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/site/Reveal";
import { BuyButton } from "@/components/site/BuyButton";
import { ReviewsCarousel } from "@/components/site/ReviewsCarousel";
import { BOOK, RETAILERS } from "@/lib/site-data";
import cover from "@/assets/front-cover.jpg";

export const Route = createFileRoute("/about-the-book")({
  head: () => ({
    meta: [
      {
        title: "About the Book | Deliverance: The Pᵉlêyṭâh Principle",
      },
      {
        name: "description",
        content:
          "Explore the key themes of Deliverance: The Pᵉlêyṭâh Principle by David Leroy Goble, including linguistic diffusion, the ships of Tarshish, the oceanic gyre, biblical cross-references, navigation, and the remnant.",
      },
      {
        property: "og:title",
        content: "About the Book | Deliverance: The Pᵉlêyṭâh Principle",
      },
      {
        property: "og:description",
        content:
          "Explore the research, biblical passages, linguistic comparisons, and maritime theory presented in Deliverance by David Leroy Goble.",
      },
    ],
  }),
  component: AboutBookPage,
});

const themes = [
  {
    id: "linguistic-diffusion",
    Icon: Languages,
    title: "Linguistic Diffusion",
    body: "How Hebrew roots surface in Siouan, Lakota and Dakota vocabulary and place names.",
  },
  {
    id: "ships-of-tarshish",
    Icon: Ship,
    title: "Ships of Tarshish",
    body: "The Phoenician long-haul fleet, its cargo, crews and three-year voyage cycle.",
  },
  {
    id: "oceanic-gyre",
    Icon: Waves,
    title: "The Oceanic Gyre",
    body: "Havilah as a circuit of currents rather than a fixed shore, and what that makes possible.",
  },
  {
    id: "biblical-cross-references",
    Icon: ScrollText,
    title: "Biblical Cross-References",
    body: "Ezekiel, Isaiah and the lament for Tyre read alongside the geographic record.",
  },
  {
    id: "navigation-and-charts",
    Icon: Compass,
    title: "Navigation & Charts",
    body: "How ancient mariners could hold a westward course and return home again.",
  },
  {
    id: "the-remnant",
    Icon: BookOpen,
    title: "The Remnant — Pᵉlêyṭâh",
    body: "The escaped remnant, and what a scattered people carries with them.",
  },
];

const linguisticPairs = [
  { hebrew: "ʼâchûw", hebrewMeaning: "flag, meadow", hebrewRef: "H260", siouan: "achu", siouanMeaning: "to dew upon", siouanRef: "R5" },
  { hebrew: "ʼêl", hebrewMeaning: "to, at, on, in, into", hebrewRef: "H413", siouan: "el", siouanMeaning: "to, at, on, in, into", siouanRef: "N115" },
  { hebrew: "ʼîyn", hebrewMeaning: "no, not, none", hebrewRef: "H371", siouan: "in", siouanMeaning: "no, interjection of hesitancy", siouanRef: "L12" },
  { hebrew: "ʼohŏlâh", hebrewMeaning: "her own tent, Samaria", hebrewRef: "H170", siouan: "ohola", siouanMeaning: "to honor, to respect, to worship", siouanRef: "L224" },
  { hebrew: "biryâh", hebrewMeaning: "meat", hebrewRef: "H1279", siouan: "birya", siouanMeaning: "boiling", siouanRef: "L274" },
  { hebrew: "gath", hebrewMeaning: "press", hebrewRef: "H1660", siouan: "gata", siouanMeaning: "forked, pronged", siouanRef: "R54" },
  { hebrew: "dôb", hebrewMeaning: "bear, bears", hebrewRef: "H1677", siouan: "dob", siouanMeaning: "four", siouanRef: "L308" },
  { hebrew: "hâlâʼ", hebrewMeaning: "cast far off", hebrewRef: "H1972", siouan: "hala", siouanMeaning: "to come", siouanRef: "S122" },
  { hebrew: "ziw", hebrewMeaning: "brightness", hebrewRef: "H2099", siouan: "zi", siouanMeaning: "yellow", siouanRef: "S174" },
  { hebrew: "chakkâh", hebrewMeaning: "hook", hebrewRef: "H2443", siouan: "chaka", siouanMeaning: "roof of the mouth", siouanRef: "R39" },
  { hebrew: "ṭâʻâh", hebrewMeaning: "seduced", hebrewRef: "H2937", siouan: "t’a", siouanMeaning: "to die", siouanRef: "R204" },
  { hebrew: "yuṭṭâh", hebrewMeaning: "stretched out", hebrewRef: "H3194", siouan: "yuta", siouanMeaning: "to eat, eating", siouanRef: "R273" },
  { hebrew: "kâbash", hebrewMeaning: "subdue, keep under", hebrewRef: "H3533", siouan: "kabash", siouanMeaning: "to work at a difficult thing", siouanRef: "R109" },
  { hebrew: "lᵉchîy", hebrewMeaning: "cheeks", hebrewRef: "H3895", siouan: "lechi", siouanMeaning: "tongue", siouanRef: "S78" },
  { hebrew: "minnîy", hebrewMeaning: "division", hebrewRef: "H4508", siouan: "mini", siouanMeaning: "water", siouanRef: "R139" },
  { hebrew: "nᵉchîylâh", hebrewMeaning: "upon a flute", hebrewRef: "H5155", siouan: "nechi", siouanMeaning: "tongue", siouanRef: "R151" },
  { hebrew: "çam", hebrewMeaning: "sweet, spices", hebrewRef: "H5561", siouan: "sam", siouanMeaning: "more, beyond", siouanRef: "R184" },
  { hebrew: "ʻălîyâh", hebrewMeaning: "loft, ascent, chambers", hebrewRef: "H5944", siouan: "aliya", siouanMeaning: "along the edge, along the ridge", siouanRef: "N49" },
  { hebrew: "pêyâh", hebrewMeaning: "edges", hebrewRef: "H6366", siouan: "peya", siouanMeaning: "sharp", siouanRef: "L273" },
  { hebrew: "tsîyyâh", hebrewMeaning: "dry, drought", hebrewRef: "H6723", siouan: "jiya", siouanMeaning: "thin, scattered", siouanRef: "R276" },
  { hebrew: "qash", hebrewMeaning: "stubble", hebrewRef: "H7179", siouan: "qash", siouanMeaning: "even", siouanRef: "R134" },
  { hebrew: "raʻ", hebrewMeaning: "evil, wicked, wickedness", hebrewRef: "H7451", siouan: "ra", siouanMeaning: "rough, curled, bury", siouanRef: "R71" },
  { hebrew: "shîychâh", hebrewMeaning: "pit, pits", hebrewRef: "H7882", siouan: "shicha", siouanMeaning: "bad, ugly, wicked", siouanRef: "R189" },
  { hebrew: "tôwkêchâh", hebrewMeaning: "rebuke, reproved", hebrewRef: "H8433", siouan: "tokecha", siouanMeaning: "another, different", siouanRef: "R201" },
];

const shipPassages = [
  {
    text: "They have made all thy boards of fir trees of Senir: they have taken cedars from Lebanon to make masts for thee.",
    reference: "Ezekiel 27:5",
  },
  {
    text: "The inhabitants of Zidon and Arvad were thy mariners: thy wise, O Tyrus, were in thee, were thy pilots.",
    reference: "Ezekiel 27:8",
  },
  {
    text: "The ancients of Gebal and the wise thereof were in thee thy calkers: all the ships of the sea with their mariners were in thee to occupy thy merchandise.",
    reference: "Ezekiel 27:9",
  },
  {
    text: "Fine linen with broidered work from Egypt was that which thou spread forth to be thy sail; blue and purple from the isles of Elishah was that which covered thee.",
    reference: "Ezekiel 27:7",
  },
  {
    text: "Tarshish thy merchant by reason of the multitude of all riches; with silver, iron, tin, and lead, they traded in thy fairs.",
    reference: "Ezekiel 27:12",
  },
  {
    text: "Javan, Tubal, and Meshech, they thy merchants: they traded the persons of men and vessels of brass in thy market.",
    reference: "Ezekiel 27:13",
  },
];

const ophirPassages = [
  {
    text: "And they came to Ophir, and fetched from thence gold, four hundred and twenty talents, and brought it to king Solomon.",
    reference: "1 Kings 9:28",
  },
  {
    text: "And the navy also of Hiram, that brought gold from Ophir, brought in from Ophir great plenty of almug trees, and precious stones.",
    reference: "1 Kings 10:11",
  },
  {
    text: "And all king Solomon’s drinking vessels gold, and all the vessels of the house of the forest of Lebanon pure gold; none silver: it was nothing accounted of in the days of Solomon. For the king had at sea a navy of Tarshish with the navy of Hiram: once in three years came the navy of Tarshish, bringing gold, and silver, ivory, and apes, and peacocks.",
    reference: "1 Kings 10:21–22",
  },
];

const biblicalPassages = [
  {
    text: "Thy rowers have brought thee into great waters: the east wind hath broken thee in the midst of the seas.",
    reference: "Ezekiel 27:26",
  },
  {
    text: "Be thou ashamed, O Zidon: for the sea hath spoken, even the strength of the sea, saying, I travail not, nor bring forth children, neither do I nourish up young men, nor bring up virgins. As at the report concerning Egypt, so shall they be sorely pained at the report of Tyre.",
    reference: "Isaiah 23:4–5",
  },
  {
    text: "Thou breakest the ships of Tarshish with an east wind.",
    reference: "Psalm 48:7",
  },
];

const navigationPassages = [
  {
    text: "Woe to the land shadowing with wings, which beyond the rivers of Ethiopia: That sends ambassadors by the sea, even in vessels of bulrushes upon the waters, Go, ye swift messengers, to a nation scattered and peeled, to a people terrible from their beginning hitherto; a nation meted out and trodden down, whose land the rivers have spoiled! All ye inhabitants of the world, and dwellers on the earth, see ye, when he lifts up an ensign on the mountains; and when he blows a trumpet, hear ye.",
    reference: "Isaiah 18:1–3",
  },
  {
    text: "The burden of the desert of the sea. As whirlwinds in the south pass through; so it comes from the desert, from a terrible land.",
    reference: "Isaiah 21:1",
  },
];

const remnantPassages = [
  {
    text: "And it shall come to pass, whosoever shall call on the name of the LORD shall be delivered: for in mount Zion and in Jerusalem shall be deliverance, H6413, as the LORD hath said, and in the remnant whom the LORD shall call.",
    reference: "Joel 2:32",
  },
  {
    text: "But upon mount Zion shall be deliverance, H6413, and there shall be holiness; and the house of Jacob shall possess their possessions.",
    reference: "Obadiah 1:17",
  },
  {
    text: "And it shall come to pass in that day, the remnant of Israel, and such as are escaped H6413 of the house of Jacob, shall no more again stay upon him that smote them; but shall stay upon the LORD, the Holy One of Israel, in truth. The remnant shall return, the remnant of Jacob, unto the mighty God.",
    reference: "Isaiah 10:20–21",
  },
];

function ScriptureQuote({
  text,
  reference,
}: {
  text: string;
  reference: string;
}) {
  return (
    <blockquote className="border-l-2 border-gold/40 py-2 pl-5">
      <p className="text-sm leading-[1.9] text-muted-foreground md:text-base">
        {text}
      </p>
      <footer className="mt-3 font-display text-[10px] uppercase tracking-[0.2em] text-gold">
        — {reference}
      </footer>
    </blockquote>
  );
}

function ContentHeading({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="mb-8">
      <p className="font-display text-xs uppercase tracking-[0.28em] text-gold">
        {eyebrow}
      </p>
      <h3 className="mt-3 font-display text-2xl text-parchment md:text-3xl">
        {title}
      </h3>
    </div>
  );
}

function AboutBookPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="The Book"
        title="Deliverance"
        tagline={BOOK.subtitle}
      >
        <Reveal className="mt-12" delay={0.2}>
          <img
            src={cover}
            alt="Front cover of Deliverance: The Pᵉlêyṭâh Principle"
            className="mx-auto w-[240px] rounded-sm shadow-[var(--shadow-deep)] md:w-[320px]"
          />
        </Reveal>
      </PageHero>

      {/* Synopsis */}
      <Section>
        <div className="grid gap-14 md:grid-cols-[1.35fr_1fr]">
          <StaggerGroup className="space-y-5">
            <StaggerItem>
              <SectionTitle
                eyebrow="Synopsis"
                title="What This Book Argues"
              />
            </StaggerItem>

            <StaggerItem>
              <p className="text-base leading-relaxed text-muted-foreground">
                Deliverance: The Pᵉlêyṭâh Principle explores the author's
                proposed linguistic connections between Hebrew and the
                languages of the Siouan peoples, including Lakota and Dakota.
                Its starting point is a recurring preposition, “el,”
                encountered in the narratives of the Lakota holy man George
                Sword and compared with the Hebrew preposition אֵל.
              </p>
            </StaggerItem>

            <StaggerItem>
              <p className="text-base leading-relaxed text-muted-foreground">
                The book brings together word comparisons, biblical passages,
                historical interpretations, and a maritime hypothesis
                involving the ships of Tarshish and the oceanic currents
                associated with Havilah.
              </p>
            </StaggerItem>

            <StaggerItem>
              <p className="text-base leading-relaxed text-muted-foreground">
                Through these connections, the author proposes a scenario
                in which ancient voyagers reached distant shores and a
                surviving remnant carried linguistic traces into new lands.
                The following themes introduce the principal elements of
                this argument.
              </p>
            </StaggerItem>

            <StaggerItem>
              <a
                href="#key-themes"
                className="mt-4 inline-flex items-center gap-2 font-display text-xs uppercase tracking-[0.18em] text-gold transition-colors hover:text-parchment"
              >
                Explore the key themes
                <ArrowDown size={15} />
              </a>
            </StaggerItem>
          </StaggerGroup>

          <Reveal direction="left">
            <div className="parchment-grain rounded-sm border border-gold/30 bg-card/60 p-8 text-center md:sticky md:top-28">
              <p className="font-script text-3xl text-parchment" dir="rtl">
                {BOOK.hebrew}
              </p>

              <p className="mt-3 font-display text-sm uppercase tracking-[0.2em] text-gold">
                {BOOK.translit}
              </p>

              <p className="mt-1 text-sm italic text-muted-foreground">
                {BOOK.gloss}
              </p>

              <div className="hairline-rule my-6" />

              <p className="text-sm leading-relaxed text-muted-foreground">
                {BOOK.blurb}
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Theme navigation cards */}
      <Section
        className="border-y border-gold/20 bg-card/40"
        id="key-themes"
      >
        <SectionTitle
          eyebrow="Inside the Book"
          title="Key Themes"
        />

        <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {themes.map(({ id, Icon, title, body }) => (
            <StaggerItem key={id}>
              <a
                href={`#${id}`}
                className="group block h-full rounded-sm border border-gold/25 bg-background/50 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold hover:shadow-[var(--shadow-gold)]"
              >
                <Icon
                  className="text-gold transition-transform duration-300 group-hover:scale-110"
                  size={26}
                  strokeWidth={1.5}
                />

                <h3 className="mt-4 text-lg uppercase tracking-[0.1em] text-parchment">
                  {title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {body}
                </p>

                <span className="mt-5 inline-flex items-center gap-2 font-display text-[10px] uppercase tracking-[0.2em] text-gold">
                  Explore theme
                  <ArrowDown
                    size={13}
                    className="-rotate-90 transition-transform group-hover:translate-x-1"
                  />
                </span>
              </a>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      {/* 1. Linguistic Diffusion */}
      <Section id="linguistic-diffusion">
        <Reveal>
          <ContentHeading
            eyebrow="Theme One"
            title="Linguistic Diffusion"
          />

          <p className="mb-8 max-w-3xl text-base leading-[1.9] text-muted-foreground">
            The following word pairs are the best examples of linguistic
            diffusion from Hebrew roots to Siouan words that I have listed.
            Some are better matches than others, but all of them exhibit how
            meanings drift over centuries. Only the persistent preposition
            has survived change over time.
          </p>
        </Reveal>

        <div className="overflow-x-auto rounded-sm border border-gold/25">
          <table className="w-full min-w-[650px] border-collapse text-left">
            <thead>
              <tr className="border-b border-gold/30 bg-card/70">
                <th className="p-4 font-display text-xs uppercase tracking-[0.15em] text-gold">
                  Hebrew
                </th>
                <th className="p-4 font-display text-xs uppercase tracking-[0.15em] text-gold">
                  Siouan
                </th>
              </tr>
            </thead>

            <tbody>
              {linguisticPairs.map((pair, index) => (
                <tr
                  key={pair.hebrew}
                  className={`border-b border-gold/10 last:border-0 ${
                    index % 2 === 0 ? "bg-background/30" : "bg-card/30"
                  }`}
                >
                  <td className="p-4 align-top">
                    <p className="font-display text-base text-parchment">
                      {pair.hebrew}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {pair.hebrewMeaning}
                    </p>
                    <p className="mt-2 text-[10px] uppercase tracking-[0.15em] text-gold/70">
                      {pair.hebrewRef}
                    </p>
                  </td>

                  <td className="p-4 align-top">
                    <p className="font-display text-base text-parchment">
                      {pair.siouan}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {pair.siouanMeaning}
                    </p>
                    <p className="mt-2 text-[10px] uppercase tracking-[0.15em] text-gold/70">
                      {pair.siouanRef}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          Reference identifiers are reproduced from the supplied manuscript.
          The proposed linguistic connections are the author's interpretation.
        </p>
      </Section>

      {/* 2. Ships of Tarshish */}
      <Section
        className="border-y border-gold/20 bg-card/40"
        id="ships-of-tarshish"
      >
        <Reveal>
          <ContentHeading
            eyebrow="Theme Two"
            title="Ships of Tarshish"
          />

          <p className="mb-8 max-w-3xl text-base leading-[1.9] text-muted-foreground">
            The book examines the construction, crews, cargo, and voyage
            cycle associated with the ships of Tarshish through its reading
            of biblical maritime passages.
          </p>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal direction="right">
            <div className="rounded-sm border border-gold/25 bg-background/40 p-6 md:p-8">
              <h4 className="font-display text-lg text-parchment">
                The Construction of the Ships
              </h4>

              <p className="mt-4 text-sm leading-[1.9] text-muted-foreground">
                The prime secret of the builders of the ships was the
                “locked mortise and tenon joints” used by the calkers who
                assembled them. Mortises were cut lengthwise into the long
                fir boards and then tenon strips were inserted between
                planks to join them and make a permanent water-tight seal.
              </p>
            </div>
          </Reveal>

          <StaggerGroup className="space-y-6">
            {shipPassages.map((passage) => (
              <StaggerItem key={passage.reference}>
                <ScriptureQuote {...passage} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        <div className="mt-14">
          <Reveal>
            <ContentHeading
              eyebrow="The Voyage"
              title="The Three-Year Cycle"
            />

            <p className="max-w-4xl text-base leading-[1.9] text-muted-foreground">
              The amount of time for the trip to Ophir is consistent with
              the schedule of the currents of Havilah: a year to leave home
              port of Tarshish and trade for goods along the coasts of
              Ethiopia and reach the lands of Shinar and Ophir for a year of
              trading and then a year for the return voyage, again, on the
              currents of Havilah.
            </p>
          </Reveal>

          <StaggerGroup className="mt-8 space-y-6">
            {ophirPassages.map((passage) => (
              <StaggerItem key={passage.reference}>
                <ScriptureQuote {...passage} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        <Reveal className="mt-12">
          <div className="rounded-sm border border-gold/25 bg-background/40 p-6 md:p-8">
            <p className="font-display text-xs uppercase tracking-[0.2em] text-gold">
              Historical Interpretation
            </p>

            <p className="mt-4 text-sm leading-[1.9] text-muted-foreground">
              In volume one of Ages In Chaos, Velikovsky makes reference
              to the queen showing an interest in visiting the location
              from which the ships of the fleets are to depart for their
              “three-year sail to Ophir” as follows:
            </p>

            <blockquote className="mt-6 border-l-2 border-gold/50 pl-5">
              <p className="font-script text-xl leading-relaxed text-parchment md:text-2xl">
                “To all the other reasons for choosing the maritime route
                from Thebes to Palestine, this, too, may be added: the
                queen was interested in visiting the new harbor from which
                the Phoenicians and Hebrew fleets were starting their
                three-year sail to Ophir.”
              </p>

              <footer className="mt-4 text-xs uppercase tracking-[0.15em] text-gold">
                Immanuel Velikovsky, Ages in Chaos, Volume I
              </footer>
            </blockquote>
          </div>
        </Reveal>

        <Reveal className="mt-10">
          <p className="text-base leading-[1.9] text-muted-foreground">
            Though it appears that most of the ships and men are to be lost
            in “the midst of the seas” in the day of ruin, and though the
            location of where they “shall come down from their ships” is
            not specified, it seems possible that those who “shall stand
            upon the land” might well have been destined to be stranded
            on the far western shore with no means of a return voyage.
          </p>

          <div className="mt-6">
            <ScriptureQuote
              text="Thy riches, and thy fairs, thy merchandise, thy mariners, and thy pilots, thy calkers, and the occupiers of thy merchandise, and all thy men of war, that in thee, and in all thy company which in the midst of thee, shall fall into the midst of the seas in the day of thy ruin. The suburbs shall shake at the sound of the cry of thy pilots. And all that handle the oar, the mariners, all the pilots of the sea, shall come down from their ships, they shall stand upon the land;"
              reference="Ezekiel 27:27–29"
            />
          </div>
        </Reveal>
      </Section>

      {/* 3. Oceanic Gyre */}
      <Section id="oceanic-gyre">
        <Reveal>
          <ContentHeading
            eyebrow="Theme Three"
            title="The Oceanic Gyre"
          />

          <p className="text-base leading-[1.9] text-muted-foreground">
            In volume one of Ages In Chaos, Velikovsky cites “the Great
            Circle” as being “the ocean” and so, if Tyre, the city-state
            of Hiram, has become Tyrus, the world-wide empire for trade
            between the nations, then the words “situate at the entry of
            the sea” might well refer to Tarshish being the home port of
            the fleet at the edge of Havilah, the Great Circle. And thus
            the phrase “merchant for the people of many isles” could also
            refer to the many isles westward of Tarshish.
          </p>
        </Reveal>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_0.85fr]">
          <Reveal>
            <div className="rounded-sm border border-gold/25 bg-card/40 p-6 md:p-8">
              <h4 className="font-display text-lg text-parchment">
                The Current System
              </h4>

              <p className="mt-4 text-sm leading-[1.9] text-muted-foreground">
                The named oceanic currents off the coast of Africa — the
                Canary Current, the North Equatorial Current, the Antilles
                Current, the Gulf Stream, and the Portugal Current —
                together form the boundaries of the great oceanic gyre
                that rotates clockwise around a sea of weeds, the Sargasso
                Sea.
              </p>

              <p className="mt-4 text-sm leading-[1.9] text-muted-foreground">
                The gyre is bounded on the north at about forty-five
                degrees north latitude down to about ten degrees north
                latitude. The boundary of the equatorial current varies
                with the time of year. The current is strongest from the
                summer solstice to the winter solstice.
              </p>
            </div>
          </Reveal>

          <Reveal direction="left">
            <div className="rounded-sm border border-gold/25 bg-background/40 p-6 md:p-8">
              <Waves
                size={32}
                strokeWidth={1.3}
                className="text-gold"
              />

              <h4 className="mt-5 font-display text-lg text-parchment">
                Havilah as the Great Circle
              </h4>

              <p className="mt-4 text-sm leading-[1.9] text-muted-foreground">
                The winds blow from the east off the desert which would
                bring navigators westward. The gyre forms a great circle
                of currents — Havilah — around the calm of the center of
                the gyre.
              </p>

              <p className="mt-4 text-xs leading-relaxed text-gold/80">
                This identification is part of the author's proposed
                geographic interpretation.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 4. Biblical Cross-References */}
      <Section
        className="border-y border-gold/20 bg-card/40"
        id="biblical-cross-references"
      >
        <Reveal>
          <ContentHeading
            eyebrow="Theme Four"
            title="Biblical Cross-References"
          />

          <p className="mb-8 max-w-3xl text-base leading-[1.9] text-muted-foreground">
            And so, in the end, the fleet is in “great waters” and it is
            the “east wind” that causes the destruction of the ships in
            the midst of the sea.
          </p>
        </Reveal>

        <StaggerGroup className="space-y-8">
          {biblicalPassages.map((passage) => (
            <StaggerItem key={passage.reference}>
              <ScriptureQuote {...passage} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      {/* 5. Navigation & Charts */}
      <Section id="navigation-and-charts">
        <Reveal>
          <ContentHeading
            eyebrow="Theme Five"
            title="Navigation & Charts"
          />

          <p className="mb-8 text-base leading-[1.9] text-muted-foreground">
            The prophet Isaiah gives a cryptic clue as to the nature of
            the lands that lie beyond the far reaches of the currents of
            Havilah where “vessels of bulrushes” are sent “beyond the
            rivers of Ethiopia” which, on certain maps, is shown to extend
            from the shores of the Red Sea to the shores of the isles of
            Elishah.
          </p>
        </Reveal>

        <StaggerGroup className="space-y-8">
          {navigationPassages.map((passage) => (
            <StaggerItem key={passage.reference}>
              <ScriptureQuote {...passage} />
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal className="mt-10">
          <div className="rounded-sm border border-gold/25 bg-card/40 p-6 md:p-8">
            <Compass
              size={30}
              strokeWidth={1.3}
              className="text-gold"
            />

            <p className="mt-5 text-base leading-[1.9] text-muted-foreground">
              Vessels taken by the swirling vortices along the northern
              bend of the current to the east would truly be caught in a
              desert in the midst of the sea. Once caught in that morass
              of sea weed and calm there would be little chance of escape
              from the center of the gyre. The only way to avoid the trap
              would be to hug the shore and fight against the cold wall
              coming down from the north.
            </p>
          </div>
        </Reveal>
      </Section>

      {/* 6. The Remnant */}
      <Section
        className="border-y border-gold/20 bg-card/40"
        id="the-remnant"
      >
        <Reveal>
          <ContentHeading
            eyebrow="Theme Six"
            title="The Remnant — Pᵉlêyṭâh"
          />

          <p className="mb-8 max-w-3xl text-base leading-[1.9] text-muted-foreground">
            The theme of the remnant connects the biblical language of
            deliverance and escape with the book's proposed scenario of
            a scattered people carrying their language into new lands.
            The following passages reference deliverance, the remnant,
            and the return of the remnant of Jacob.
          </p>
        </Reveal>

        <StaggerGroup className="space-y-8">
          {remnantPassages.map((passage) => (
            <StaggerItem key={passage.reference}>
              <ScriptureQuote {...passage} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      {/* Retailers */}
      <Section>
        <SectionTitle
          eyebrow="Available Now"
          title="Choose Your Store"
        />

        <StaggerGroup className="flex flex-wrap justify-center gap-4">
          {RETAILERS.map((retailer) => (
            <StaggerItem key={retailer.name}>
              <a
                href={retailer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-gold/40 px-6 py-3 font-display text-xs uppercase tracking-[0.18em] text-parchment transition-all hover:scale-105 hover:border-gold hover:bg-gold/10"
              >
                {retailer.name}
              </a>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal className="mt-10 text-center" delay={0.15}>
          <BuyButton />
        </Reveal>
      </Section>

      {/* Reviews */}
      <ReviewsCarousel />
    </PageShell>
  );
}
