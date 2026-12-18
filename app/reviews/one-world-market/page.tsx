import {FieldNote} from "../../../components/FieldNote";

export const metadata = {
  alternates: { canonical: "/reviews/one-world-market" },
  title: "My Number Three, Until There Was Only One Left | BestaurantsIndy",
  description: "Sean Matthews reviews One World Market in Castleton: a Japanese grocery store with a food court running from curry to ramen — and sushi that was his third favorite in Indianapolis until Ocean World and Sakura closed. Now it is number one.",
  openGraph: {
    title: "My Number Three, Until There Was Only One Left | BestaurantsIndy",
    description: "Sean Matthews reviews One World Market in Castleton: a Japanese grocery store with a food court running from curry to ramen — and sushi that was his third favorite in Indianapolis until Ocean World and Sakura closed. Now it is number one.",
    type: "article",
    url: "/reviews/one-world-market",
    images: ["/one-world-market-tempura-shrimp-roll.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "My Number Three, Until There Was Only One Left | BestaurantsIndy",
    description: "Sean Matthews reviews One World Market in Castleton: a Japanese grocery store with a food court running from curry to ramen — and sushi that was his third favorite in Indianapolis until Ocean World and Sakura closed. Now it is number one.",
    images: ["/one-world-market-tempura-shrimp-roll.jpg"],
  },
};

export default function Page() {
  return (
    <FieldNote
      description={metadata.description}
      path={metadata.alternates.canonical}
      title="My Number Three, Until There Was Only One Left"
      category="ONE WORLD MARKET · REVIEW"
      verdict="SEAN'S VERDICT: GO"
      image="/one-world-market-tempura-shrimp-roll.jpg"
      noteTitle="Sean’s rule: the $2.75 test"
      note="Judge a sushi case by its cheapest serious item. A tuna mayo onigiri, made that day, for $2.75 — a place that bothers to do the small thing right is usually doing the big things right too."
    >
      <p className="leadArticle">
        For years, One World Market was my third favorite sushi in Indianapolis. A strong third — the kind you defend when people raise an eyebrow at a grocery store being on the list at all. But third.
      </p>

      <h2>The ranking nobody wanted to update</h2>
      <p>
        Then Ocean World closed. Then Sakura closed. Numbers one and two, gone.
      </p>
      <p>
        So this is the update I never wanted to write: One World Market is now my number one sushi place in Indianapolis. It did not get there by jumping the line. It got there by still being here — and by being good enough that the promotion is honest. Plenty of places outlast the competition and still are not worth your lunch money. This one is.
      </p>

      <h2>A grocery store with a food court, and that is the point</h2>
      <p>
        One World Market is a Japanese grocery store in Castleton, and the food court sits inside it — you order, you eat, and then you wander aisles of things you cannot buy anywhere else in this city. The food court range is the real deal: Japanese curry on one end, ramen on the other, and the sushi case doing quiet, serious work in between.
      </p>
      <p>
        And the market half holds up its end for home cooks, too: it stocks a variety of Japanese ingredients, vegetables, and fish — the real components, not approximations — so the dishes the food court makes, you can turn around and make at home.
      </p>
      <p>
        This is not a restaurant pretending to be a market, or a market with an afterthought sandwich counter. Both halves are the genuine article.
      </p>

      <h2>Start with the onigiri</h2>
      <p>
        If you have never had onigiri, it is the food Japan actually runs on: a triangle of rice pressed around a filling and wrapped in nori — the same seaweed on a sushi roll, here working as the wrapper you hold. Think of it as the sandwich of Japan, except it predates the sandwich by centuries. The filling in this one is tuna mayo — exactly what it sounds like, tuna salad’s cleaner, better-seasoned cousin.
      </p>
      <img className="articleImage" src="/one-world-market-onigiri.jpg" alt="Tuna mayo onigiri from One World Market in Indianapolis, $2.75" />
      <p>
        The package is the clever part. The nori sits in its own layer of the wrapper, away from the rice, so the seaweed stays crisp until you pull the tabs in order and fold it around the rice yourself. Thirty seconds of origami, and you get the crunch the way it was intended. The label says $2.75 and “Sell By: End of Day” — which tells you these are made to be eaten the day they are made, not to ride around in a case all week.
      </p>

      <h2>The tempura shrimp roll</h2>
      <p>
        The roll is built rice-out, the way it should be: a whole shrimp in tempura batter — light, crisp, fried to a real crunch — rolled up with the rice on the outside, finished with sesame seeds and a sauce with some sweetness to it. The tempura is the whole argument. Batter that stays crisp against warm rice is a small technical thing that a lot of full-service sushi bars get wrong, and a grocery store food court in Castleton is getting it right.
      </p>

      <h2>The verdict</h2>
      <p>
        Go. Go for the sushi, stay for the curry-versus-ramen argument you will have with yourself at the counter, and leave with a bag of groceries you did not know Indianapolis sold. Number one by survival, yes. But also number one the regular way: it is the sushi I want most in this city right now.
      </p>
      <p>
        <strong>One World Market</strong><br />
        8466 Castleton Corner Dr, Indianapolis, IN 46250 (Castleton)
      </p>
      <p>
        <a href="https://www.oneworldindy.com/" target="_blank" rel="noreferrer">Store website →</a>
      </p>
    </FieldNote>
  );
}
