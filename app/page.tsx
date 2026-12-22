import Link from "next/link";
import { EmailSignup } from "../components/SiteChrome";

const cards = [
  [
    "Capri Italian Restaurant",
    "Leave the Gun, Take the Linguini and Clams",
    "Old school Italian since 1951 — white tablecloths, dark wood, a proper Caesar, and linguini and clams in white wine broth, tucked behind the Walmart off Keystone.",
    "GO",
    "capri",
    "/reviews/capri-italian-restaurant",
  ],
  [
    "One World Market",
    "My Number Three, Until There Was Only One Left",
    "A Japanese grocery store with a food court — curry to ramen — and sushi that outlasted the two places ranked above it.",
    "GO",
    "oneworld",
    "/reviews/one-world-market",
  ],
  [
    "Mama's Korean Restaurant",
    "The Best Part Is at the Bottom",
    "Dolsot bibimbap arrives sizzling. Give the rice time against the stone before you mix it.",
    "LET IT SIT",
    "mama",
    "/reviews/mamas-dolsot-bibimbap",
  ],
];

const guides = [
  ["SAKURA & OCEAN WORLD", "George, the dishes we miss, and what Indianapolis is losing.", "/say-it-dont-spray-it/sakura-ocean-world-indianapolis-sushi"],
  ["THE DOORBELL DODGE", "Dinner, jazz or a movie: put Halloween's doorbell shift somewhere else.", "/guides/escape-trick-or-treaters-indianapolis"],
  ["THANKSGIVING DINNER 2026", "Skip the cooking: review-backed picks, published holiday menus and reservation links.", "/guides/thanksgiving-dinner-indianapolis-2026"],
  ["TAKE THE VISITORS", "Where to take out-of-town guests without embarrassing Indianapolis.", "/guides/take-the-visitors"],
  ["DATE NIGHT", "Enough atmosphere—and food good enough to justify it.", "/guides/date-night"],
  ["LUNCH UNDER $20", "A proper meal without a financial planning session.", "/guides/lunch-under-20"],
  ["WORTH THE DRIVE", "Places good enough to make crossing town feel reasonable.", "/guides/worth-the-drive"],
];

export default function Home() {
  return (
    <main>
      {/* Production refresh: Sean Likes Wingies review. */}
      <header>
        <a className="logo" href="#top">
          Restaurants<span>Indy</span>
        </a>
        <nav>
          <a href="/reviews">Reviews</a>
          <a href="/photo-buffet">Photo Buffet</a>
          <a href="/field-notes">Field Notes</a>
          <a href="/guides">Guides</a>
          <a href="/neighborhoods">Neighborhoods</a>
          <a href="/out-of-sight-not-out-of-mind">Out of Sight, Not Out of Mind</a>
          <a href="/say-it-dont-spray-it">Say It, Don&apos;t Spray It</a>
          <a href="/about">About Sean</a>
        </nav>
        <details className="mobileMenu">
          <summary>
            <span aria-hidden="true">≡</span>Menu
          </summary>
          <div className="mobileMenuPanel">
            <a href="/reviews">Reviews</a>
            <a href="/photo-buffet">Photo Buffet</a>
            <a href="/field-notes">Field Notes</a>
            <a href="/guides">Guides</a>
            <a href="/neighborhoods">Neighborhoods</a>
            <a href="/out-of-sight-not-out-of-mind">Out of Sight, Not Out of Mind</a>
            <a href="/say-it-dont-spray-it">Say It, Don&apos;t Spray It</a>
            <a href="/about">About Sean</a>
          </div>
        </details>
        <a
          className="ig"
          href="https://www.instagram.com/bestaurantsindy/"
          target="_blank"
          rel="noreferrer"
        >
          @bestaurantsindy
        </a>
      </header>

      <section className="hero" id="top">
        <div className="heroCopy">
          <p className="eyebrow">INDIANAPOLIS, ORDERED</p>
          <h1>
            Restaurants worth <em>leaving the house</em> for.
          </h1>
          <p className="deck">
            What to order. What it costs. Whether it is worth driving across
            town. No vague praise. No directory of every place with a fryer.
          </p>
          <div className="actions">
            <a className="button red" href="#latest">
              Find your next meal
            </a>
            <a className="under" href="#sean">
              Meet Sean ↘
            </a>
          </div>
        </div>
        <a
          className="heroImg"
          href="/reviews/capri-italian-restaurant"
          style={{
            backgroundImage: "url(/capri-linguini-del-mare.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundColor: "transparent",
          }}
          role="img"
          aria-label="Linguini del Mare at Capri Italian Restaurant"
        >
          <div className="stamp">
            <small>SEAN SAYS</small>
            <b>GO.</b>
          </div>
          <div className="caption">
            <small>THE CURRENT OBSESSION</small>
            <strong>Capri Italian Restaurant</strong>
          </div>
        </a>
      </section>

      <div className="ticker">
        <span>WHAT TO ORDER</span>
        <b>•</b>
        <span>WHAT TO SKIP</span>
        <b>•</b>
        <span>WHAT IT COSTS</span>
        <b>•</b>
        <span>WORTH THE DRIVE?</span>
      </div>

      <section className="doorbellHome" aria-labelledby="doorbell-home-title">
        <div>
          <span>HALLOWEEN · OCTOBER 31</span>
          <h2 id="doorbell-home-title">The Doorbell Dodge.</h2>
          <p>
            Five places to trade candy duty for dinner, jazz or a movie. Pick
            your escape.
          </p>
        </div>
        <Link href="/guides/escape-trick-or-treaters-indianapolis">
          Make an evening of it →
        </Link>
      </section>

      <section className="thanksgivingHome" aria-labelledby="thanksgiving-home-title">
        <div>
          <p className="eyebrow">NOVEMBER 26 · THE HOLIDAY TABLE</p>
          <h2 id="thanksgiving-home-title">
            Thanksgiving dinner. Somebody else’s kitchen.
          </h2>
          <p>
            Compare Indianapolis restaurants using Yelp, diner reviews and
            published 2026 menus. Know the price—and what still needs
            checking—before you reserve.
          </p>
        </div>
        <Link
          className="button red"
          href="/guides/thanksgiving-dinner-indianapolis-2026"
        >
          Read the guide →
        </Link>
      </section>

      <section className="section" id="latest">
        <div className="heading">
          <div>
            <p className="eyebrow">LATEST INTELLIGENCE</p>
            <h2>Eat better this week.</h2>
          </div>
          <p>Three opinions. Zero committee meetings.</p>
        </div>
        <div className="cards">
          {cards.map(([kicker, title, copy, verdict, img, href]) => (
            <article key={title}>
              <div
                className={`cardImg ${img}`}
                style={
                  img === "sushi"
                    ? {
                        backgroundImage: "url(/blue-sushi-rolls.jpg)",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundColor: "transparent",
                      }
                    : img === "oneworld"
                    ? {
                        backgroundImage:
                          "url(/one-world-market-tempura-shrimp-roll.jpg)",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundColor: "transparent",
                      }
                    : img === "capri"
                    ? {
                        backgroundImage: "url(/capri-linguini-del-mare.jpg)",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundColor: "transparent",
                      }
                    : img === "fatdans"
                    ? {
                        backgroundImage: "url(/fat-dans-wingies.jpeg)",
                        backgroundSize: "cover",
                        backgroundPosition: "center 47%",
                        backgroundColor: "transparent",
                      }
                    : img === "wing"
                    ? {
                        backgroundImage: "url(/colonel-crying.webp)",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundColor: "transparent",
                      }
                    : img === "mama"
                    ? {
                        backgroundImage: "url(/mamas-dolsot-bibimbap.jpg)",
                        backgroundSize: "cover",
                        backgroundPosition: "center 58%",
                        backgroundColor: "transparent",
                      }
                    : undefined
                }
                role="img"
                aria-label={title}
              >
                <span>{verdict}</span>
              </div>
              <div className="cardCopy">
                <p className="kicker">{kicker}</p>
                <h3>{title}</h3>
                <p>{copy}</p>
                <a href={href}>Read Sean&apos;s take →</a>
              </div>
            </article>
          ))}
        </div>
        <p className="note">
          Launch stories are being prepared from Sean&apos;s original visits.
          Restaurant names, prices, and current details will appear only
          after verification.
        </p>
      </section>

      <section className="fieldNotesHomeSection">
        <div className="fieldNotesIntro">
          <p className="eyebrow">FIELD NOTES</p>
          <h2>The small plates of Indianapolis-area food.</h2>
          <p>
            Quick finds, local oddities, old favorites, and memorable
            bites—kept separate from full restaurant reviews.
          </p>
          <a className="button red" href="/field-notes">
            Explore Field Notes
          </a>
        </div>
        <a className="fieldNotesFeature" href="/field-notes/crunch-coat-cone">
          <img
            src="/jimmies-crunch-coat.jpg"
            alt="Crunch Coat cone at Jimmies Dairy Bar in Pendleton"
          />
          <div>
            <span>PENDLETON · ICE CREAM</span>
            <h3>The Nostalgic Crunch Coat Cone</h3>
            <p>
              Vanilla soft serve buried under sweet golden crunch and rainbow
              sprinkles at Jimmies Dairy Bar.
            </p>
            <b>Read the Field Note →</b>
          </div>
        </a>
      </section>

      <section className="awayHome section">
        <div className="awayIntro">
          <p className="eyebrow">OUT OF SIGHT, NOT OUT OF MIND</p>
          <h2>Good food does not stop at the state line.</h2>
          <p>
            Memorable meals from other cities—the places and plates still
            worth thinking about after the trip home.
          </p>
          <a className="button red" href="/out-of-sight-not-out-of-mind">
            Explore Beyond Indy
          </a>
        </div>
        <a
          className="awayFeature"
          href="/out-of-sight-not-out-of-mind/princes-hot-chicken"
        >
          <img
            src="/princes-hot-chicken.jpeg"
            alt="Prince's hot chicken on white bread with pickles in Nashville"
          />
          <div>
            <span>NASHVILLE · HOT CHICKEN</span>
            <h3>The Best Nashville Hot Chicken Is from Nashville</h3>
            <p>
              Prince's did not chase the hot-chicken trend. It started it.
            </p>
            <b>Read the story →</b>
          </div>
        </a>
      </section>

      <section className="sayHome section" id="say-it-dont-spray-it">
        <div className="sayIntro">
          <p className="eyebrow">SAY IT, DON&apos;T SPRAY IT</p>
          <h2>Strong opinions. Minimal table cleanup.</h2>
          <p>
            Sean on Indianapolis food culture, restaurant trends, pricing,
            service, and the dining ideas this city is still missing.
          </p>
          <a className="button red" href="/say-it-dont-spray-it">
            Read the Opinions
          </a>
        </div>
        <a
          className="sayFeature"
          href="/say-it-dont-spray-it/the-server-who-doesnt-eat-sushi"
        >
          <div>
            <span>THE LATEST OPINION · SERVICE</span>
            <h3>The Server Who Doesn’t Eat Sushi</h3>
            <p>
              At Blue Sushi Sake Grill, my server told me she doesn’t eat
              sushi. If you don’t eat the food, you shouldn’t serve the food.
            </p>
            <b>Read Sean&apos;s take →</b>
          </div>
        </a>
      </section>

      <section className="guides section" id="guides">
        <div>
          <p className="eyebrow gold">DECIDE FASTER</p>
          <h2>
            Tell me the occasion.
            <br />
            I&apos;ll tell you where to eat.
          </h2>
          <p className="intro">
            Useful lists built around an actual decision—not forty restaurants
            thrown onto a page for search traffic.
          </p>
        </div>
        <div className="guideList">
          {guides.map(([title, copy, href], i) => (
            <a href={href} key={title}>
              <span>0{i + 1}</span>
              <div>
                <strong>{title}</strong>
                <p>{copy}</p>
              </div>
              <b>↗</b>
            </a>
          ))}
        </div>
      </section>

      <section className="section" id="hoods">
        <p className="eyebrow">BROWSE BY NEIGHBORHOOD</p>
        <div className="heading">
          <h2>Start close. Drive farther if it earns it.</h2>
        </div>
        <div className="hoods">
          {[
            ["Downtown", "St. Elmo · Commission Row · Hinata", "/neighborhoods/downtown"],
            ["Mass Ave", "Bakersfield · The Eagle · Bodhi", "/neighborhoods/mass-ave"],
            ["Fountain Square", "Bluebeard nearby · Geraldine's · Kuma's", "/neighborhoods/fountain-square"],
            ["Broad Ripple", "Ambrosia · Petite Chou · Canal Bistro", "/neighborhoods/broad-ripple"],
            ["Northside", "Delicia · Northside Social · Late Harvest", "/neighborhoods/northside"],
            ["Beyond Indy", "Food worth crossing the state line for", "/out-of-sight-not-out-of-mind"],
          ].map(([name, preview, destination]) => (
            <a href={destination} key={name}>
              <strong>{name}</strong>
              <small>{preview}</small>
              <span>See the picks →</span>
            </a>
          ))}
        </div>
      </section>

      <section className="sean" id="sean">
        <div
          className="portrait"
          role="img"
          aria-label="Painted portrait of Sean Matthews in an Indiana University cap and sunglasses"
        />
        <div className="seanCopy">
          <p className="eyebrow">THE VOICE BEHIND THE VERDICT</p>
          <h2>Meet Sean Matthews.</h2>
          <p className="lead">
            Local appetite. Strong opinions. No interest in pretending every
            meal changed his life.
          </p>
          <p>
            Sean grew up on the north side of Indianapolis, graduated from
            Indiana University in a subject he no longer discusses, and
            maintains that one of the best meals of his life came from a gas
            station in southern Indiana.
          </p>
          <p>
            He tells you what he ordered, what he would order again, and
            whether the trip and the bill were justified.
          </p>
          <div className="seanSignature">
            <span>LOCAL SINCE FOURTH GRADE</span>
            <span>14 COUNTRIES</span>
            <span>ONE TRIVIA-NIGHT BAN</span>
          </div>
          <a
            className="button red"
            href="https://www.instagram.com/bestaurantsindy/"
            target="_blank"
            rel="noreferrer"
          >
            Follow Sean on Instagram
          </a>
        </div>
      </section>

      <section className="section" aria-labelledby="partnership-title">
        <div className="heading">
          <div>
            <p className="eyebrow">LOCAL PARTNERSHIPS</p>
            <h2 id="partnership-title">Work with RestaurantsIndy.</h2>
          </div>
          <p>
            Discuss a clearly labeled sponsorship or newsletter placement.
            Editorial reviews stay independent, with placement and pricing
            agreed before publication.
          </p>
        </div>
        <a
          className="button red"
          href="https://www.instagram.com/bestaurantsindy/"
          target="_blank"
          rel="noopener noreferrer"
          data-revenue-link="sponsorship_inquiry"
        >
          Discuss a sponsorship on Instagram
        </a>
      </section>

      <section className="section" aria-labelledby="food-reading-title">
        <div className="heading">
          <div>
            <p className="eyebrow">KEEP FOLLOWING YOUR APPETITE</p>
            <h2 id="food-reading-title">Choose dinner. Then explore the food.</h2>
          </div>
          <p>
            Find a local table, read the story behind a dish, or browse
            kitchen tools on our sister food site.
          </p>
        </div>
        <div className="guideList">
          <a href="/guides/date-night">
            <div>
              <strong>Plan an Indianapolis date night</strong>
              <p>Start with the occasion.</p>
            </div>
            <b>↗</b>
          </a>
          <a href="/guides/lunch-under-20">
            <div>
              <strong>Find lunch under $20</strong>
              <p>Browse the budget-minded guide.</p>
            </div>
            <b>↗</b>
          </a>
          <a href="https://dontbehangry.com/tell-me-about-porterhouse-steak.html">
            <div>
              <strong>Understand the porterhouse</strong>
              <p>Explore the cut before your next steak dinner.</p>
            </div>
            <b>↗</b>
          </a>
          <a
            href="https://dontbehangry.com/shop.html"
            data-revenue-link="sister_site_shop"
          >
            <div>
              <strong>Browse kitchen tools and cookbooks</strong>
              <p>Product selections at Don&apos;t Be Hangry.</p>
            </div>
            <b>↗</b>
          </a>
        </div>
        <p className="note">
          Don&apos;t Be Hangry is part of our publishing portfolio. Its
          shopping pages contain disclosed affiliate links, which may earn us
          a commission.
        </p>
      </section>

      <EmailSignup />

      <footer>
        <Link className="logo" href="/">
          Restaurants<span>Indy</span>
        </Link>
        <p>Indianapolis restaurants worth leaving the house for.</p>
        <div>
          <a href="/reviews">Reviews</a>
          <a href="/photo-buffet">Photo Buffet</a>
          <a href="/field-notes">Field Notes</a>
          <a href="/say-it-dont-spray-it">Say It, Don&apos;t Spray It</a>
          <a href="/guides">Guides</a>
          <a href="/about">About</a>
          <a href="/editorial-policy">Editorial policy</a>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/affiliate-disclosure">Affiliate disclosure</a>
          <a href="/cookie-policy">Cookie policy</a>
        </div>
        <small>
          © 2026 RestaurantsIndy · Owned and operated by MATTPOM Digital
          Ventures LLC. Opinions are Sean&apos;s. Sponsored or hosted meals
          are labeled plainly.
        </small>
      </footer>
    </main>
  );
}

export const metadata = { alternates: { canonical: "/" } };
