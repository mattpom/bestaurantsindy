import Link from "next/link";
import {SiteFooter,SiteHeader} from "../../components/SiteChrome";

export const metadata={title:"The Walk-In Cooler | BestaurantsIndy",description:"Seasonal Indianapolis restaurant guides, kept cold until their season comes back: Halloween and Thanksgiving.",alternates:{canonical:"/walk-in-cooler"}};
export default function WalkInCooler(){return <main><SiteHeader/>
  <section className="pageHero compactHero"><p className="eyebrow">OFF THE MENU, NOT GONE</p><h1>The Walk-In Cooler.</h1><p>Every kitchen has one: the cold room where the good stuff waits until it is needed again. These guides are out of season, not out of date. They come back out when their season does.</p></section>
  <section className="contentPage"><div className="destinationGrid"><Link href="/walk-in-cooler/escape-trick-or-treaters-indianapolis"><span>HALLOWEEN · OCTOBER 31</span><h2>The Doorbell Dodge.</h2><p>Give the candy bowl the night off. Choose dinner, live music or a movie and build an actual evening out.</p><b>Pick your escape →</b></Link><Link href="/walk-in-cooler/thanksgiving-dinner-indianapolis-2026"><span>SEASONAL · NOVEMBER 26, 2026</span><h2>Thanksgiving dinner, without cooking.</h2><p>Yelp ratings, diner reviews and current holiday menus: where to start, what is published and what to confirm.</p><b>Read the Thanksgiving guide →</b></Link></div></section>
  <SiteFooter/></main>}
