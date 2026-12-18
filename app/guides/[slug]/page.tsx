import Link from "next/link";
import {notFound} from "next/navigation";
import {SiteFooter,SiteHeader} from "../../../components/SiteChrome";
import {diningGuides,GuidePickGrid} from "../data";

import {ArticleJsonLd} from "../../../components/JsonLd";

export function generateStaticParams(){return diningGuides.map(g=>({slug:g.id}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const g=diningGuides.find(x=>x.id===slug);return {title:g?`${g.name} in Indianapolis | BestaurantsIndy`:"Indianapolis Guide | BestaurantsIndy",description:g?.intro,alternates:{canonical:`/guides/${slug}`}}}
export default async function GuidePage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const g=diningGuides.find(x=>x.id===slug);if(!g)notFound();return <main><SiteHeader/><ArticleJsonLd headline={g.name} description={g.intro} path={`/guides/${g.id}`}/>
  <section className="pageHero compactHero"><p className="eyebrow">{g.eyebrow}</p><h1>{g.name}</h1><p>{g.intro}</p>{g.note&&<small className="priceNote">{g.note}</small>}</section>
  <section className="contentPage singleDestination">{g.id==="lunch-under-20" && <section id="lunch-map" aria-labelledby="lunch-map-title">
      <h2 id="lunch-map-title">Map your lunch break</h2>
      <p>Open a location for directions. Check its menu below before heading out.</p>
      <ul>{g.picks.map(p=><li key={p.name}><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name+" "+p.label+" Indianapolis Indiana")}`}>{p.name} · {p.label}</a></li>)}</ul>
      <p><a href="mailto:?subject=Indy%20lunch%20on%20a%20%2420%20budget&amp;body=https%3A%2F%2Fbestaurantsindy.com%2Fguides%2Flunch-under-20%23lunch-map">Send this lunch guide to a coworker</a></p>
    </section>}<GuidePickGrid picks={g.picks}/><div className="destinationBack"><Link href="/guides">← View all occasion guides</Link></div></section>
  <SiteFooter/></main>}
