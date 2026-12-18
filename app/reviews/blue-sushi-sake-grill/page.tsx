import {FieldNote} from "../../../components/FieldNote";

export const metadata = {
  alternates: { canonical: "/reviews/blue-sushi-sake-grill" },
  title: "A Great Meal, With One Ghost at the Table | BestaurantsIndy",
  description: "Sean Matthews reviews Blue Sushi Sake Grill at the Ironworks Hotel: a Cali Roll, a Philadelphia Roll, a Spanish Fly, and charred edamame — a great meal that still does not fill the Sakura-shaped hole.",
  openGraph: {
    title: "A Great Meal, With One Ghost at the Table | BestaurantsIndy",
    description: "Sean Matthews reviews Blue Sushi Sake Grill at the Ironworks Hotel: a Cali Roll, a Philadelphia Roll, a Spanish Fly, and charred edamame — a great meal that still does not fill the Sakura-shaped hole.",
    type: "article",
    url: "/reviews/blue-sushi-sake-grill",
    images: ["/blue-sushi-rolls.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "A Great Meal, With One Ghost at the Table | BestaurantsIndy",
    description: "Sean Matthews reviews Blue Sushi Sake Grill at the Ironworks Hotel: a Cali Roll, a Philadelphia Roll, a Spanish Fly, and charred edamame — a great meal that still does not fill the Sakura-shaped hole.",
    images: ["/blue-sushi-rolls.jpg"],
  },
};

export default function Page() {
  return (
    <FieldNote
      description={metadata.description}
      path={metadata.alternates.canonical}
      title="A Great Meal, With One Ghost at the Table"
      category="BLUE SUSHI SAKE GRILL · REVIEW"
      verdict="SEAN'S VERDICT: GO"
      image="/blue-sushi-rolls.jpg"
      noteTitle="Sean’s rule: judge a sushi bar by its standards"
      note="Any kitchen can chase a signature roll. The tell is whether the basics — the Cali Roll, the Philadelphia Roll — get the same care as the showpieces. Here, they do."
    >
      <p className="leadArticle">
        Four things, no strategy beyond appetite: a Cali Roll, a Philadelphia Roll, a Spanish Fly, and the charred edamame.
      </p>

      <h2>The order</h2>
      <p>
        The edamame comes in a red bowl, pods blistered black — not “lightly charred” the way menus say when they mean warmed up, but actually charred, the kind of char that leaves its mark on your fingers. It is the loudest thing on the table, and it earns it.
      </p>
      <img className="articleImage" src="/blue-sushi-edamame.jpg" alt="Charred edamame in a red bowl at Blue Sushi Sake Grill" />
      <p>
        The rolls arrive together on a slate board, built clean and cut clean. The Philly does what a Philly is supposed to do — salmon and cream cheese, rich without being heavy. The Cali is the Cali, done right. And the Spanish Fly is the one with the crunch and the heat, the roll that reminds you this kitchen is not just phoning in the standards.
      </p>

      <h2>The one disappointment</h2>
      <p>
        The ginger iced tea is gone. Not out for the day — no longer offered. Small thing. But regulars collect small things; that is what makes a place <em>your</em> place, and every time a menu quietly drops one of them, the place gets a little less yours. I drank something else. It was fine. It was not the ginger iced tea.
      </p>

      <h2>The ghost</h2>
      <p>
        Here is the honest part. It was a great meal. I would go back, and I will.
      </p>
      <p>
        And it does not touch the craving for Sakura and Ocean World.
      </p>
      <p>
        That is not a knock on Blue Sushi — it is not trying to be them, and it should not. Sakura and Ocean World were the old-school rooms, the places that taught a lot of us on the north side what sushi was in the first place. When a place like that closes, it leaves a specific hole, and a good new meal does not fill it any more than a good new song replaces an old one. <a href="/say-it-dont-spray-it/sakura-ocean-world-indianapolis-sushi">I wrote about that closing when it happened</a>, and I meant every word. Eating well somewhere else does not un-mean it.
      </p>

      <h2>The verdict</h2>
      <p>
        Go. Order the charred edamame, order the Spanish Fly, and do not skip the standards — the kitchen respects them. Just know going in: Blue Sushi is a very good answer to “where should we get sushi tonight?” It is not, and nothing is, an answer to “I miss Sakura.”
      </p>
      <p>
        <strong>Blue Sushi Sake Grill</strong><br />
        Ironworks Hotel · 2721 E 86th St, Ste 100, Indianapolis
      </p>
      <p>
        <a href="https://bluesushisakegrill.com/locations-home/indianapolis-ironworks-hotel" target="_blank" rel="noreferrer">Restaurant website →</a>
      </p>
    </FieldNote>
  );
}
