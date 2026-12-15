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
    title: "My Number Three, Until There Was Only One Left",
    category: "One World Market",
    verdict: "Go",
    image: "/one-world-market-tempura-shrimp-roll.jpg",
    href: "/reviews/one-world-market",
    summary: "A Japanese grocery store in Castleton with a food court running from curry to ramen — and sushi that was Sean's third favorite in Indianapolis until Ocean World and Sakura closed. Now it is number one.",
    publishedAt: "2026-12-15T17:52:00-05:00",
    buffet: [
      { dish: "Tempura shrimp roll", image: "/one-world-market-tempura-shrimp-roll.jpg", location: "CASTLETON · JAPANESE" },
      { dish: "Tuna mayo onigiri", image: "/one-world-market-onigiri.jpg", location: "CASTLETON · JAPANESE" },
    ],
  },
  {
    title: "A Great Meal, With One Ghost at the Table",
    category: "Blue Sushi Sake Grill",
    verdict: "Go",
    image: "/blue-sushi-rolls.jpg",
    href: "/reviews/blue-sushi-sake-grill",
    summary: "A Cali Roll, a Philly, a Spanish Fly, and properly charred edamame at the Ironworks Hotel sushi bar — a great meal that still does not fill the Sakura-shaped hole.",
    publishedAt: "2026-12-11T16:00:00-05:00",
    buffet: [
      { dish: "Cali Roll, Philadelphia Roll and Spanish Fly", image: "/blue-sushi-rolls.jpg", location: "IRONWORKS · SUSHI" },
    ],
  },
  {
    title: "Half and Half Is the Whole Point",
    category: "Yats",
    verdict: "Order Half and Half",
    image: "/yats-red-beans-crawfish-etouffee.jpg",
    href: "/reviews/yats-half-and-half",
    summary: "Red beans and rice beside crawfish étouffée, both served over rice with Yats’ famous Cajun toast. Choosing two is the correct strategy.",
    publishedAt: "2026-09-05T20:00:00-04:00",
    buffet: [
      { dish: "Red beans and rice with crawfish étouffée", image: "/yats-red-beans-crawfish-etouffee.jpg", location: "BROAD RIPPLE · CAJUN & CREOLE" },
    ],
  },
  {
    title: "Sean Likes Wingies",
    category: "Wings",
    verdict: "Smoke First. Fry Second.",
    image: "/fat-dans-wingies.jpeg",
    href: "/reviews/sean-likes-wingies",
    summary: "Fat Dan’s hickory-smokes its jumbo wings, flash-fries them for a crisp finish, and serves them beside hand-cut fries in a SoBro pub made for watching the Cubs.",
    publishedAt: "2026-09-03T22:15:00-04:00",
    buffet: [
      { restaurant: "Fat Dan’s Deli", dish: "Hickory-smoked wings", image: "/fat-dans-wingies.jpeg", location: "SOBRO · WINGS" },
    ],
  },
  {
    title: "The Best Part Is at the Bottom",
    category: "Mama’s Korean Restaurant",
    verdict: "Let It Sit",
    image: "/mamas-dolsot-bibimbap.jpg",
    href: "/reviews/mamas-dolsot-bibimbap",
    summary: "Mama’s dolsot bibimbap arrives sizzling with rice, vegetables, beef, and egg. Sean’s advice: wait before mixing so the rice against the stone turns deeply crisp.",
    publishedAt: "2026-08-26T06:00:00-04:00",
    buffet: [
      { dish: "Dolsot bibimbap — let the rice sit", image: "/mamas-dolsot-bibimbap.jpg", location: "INDIANAPOLIS · KOREAN" },
    ],
  },
  {
    title: "Hall of Sean: Spoke & Steele’s Pork Chop",
    category: "Dinner",
    verdict: "Hall of Sean",
    image: "/chop-clean.png",
    href: "/reviews/pork-chop-field-note",
    summary: "The exact pork chop pictured is no longer on the current menu, but it remains a memorable example of the confident, polished food Spoke & Steele can put on the table.",
    publishedAt: "2026-08-25T12:20:00-04:00",
  },
  {
    title: "Hooray for Ray",
    category: "Ramen Ray",
    verdict: "Order the Spicy Miso",
    image: "/ramen-clean.png",
    href: "/reviews/ramen-field-note",
    summary: "Spicy miso pork broth with chili heat, noodles, chashu, a marinated egg, and vegetables.",
    publishedAt: "2026-08-25T09:30:00-04:00",
    buffet: [
      { dish: "Spicy Miso ramen", image: "/ramen-clean.png", location: "NORTHEAST SIDE · RAMEN" },
    ],
  },
  {
    title: "No, You Can Be My Wingman",
    category: "Wings",
    verdict: "New #1",
    image: "/colonel-crying.webp",
    href: "/reviews/wingman",
    summary: "Korean fried chicken, Buffalo wings, and why soy garlic now holds the top spot.",
    publishedAt: "2026-08-25T01:20:00-04:00",
  },
  {
    title: "The Day Lox Took a Back Seat",
    category: "Broad Ripple",
    verdict: "Order the Tonya Harding",
    image: "/bagel-clean.png",
    href: "/reviews/bagel-field-note",
    summary: "At Broad Ripple Bagel & Deli, turkey, ham, bacon, Colby, and Swiss turn a steamed plain bagel into the Tonya Harding.",
    publishedAt: "2026-08-25T09:00:00-04:00",
    buffet: [
      { restaurant: "Broad Ripple Bagel & Deli", dish: "The Tonya Harding", image: "/bagel-clean.png", location: "BROAD RIPPLE · BAGEL" },
    ],
  },
];
