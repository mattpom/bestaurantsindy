export type BuffetCard = {
  restaurant?: string;
  dish: string;
  image: string;
  location: string;
};

export type ReviewEntry = {
  title: string;
  category: string;
  verdict: string;
  image: string;
  href: string;
  summary: string;
  publishedAt: string;
  buffet?: BuffetCard[];
};

export const reviewEntries: ReviewEntry[] = [
  {
    title: "Leave the Gun, Take the Linguini and Clams",
    category: "Capri Italian Restaurant",
    verdict: "Go",
    image: "/capri-linguini-del-mare.jpg",
    href: "/reviews/capri-italian-restaurant",
    summary:
      "Capri has been serving Indianapolis since 1951 — white tablecloths, dark wood, a proper Caesar, and linguini and clams in white wine broth, tucked behind the Walmart off Keystone.",
    publishedAt: "2026-12-21T12:00:00-05:00",
    buffet: [
      {
        dish: "Linguini del Mare",
        image: "/capri-linguini-del-mare.jpg",
        location: "KEYSTONE · ITALIAN",
      },
      {
        dish: "Caesar salad",
        image: "/capri-caesar-salad.jpg",
        location: "KEYSTONE · ITALIAN",
      },
    ],
  },
  {
    title: "My Number Three, Until There Was Only One Left",
    category: "One World Market",
    verdict: "Go",
    image: "/one-world-market-tempura-shrimp-roll.jpg",
    href: "/reviews/one-world-market",
    summary:
      "A Japanese grocery store in Castleton with a food court running from curry to ramen — and sushi that was Sean's third favorite in Indianapolis until Ocean World and Sakura closed. Now it is number one.",
    publishedAt: "2026-12-15T17:52:00-05:00",
    buffet: [
      {
        dish: "Tempura shrimp roll",
        image: "/one-world-market-tempura-shrimp-roll.jpg",
        location: "CASTLETON · JAPANESE",
      },
      {
        dish: "Tuna mayo onigiri",
        image: "/one-world-market-onigiri.jpg",
        location: "CASTLETON · JAPANESE",
      },
    ],
  },
  {
    title: "A Great Meal, With One Ghost at the Table",
    category: "Blue Sushi Sake Grill",
    verdict: "Go",
    image: "/blue-sushi-rolls.jpg",
    href: "/reviews/blue-sushi-sake-grill",
    summary:
      "A Cali Roll, a Philly, a Spanish Fly, and properly charred edamame at the Ironworks Hotel sushi bar — a great meal that still does not fill the Sakura-shaped hole.",
    publishedAt: "2026-12-11T16:00:00-05:00",
    buffet: [
      {
        dish: "Cali Roll, Philadelphia Roll and Spanish Fly",
        image: "/blue-sushi-rolls.jpg",
        location: "KEYSTONE · SUSHI",
      },
    ],
  },
  {
    title: "Yats, From My Seat at the Bar",
    category: "Yats",
    verdict: "Go",
    image:"/yats-red-beans-crawfish-etouffee.jpg",
    href: "/reviews/yats-half-and-half",
    summary:
      "A half order of the Drunken Chicken at the bar, with a spoon, where the best seats in the house cost nothing extra. The dish arrived as described, and then better.",
    publishedAt: "2026-11-17T12:00:00-05:00",
    buffet: [
      {
        dish: "Drunken Chicken",
        image:"/yats-red-beans-crawfish-etouffee.jpg", 
        location: "MASS AVE · CAJUN",
      },
    ],
  },
  {
    title: "A Wing Night With a Winner",
    category: "Wings",
    verdict: "New #1",
    image: "/colonel-crying.webp",
    href: "/reviews/wingman",
    summary:
      "Two winners — Buffalo, then an unexpected new #1 — and a night where a second basket of wings was a real consideration. The colonel is crying because the chicken is that good.",
    publishedAt: "2026-11-16T12:00:00-05:00",
  },
  {
    title: "Mama's Korean",
    category: "Mama's Korean Restaurant",
    verdict: "Go",
    image: "/mamas-dolsot-bibimbap.jpg",
    href: "/reviews/mamas-dolsot-bibimbap",
    summary:
      "A dolsot bibimbap that keeps sizzling long after it leaves the kitchen. The egg, the vegetables, and the gochujang come together in a bowl that is worth the noise.",
    publishedAt: "2026-10-27T12:00:00-04:00",
  },
  {
    title: "Hall of Sean: Spoke & Steele's Pork Chop",
    category: "Dinner",
    verdict: "Hall of Sean",
    image: "/chop-clean.png",
    href: "/reviews/pork-chop-field-note",
    summary:
      "The exact pork chop pictured is no longer on the current menu, but it remains a memorable example of the confident, polished food Spoke & Steele can put on the table.",
    publishedAt: "2026-08-25T12:20:00-04:00",
  },
  {
    title: "Hooray for Ray",
    category: "Ramen Ray",
    verdict: "Order the Spicy Miso",
    image: "/ramen-clean.png",
    href: "/reviews/ramen-field-note",
    summary:
      "Spicy miso pork broth with chili heat, noodles, chashu, a marinated egg, and vegetables.",
    publishedAt: "2026-08-25T09:30:00-04:00",
    buffet: [
      {
        dish: "Spicy Miso ramen",
        image: "/ramen-clean.png",
        location: "NORTHEAST SIDE · RAMEN",
      },
    ],
  },
  {
    title: "No, You Can Be My Wingman",
    category: "Wings",
    verdict: "New #1",
    image: "/colonel-crying.webp",
    href: "/reviews/wingman",
    summary:
      "Korean fried chicken, Buffalo wings, and why soy garlic now holds the top spot.",
    publishedAt: "2026-08-25T01:20:00-04:00",
  },
  {
    title: "The Day Lox Took a Back Seat",
    category: "Broad Ripple",
    verdict: "Order the Tonya Harding",
    image: "/bagel-clean.png",
    href: "/reviews/bagel-field-note",
    summary:
      "At Broad Ripple Bagel & Deli, turkey, ham, bacon, Colby, and Swiss turn a steamed plain bagel into the Tonya Harding.",
    publishedAt: "2026-08-25T09:00:00-04:00",
    buffet: [
      {
        restaurant: "Broad Ripple Bagel & Deli",
        dish: "The Tonya Harding",
        image: "/bagel-clean.png",
        location: "BROAD RIPPLE · BAGEL",
      },
    ],
  },
];
