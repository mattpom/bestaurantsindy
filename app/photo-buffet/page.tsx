import {SiteFooter,SiteHeader} from "../../components/SiteChrome";
import {reviewEntries} from "../reviews/data";

export const metadata = {
  alternates: { canonical: "/photo-buffet" },
  title: "Photo Buffet | Real Indianapolis Food Photos | BestaurantsIndy",
  description: "A visual menu of real dishes from Indianapolis-area restaurants—photographed as they arrived, with no studio staging or AI polish.",
  openGraph: {
    title: "Photo Buffet | BestaurantsIndy",
    description: "Real restaurant food, photographed as it actually arrived.",
    type: "website",
    url: "/photo-buffet",
    images: ["/portillos-italian-beef.jpg"],
  },
};

// Review photos flow in automatically from app/reviews/data.ts: every review
// entry produces Photo Buffet cards (its `buffet` list when present, otherwise
// a single card from the entry's own image, title and category).
const reviewPhotos = reviewEntries.flatMap((entry) =>
  (entry.buffet ?? [{ dish: entry.title, image: entry.image, location: entry.category.toUpperCase() }]).map((card) => ({
    restaurant: card.restaurant ?? entry.category,
    dish: card.dish,
    image: card.image,
    href: entry.href,
    location: card.location,
  }))
);

// Non-review photos (opinion, field notes, out-of-town) stay hand-listed here.
const extraPhotos = [
  {restaurant:"Portillo’s",dish:"Italian beef — get it wet",image:"/portillos-italian-beef.jpg",href:"/say-it-dont-spray-it/portillos-follow-your-heart",location:"FISHERS · CHICAGO STREET FOOD"},
  {restaurant:"Goose the Market",dish:"The Goose sandwich",image:"/goose-sandwich.jpg",href:"/reviews/i-got-goosed-and-liked-it",location:"FALL CREEK PLACE · MARKET"},
  {restaurant:"Jimmies Dairy Bar",dish:"The Crunch Coat cone",image:"/jimmies-crunch-coat.jpg",href:"/field-notes/crunch-coat-cone",location:"PENDLETON · ICE CREAM"},
  {restaurant:"Prince’s Hot Chicken",dish:"The Nashville original",image:"/princes-hot-chicken.jpeg",href:"/out-of-sight-not-out-of-mind/princes-hot-chicken",location:"NASHVILLE · HOT CHICKEN"},
];

const photos = [...reviewPhotos, ...extraPhotos];

export default function PhotoBuffet(){
  return <main className="photoBuffetPage">
    <SiteHeader/>
    <section className="pageHero photoBuffetHero">
      <p className="eyebrow">LOOK BEFORE YOU ORDER</p>
      <h1>Photo Buffet</h1>
      <p>Real food from Indianapolis-area restaurants—and a few meals worth remembering from farther away. Photographed as it actually arrived.</p>
    </section>
    <section className="section photoBuffetSection">
      <div className="photoBuffetNote">
        <strong>A photography note from Sean</strong>
        <p>I am not Ansel Adams. That is the point. These are meals, not staged productions. No studio lights, no fake steam, no moon-landing set, and no AI pretending your dinner will look different than what actually reached the table.</p>
      </div>
      <div className="photoBuffetGrid">
        {photos.map((photo,i)=><a className={i===0?"photoBuffetCard photoBuffetLead":"photoBuffetCard"} href={photo.href} key={photo.image}>
          <img src={photo.image} alt={photo.dish+" at "+photo.restaurant}/>
          <div><span>{photo.location}</span><h2>{photo.restaurant}</h2><p>{photo.dish}</p><b>See Sean’s take →</b></div>
        </a>)}
      </div>
    </section>
    <SiteFooter/>
  </main>
}
