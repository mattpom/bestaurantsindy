import { FieldNote } from "../../../components/FieldNote";

export const metadata = {
  alternates: {
    canonical: "https://restaurantsindy.com/reviews/capri-italian-restaurant",
  },
  description:
    "Capri has been serving Indianapolis since 1951 — white tablecloths, dark wood, a proper Caesar, and linguini and clams in white wine broth, tucked behind the Walmart off Keystone.",
  keywords: [
    "Capri Italian Restaurant Indianapolis",
    "Capri Indianapolis",
    "Indianapolis Italian restaurant",
    "Linguini del Mare Indianapolis",
    "Indianapolis old school Italian",
  ],
  openGraph: {
    description:
      "Capri has been serving Indianapolis since 1951 — white tablecloths, dark wood, a proper Caesar, and linguini and clams in white wine broth, tucked behind the Walmart off Keystone.",
    images: [
      {
        alt: "Linguini del Mare at Capri Italian Restaurant — linguini and clams in a white wine sauce",
        height: 800,
        url: "/capri-linguini-del-mare.jpg",
        width: 1200,
      },
    ],
    title: "Leave the Gun, Take the Linguini and Clams",
    type: "article",
    url: "https://restaurantsindy.com/reviews/capri-italian-restaurant",
  },
  title: "Leave the Gun, Take the Linguini and Clams | BestaurantsIndy",
  twitter: {
    card: "summary_large_image",
    description:
      "Capri has been serving Indianapolis since 1951 — white tablecloths, dark wood, a proper Caesar, and linguini and clams in white wine broth, tucked behind the Walmart off Keystone.",
    images: ["/capri-linguini-del-mare.jpg"],
    title: "Leave the Gun, Take the Linguini and Clams",
  },
};

export default function CapriItalianRestaurantPage() {
  return (
    <FieldNote
      category="CAPRI ITALIAN RESTAURANT · REVIEW"
      description="Capri has been serving Indianapolis since 1951 — white tablecloths, dark wood, a proper Caesar, and linguini and clams in white wine broth, tucked behind the Walmart off Keystone."
      image="/capri-linguini-del-mare.jpg"
      note="Off Keystone near 72nd St, behind the Walmart — it's easy to miss. Reservations available. Full bar. Serving Indianapolis since 1951."
      noteTitle="Good to know"
      path="/reviews/capri-italian-restaurant"
      title="Leave the Gun, Take the Linguini and Clams"
      verdict="SEAN'S VERDICT: GO"
    >
      <p>
        <em>Capri Italian Restaurant, off Keystone Avenue</em>
      </p>
      <p>By Sean Matthews — December 21, 2026</p>
      <p className="leadArticle">
        The title comes from The Godfather. Clemenza, walking away from a hit, tells his guy: "Leave the gun. Take the cannoli." Priorities. You drop the business you came for and take the food with you. That's the only way to approach lunch at Capri — whatever else the day was about, leave it at the door and take the linguini and clams.
      </p>
      <p>
        You could drive past this place a hundred times and never know it's there. Capri sits on Ruth Drive, just off Keystone around 72nd Street, tucked behind the Walmart — and it was there long before the Walmart was. Capri has been serving Indianapolis since 1951, and walking in, you feel every bit of that history in the best way.
      </p>
      <h2>The Room</h2>
      <p>
        This is old school Italian. White tablecloths. Dark wood paneling. Folded napkins, real glassware, a dining room set like a meal matters. No Edison bulbs, no chalkboard menu, no small plates meant for sharing. Just a proper dining room, the way Indianapolis used to have all over town and barely has anymore.
      </p>
      <p>
        The meal started the way it should: rolls and butter on the table, no fuss, no wait.
      </p>
      <h2>The Caesar</h2>
      <p>
        The Caesar salad came out right. Crisp romaine, a heavy hand with the shaved parmesan, croutons, and anchovies on top — the way a Caesar is supposed to be built, not the stripped-down version most places serve now. The dressing coats everything without drowning it. It's a small thing, but a kitchen that still does the Caesar properly is telling you something about the rest of the menu.
      </p>
      <img
        alt="Caesar salad at Capri Italian Restaurant"
        className="articleImage"
        src="/capri-caesar-salad.jpg"
      />
      <h2>The Linguini del Mare</h2>
      <p>
        Then the main event: the Linguini del Mare, the linguini and clams. You get your choice — a red sauce, or a white wine sauce. I always get the white wine. The clams come in the shell, opened in the pan, and the pasta is coated in that white wine broth they cooked in. Nothing on that plate is showing off. It's a handful of ingredients handled the way they've been handled for decades, and it's the kind of dish that reminds you why the classics became classics. You twirl, you get a clam, you sop up the broth. That's the whole review, really.
      </p>
      <p>
        Service matched the food — good, attentive, unhurried, the old school way. The room runs at the pace of a place that expects you to stay awhile.
      </p>
      <h2>The Bottom Line</h2>
      <p>
        Nothing about this meal was trendy, and that's the entire point. Indianapolis has plenty of new Italian. It has very little Italian like this left. If you want lunch the way it used to be served everywhere and is served almost nowhere now, Capri is still doing it — quietly, behind a Walmart, like it has since 1951.
      </p>
      <p>Leave the gun. Take the linguini and clams.</p>
      <p>— Sean Matthews, BestaurantsIndy</p>
      <h2>The Details</h2>
      <p>
        <strong>Capri Italian Restaurant</strong>
        <br />
        2602 Ruth Dr, Indianapolis, IN 46240
        <br />
        (317) 259-4122
      </p>
      <p>
        <strong>Hours</strong>
        <br />
        Lunch: Monday and Friday, 11:00 a.m. – 2:00 p.m.
        <br />
        Dinner: Sunday – Thursday, 4:00 – 9:00 p.m.; Friday – Saturday, 4:00 – 9:30 p.m.
      </p>
      <p>
        <strong>Website:</strong> capriindianapolis.com
      </p>
    </FieldNote>
  );
}
