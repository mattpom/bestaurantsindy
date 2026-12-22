import Link from "next/link";
import {SiteFooter,SiteHeader} from "../../components/SiteChrome";
import {diningGuides} from "./data";

export const metadata={title:"Indianapolis Restaurant Guides | BestaurantsIndy",description:"Explore every Indianapolis restaurant guide from BestaurantsIndy: diner favorites, neighborhood gems, hidden spots, and cheap eats.",alternates:{canonical:"/guides"}};
export default function Guides(){return <main><SiteHeader/>
  <section className="pageHero compactHero"><p className="eyebrow">ALL THE GUIDES</p><h1>Indianapolis restaurant guides.</h1><p>Browse the full archive: the diner staples, the neighborhood gems, the hidden spots and the cheap eats.</p></section>
  <section className="contentPage"><div className="destinationGrid">{diningGuides.map((g)=>(<Link key={g.id} href={"/guides/"+g.id}><span>{g.eyebrow}</span><h2>{g.name}</h2><p>{g.intro}</p><b>Open the guide →</b></Link>))}<Link href="/walk-in-cooler"><span>SEASONAL · IN STORAGE</span><h2>The Walk-In Cooler.</h2><p>Halloween and Thanksgiving guides, kept cold until their season comes back around.</p><b>Step into the cooler →</b></Link></div></section>
  <SiteFooter/></main>}
