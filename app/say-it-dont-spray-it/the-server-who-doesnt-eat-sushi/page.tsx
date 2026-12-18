import { SiteHeader, SiteFooter } from "../../../components/SiteChrome";
import { ArticleJsonLd } from "../../../components/JsonLd";
export const metadata = {
 title: "The Server Who Doesn’t Eat Sushi" + " | BestaurantsIndy",
 description: "Sean Matthews on being served at Blue Sushi Sake Grill by a server who doesn’t eat sushi — and why eating the food should be a requirement for serving it.",
 alternates: { canonical: "/say-it-dont-spray-it/the-server-who-doesnt-eat-sushi" },
 openGraph: { title: "The Server Who Doesn’t Eat Sushi", description: "My server at a sushi restaurant told me she doesn’t eat sushi. That’s not a quirky detail. That’s a disqualification.", type: "article", publishedTime: "2026-12-11T16:00:00-05:00", authors: ["Sean Matthews"], images: ["/og.png"] },
 twitter: { card: "summary_large_image", title: "The Server Who Doesn’t Eat Sushi", description: "My server at a sushi restaurant told me she doesn’t eat sushi. That’s not a quirky detail. That’s a disqualification.", images: ["/og.png"] }
};
export default function Page() { return <main><SiteHeader/><ArticleJsonLd headline="The Server Who Doesn’t Eat Sushi" description={metadata.description} path={metadata.alternates.canonical}/><article className="articlePage opinionArticle"><div className="articleHead">
<p className="eyebrow">SAY IT, DON&apos;T SPRAY IT · ONE MAN&apos;S OPINION</p>
<h1>The Server Who Doesn’t Eat Sushi</h1><p className="opinionDeck">At a sushi restaurant, my server told me she doesn’t eat sushi. That’s not a quirky detail. That’s a disqualification.</p>
<div className="opinionByline"><img src="/sean-profile-blue.png" alt="Sean Matthews"/><div><span>OPINION BY</span><strong>Sean Matthews</strong></div></div>
<p><time dateTime="2026-12-11">December 11, 2026</time></p></div><div className="articleBody">
<h2>The moment</h2>
<p>Blue Sushi Sake Grill sits inside the Ironworks Hotel on East 86th Street — a sleek room, a serious menu, the kind of place you go when you want somebody who knows fish to guide you through it.</p>
<p>So I did what you do at a sushi bar. I asked my server what she liked.</p>
<p>She told me she doesn’t eat sushi.</p>
<p>Not “I haven’t tried that roll yet.” Not “the kitchen changed that one last month.” She doesn’t eat sushi. At all. At a sushi restaurant. Where her job is to sell sushi.</p>
<h2>What a server actually is</h2>
<p>A server is not a tray with legs. Anybody can carry a plate from a kitchen to a table; that’s the smallest part of the job and the only part she could still do.</p>
<p>The real job is translation. A sushi menu is a foreign language to half the people who walk in — cuts, preparations, textures, raw versus seared, mild versus funky. The server is the interpreter. “What’s the difference between these two?” “I’m new to this — where do I start?” “Is that one spicy, or is that spicy?” Every one of those questions lands on the server, and every honest answer starts the same way: <em>I’ve had it, and here’s what it’s like.</em></p>
<p>She can’t say that. Not about one dish. About the entire menu. The whole reason the restaurant puts a human being between you and the kitchen — instead of a tablet bolted to the table — is judgment. Hers, on the subject of sushi, is an empty chair.</p>
<h2>The fair objections, and why they don’t save it</h2>
<p>Let me argue with myself before you do.</p>
<p><strong>“Maybe she has an allergy.”</strong> Fine — that’s the one real exception, and it proves the rule. A shellfish allergy is a medical fact, and nobody should have to eat something that can hurt them. But an allergy to one thing is not a refusal of everything, and if the allergy is to the restaurant’s entire reason for existing, that’s a sign the job is the wrong fit, not that the standard is wrong.</p>
<p><strong>“Maybe it’s her diet, or her religion, or she just doesn’t like raw fish.”</strong> All legitimate — for her. None of them change what the job is. There are a dozen jobs in a restaurant that don’t require eating the menu: host, busser, bartender, manager, the person who runs the register. Serving is the one job whose entire value is <em>I know this food and I can steer you.</em> If you can’t eat the food, pick one of the other eleven chairs.</p>
<p><strong>“She can still memorize the menu.”</strong> She can memorize the <em>words</em>. A menu description is a press release written by the kitchen. Tasting is reporting. I don’t want the press release. I want the witness.</p>
<h2>It’s not really about her</h2>
<p>She may be kind, quick, and wonderful at birthdays. This isn’t an attack on a person; it’s an indictment of the house. Good restaurants make the staff taste the menu — that’s what pre-shift tastings and family meal are for. It’s a solved problem, solved by every serious kitchen in America, because a server who has eaten the food sells it better, describes it honestly, and catches the night the kitchen is off.</p>
<p>Which means one of two things happened at Blue Sushi. Either nobody asked whether she eats sushi before putting her on the floor — a hiring failure. Or somebody knew and shrugged — a management failure. Either way, the empty chair isn’t hers. It’s theirs.</p>
<h2>The verdict</h2>
<p>You would not hire a bartender who has never tasted a cocktail to tell you which one you want. You would not take car-buying advice from a salesman who doesn’t drive. A sushi restaurant is a place built on trust — you are eating raw fish, in a landlocked state, on someone’s word that it’s fresh and right. That word starts with your server.</p>
<p>Eat the food, or don’t serve the food. Those are the only two honest options.</p>
<p><strong>SEAN’S VERDICT: THE RULE STANDS — IF YOU DON’T EAT IT, DON’T SERVE IT.</strong></p>
<p><strong>Blue Sushi Sake Grill</strong> · Ironworks Hotel · 2721 E 86th St, Ste 100, Indianapolis, IN 46240 · <a href="https://bluesushisakegrill.com/locations-home/indianapolis-ironworks-hotel">bluesushisakegrill.com</a></p>
<p><a href="/say-it-dont-spray-it">More from Say It, Don’t Spray It →</a></p>
</div></article><SiteFooter/></main>; }
