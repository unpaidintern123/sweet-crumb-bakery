import { useRef, useState } from "react";
import type { FormEvent } from "react";

const flavors = [
  { name: "Strawberry Swirl", price: 4.75, note: "Vanilla cake, whipped strawberry buttercream, and a juicy berry on top.", color: "#f6c5c3", badge: "BESTSELLER" },
  { name: "Double Chocolate", price: 4.75, note: "Dark cocoa cake piled high with silky chocolate frosting and shavings.", color: "#d7af95" },
  { name: "Vanilla Confetti", price: 4.50, note: "Classic vanilla bean buttercream and a very generous shower of sprinkles.", color: "#f5d999" },
  { name: "Lemon Drop", price: 4.50, note: "Bright lemon sponge and a sunny swirl of lemon buttercream.", color: "#f8e7a0" },
  { name: "Red Velvet", price: 4.75, note: "Velvety cocoa cake with tangy cream cheese frosting and red velvet crumbs.", color: "#e0a5a0" },
  { name: "Pistachio Dream", price: 5, note: "Soft pistachio cake, nutty buttercream, and a crunch of roasted pistachios.", color: "#d5ddbd" },
];
const links = [["Flavors", "#flavors"], ["Our Story", "#our-story"], ["Custom Orders", "#custom"], ["Visit Us", "#visit"]];
const gallery = [
  ["A pink celebration cake with piped bows", "/images/life-0.webp"],
  ["An open bakery box of assorted cupcakes", "/images/life-1.webp"],
  ["Pink and vanilla cupcakes with edible petals", "/images/life-2.webp"],
  ["Strawberry cupcake on a pink cake stand", "/images/hero.webp"],
];
const money = (amount: number) => `$${amount.toFixed(2)}`;
const button = "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-berry px-6 py-2.5 text-center text-sm font-bold text-white transition-colors hover:bg-[#843a48]";
const outline = "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-berry px-6 py-2.5 text-center text-sm font-bold text-berry transition-colors hover:bg-[#f9e2e2]";
const wrap = "mx-auto w-full max-w-[1320px] px-5 sm:px-10 lg:px-14";
const field = "min-h-12 w-full rounded-xl border border-[#b78683] bg-white px-4 py-3 text-sm text-ink placeholder:text-muted";

function Icon({ name, className = "size-5" }: { name: string; className?: string }) {
  const paths: Record<string, React.ReactNode> = {
    cupcake: <><path d="m5 13 2 8h10l2-8M4 13h16a2 2 0 0 0-1.5-3.9 4.4 4.4 0 0 0-4-3.3c-.8 0-2.2-1-2-3.3-2.7.9-3.8 2.2-3.7 4.1A3.7 3.7 0 0 0 5.1 10 1.6 1.6 0 0 0 4 13ZM10 16l.5 3m3.5-3-.5 3" /></>,
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
    sparkle: <><path d="M12 1c0 6-5 11-11 11 6 0 11 5 11 11 0-6 5-11 11-11C17 12 12 7 12 1Z" fill="currentColor" stroke="none" /></>,
    heart: <path d="M20.8 4.6a5.2 5.2 0 0 0-7.3 0L12 6.1l-1.5-1.5a5.2 5.2 0 0 0-7.3 7.3L12 21l8.8-9.1a5.2 5.2 0 0 0 0-7.3Z" />,
    oven: <><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M3 9h18M7 6.5h.1m3 0h.1" /><rect x="7" y="12" width="10" height="6" rx="1" /></>,
    leaf: <><path d="M20 4c1 8-3 14-9 14-4 0-6-2-6-5 0-6 7-5 15-9ZM4 21c2-5 6-7 11-10" /></>,
    gift: <><path d="M3 8h18v4H3zm2 4v9h14v-9M12 8v13m0-13c-5 0-7-1-7-3a2 2 0 0 1 2-2c2 0 4 3 5 5Zm0 0c5 0 7-1 7-3a2 2 0 0 0-2-2c-2 0-4 3-5 5Z" /></>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
    facebook: <path d="M14 21v-8h3l.5-3H14V8c0-1 .5-2 2-2h2V3h-3c-3 0-5 2-5 5v2H7v3h3v8" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    plus: <path d="M12 5v14M5 12h14" />,
    minus: <path d="M5 12h14" />,
  };
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

function Brand() {
  return <a href="#home" className="inline-flex min-h-11 shrink-0 items-center gap-2 text-ink" aria-label="Sweet Crumb home"><Icon name="cupcake" className="size-8 text-berry" /><span className="font-display text-[29px] leading-none font-semibold tracking-[-.055em]">Sweet Crumb<span className="text-berry">.</span></span></a>;
}

function Photo({ src, alt, className = "", eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  return failed
    ? <div role="img" aria-label={alt} className={`grid place-items-center bg-blush text-berry ${className}`}><Icon name="cupcake" className="size-14" /></div>
    : <img src={src} alt={alt} className={className} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} onError={() => setFailed(true)} />;
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="inline-flex items-center gap-2.5 text-sm font-extrabold tracking-[.16em] text-berry uppercase"><Icon name="sparkle" className="size-3.5 shrink-0" />{children}</p>;
}

function SectionTitle({ label, title, description }: { label: string; title: string; description?: string }) {
  return <div className="mx-auto mb-9 max-w-2xl text-center sm:mb-11"><Eyebrow>{label}</Eyebrow><h2 className="mt-2 font-display text-4xl leading-[1.05] font-semibold tracking-[-.05em] sm:text-[56px]">{title}</h2>{description && <p className="mt-4 text-base leading-relaxed text-muted">{description}</p>}</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mode, setMode] = useState<"order" | "custom">("order");
  const [quantities, setQuantities] = useState<number[]>(flavors.map(() => 0));
  const [saved, setSaved] = useState(false);
  const [inquiry, setInquiry] = useState({ name: "", email: "", date: "", details: "" });
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const total = quantities.reduce((sum, quantity, index) => sum + quantity * flavors[index].price, 0);
  function changeQuantity(index: number, delta: number) {
    setQuantities(previous => previous.map((value, i) => i === index ? Math.max(0, Math.min(99, value + delta)) : value));
  }
  function openOrder(nextMode: "order" | "custom", index?: number) {
    if (index !== undefined) changeQuantity(index, 1);
    setMode(nextMode);
    setSaved(false);
    setMenuOpen(false);
    dialog.current?.showModal();
  }
  function signup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubscribed(true);
  }

  return (
    <div id="home">
      <header className="sticky top-0 z-30 bg-cream">
        <div className="flex min-h-9 items-center justify-center gap-2 bg-[#f7d8d9] px-3 py-1.5 text-center text-sm font-bold text-ink"><Icon name="heart" className="size-3.5 shrink-0 text-berry" /> Small batch, baked fresh daily</div>
        <div className="border-b border-[#eee1d8]">
          <div className={`${wrap} flex min-h-[73px] items-center justify-between gap-4`}>
            <Brand />
            <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex lg:gap-9">{links.map(([label, href]) => <a key={href} href={href} className="inline-flex min-h-11 items-center text-sm font-bold text-ink transition-colors hover:text-berry">{label}</a>)}</nav>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => openOrder("order")} className={`${button} hidden sm:inline-flex`}>Order Now <Icon name="arrow" className="size-4" /></button>
              <button type="button" className="grid size-11 place-items-center rounded-full text-berry hover:bg-blush md:hidden" aria-controls="mobile-nav" aria-expanded={menuOpen} aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? "close" : "menu"} /></button>
            </div>
          </div>
          <nav id="mobile-nav" aria-label="Mobile navigation" hidden={!menuOpen} className={`${wrap} border-t border-[#eee1d8] py-3 md:hidden`}>
            {links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className="flex min-h-11 items-center font-bold text-ink hover:text-berry">{label}</a>)}
            <button type="button" onClick={() => openOrder("order")} className={`${button} mt-2 sm:hidden`}>Order Now <Icon name="arrow" className="size-4" /></button>
          </nav>
        </div>
      </header>

      <main>
        <section aria-labelledby="hero-title" className={`${wrap} grid items-center gap-8 pt-12 pb-11 sm:pt-14 sm:pb-14 md:grid-cols-[1fr_1.04fr] lg:gap-12`}>
          <div className="relative py-1 md:py-6">
            <Eyebrow>Little cakes. Big joy.</Eyebrow>
            <h1 id="hero-title" className="mt-4 font-display text-[clamp(3.5rem,6.35vw,6.35rem)] leading-[.94] font-semibold tracking-[-.071em]">Life is sweeter<br />with <em className="font-medium text-berry">cupcakes.</em></h1>
            <p className="mt-6 max-w-[390px] text-base leading-[1.75] text-muted sm:text-lg">Handcrafted in small batches, swirled with real buttercream, and made to brighten your day. One sweet little bite at a time.</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#flavors" className={button}>Explore Flavors <Icon name="arrow" className="size-4" /></a>
              <a href="#custom" className={outline}>Custom Orders</a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[620px] pr-3 sm:pr-5">
            <Photo src="/images/hero.webp" alt="Strawberry buttercream cupcake on a pink pedestal, topped with a fresh strawberry" eager className="aspect-[1.22] w-full rounded-t-[45%_33%] rounded-b-[25px] object-cover" />
            <Icon name="sparkle" className="absolute -top-1 left-1 size-9 text-berry sm:left-3 sm:size-12" />
            <Icon name="sparkle" className="absolute top-8 left-0 size-4 text-berry sm:top-11" />
            <div className="absolute right-0 bottom-4 grid size-[82px] rotate-[10deg] place-content-center gap-1 rounded-full border border-[#a3ad86] bg-[#e4ebcc] text-center text-[#465338] outline outline-1 -outline-offset-[6px] outline-[#a3ad86] sm:right-0 sm:bottom-6 sm:size-[112px]">
              <Icon name="heart" className="mx-auto size-4 sm:size-5" /><span className="font-display text-[15px] leading-[1] font-semibold sm:text-xl">Baked<br />with love</span>
            </div>
          </div>
        </section>

        <div className="border-y border-[#f0cece] bg-blush">
          <div className={`${wrap} flex flex-wrap items-center justify-center gap-x-6 gap-y-2 py-4 text-center font-display text-lg font-semibold text-berry sm:gap-x-10 sm:text-[22px] lg:gap-x-14`}>
            <span>Always baked fresh</span><Icon name="sparkle" className="size-3.5" /><span>Real butter, real joy</span><Icon name="sparkle" className="hidden size-3.5 sm:block" /><span className="basis-full sm:basis-auto">Sprinkles encouraged</span>
          </div>
        </div>

        <section id="flavors" className={`${wrap} py-16 sm:py-21`}>
          <SectionTitle label="The cupcake case" title="Signature Flavors" description="From nostalgic classics to little surprises, there’s a favorite for every sweet tooth." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {flavors.map((flavor, index) => <article key={flavor.name} className="group flex flex-col overflow-hidden rounded-[24px] border border-[#ecdcd2] bg-[#fffdf8]">
              <div className="relative aspect-[1.35] overflow-hidden" style={{ backgroundColor: flavor.color }}>
                <Photo src={`/images/flavor-${index}.webp`} alt={`${flavor.name} cupcake`} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                {flavor.badge && <span className="absolute top-4 left-4 rounded-full bg-cream px-3 py-1.5 text-xs font-extrabold tracking-[.1em] text-berry">{flavor.badge}</span>}
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-display text-[29px] leading-tight font-semibold tracking-[-.035em]">{flavor.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{flavor.note}</p>
                <div className="mt-3 flex items-center justify-between gap-2"><span className="font-display text-[23px] font-semibold text-berry">{money(flavor.price)}</span><button type="button" onClick={() => openOrder("order", index)} aria-label={`Add ${flavor.name} to your box`} className="grid size-11 place-items-center rounded-full bg-blush text-berry transition-colors hover:bg-berry hover:text-white"><Icon name="plus" /></button></div>
              </div>
            </article>)}
          </div>
        </section>

        <section id="our-story" className="bg-[#f0f3e6] py-16 sm:py-20">
          <div className={wrap}>
            <SectionTitle label="The Sweet Crumb way" title="Good things come in small batches." />
            <div className="grid gap-8 sm:grid-cols-3">
              {[
                ["oven", "Fresh Every Day", "From our ovens to the cupcake case, every batch is baked fresh, never thawed."],
                ["leaf", "Real Ingredients", "Real butter, fragrant vanilla, and seasonal fruit. The good stuff makes all the difference."],
                ["gift", "Made Just for You", "From a thoughtful little gift to a big party, we’ll make something that feels like you."],
              ].map(([icon, title, text]) => <article key={title} className="mx-auto max-w-[285px] text-center"><div className="mx-auto mb-4 grid size-[58px] place-items-center rounded-full bg-[#dce6cb] text-[#49583c]"><Icon name={icon} className="size-7" /></div><h3 className="font-display text-[27px] font-semibold tracking-[-.03em]">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{text}</p></article>)}
            </div>
          </div>
        </section>

        <section id="custom" className={`${wrap} py-16 sm:py-21`}>
          <div className="grid overflow-hidden rounded-[28px] bg-blush md:grid-cols-2">
            <div className="self-center px-7 py-10 sm:px-12 sm:py-14 lg:px-16"><Eyebrow>Let’s celebrate</Eyebrow><h2 className="mt-3 font-display text-4xl leading-[1.02] font-semibold tracking-[-.05em] sm:text-[55px]">Make it a little sweeter.</h2><p className="mt-4 max-w-md text-base leading-relaxed text-muted">Birthdays, weddings, showers, or just because. We make custom cakes and cupcake boxes for all the moments worth celebrating.</p><button type="button" onClick={() => openOrder("custom")} className={`${button} mt-6`}>Plan Something Sweet <Icon name="arrow" className="size-4" /></button></div>
            <Photo src="/images/life-0.webp" alt="Two-tier pink celebration cake decorated with piped buttercream bows and strawberries" className="h-72 w-full object-cover md:h-full md:max-h-[470px]" />
          </div>
        </section>

        <section aria-labelledby="testimonials-title" className="bg-[#fff0e6] py-16 sm:py-20">
          <div className={wrap}>
            <div id="testimonials-title"><SectionTitle label="Kind crumbs" title="Sweet words." description="A little love from the people we bake for." /></div>
            <div className="grid gap-5 md:grid-cols-3">
              {[
                ["The Strawberry Swirl tastes like summer. I brought a box to dinner and not a single crumb made it home.", "Mia R."],
                ["Sweet Crumb made our birthday cake and it was exactly what we pictured, only more delicious.", "Jamie L."],
                ["The pistachio cupcake is my weekend treat. The frosting is so light, and I love that little crunch on top.", "Avery T."],
              ].map(([quote, author]) => <figure key={author} className="flex flex-col rounded-3xl border border-[#eeddd0] bg-cream p-6 sm:p-7"><span role="img" aria-label="5 out of 5 stars" className="tracking-[.19em] text-berry">★★★★★</span><blockquote className="my-4 flex-1 font-display text-[23px] leading-snug font-medium">“{quote}”</blockquote><figcaption className="text-sm font-bold text-muted">{author}</figcaption></figure>)}
            </div>
          </div>
        </section>

        <section id="gallery" className={`${wrap} py-16 sm:py-21`}>
          <SectionTitle label="Fresh from the feed" title="A little sugar on your feed." />
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
            {gallery.map(([alt, src]) => <div className="group aspect-square overflow-hidden rounded-[20px] bg-blush" key={src}><Photo src={src} alt={alt} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>)}
          </div>
          <div className="mt-7 text-center"><a href="https://www.instagram.com/sweetcrumbbakery/" className={outline}><Icon name="instagram" /> @sweetcrumbbakery</a></div>
        </section>

        <section className="bg-[#f7dcdd] py-14 sm:py-16">
          <div className={`${wrap} grid items-center gap-6 md:grid-cols-2`}>
            <div><Eyebrow>Sweet mail</Eyebrow><h2 className="mt-2 font-display text-4xl font-semibold tracking-[-.05em] sm:text-[49px]">The good crumbs.</h2><p className="mt-2 text-base text-muted">New flavors, seasonal specials, and a little sweetness in your inbox.</p></div>
            <form onSubmit={signup}>
              <label htmlFor="newsletter" className="mb-2 block text-sm font-bold">Email address</label>
              <div className="flex flex-col gap-2 sm:flex-row"><input className={`${field} rounded-full`} id="newsletter" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={event => { setEmail(event.target.value); setSubscribed(false); }} required /><button type="submit" className={`${button} shrink-0`}>Sign Me Up <Icon name="arrow" className="size-4" /></button></div>
              <p aria-live="polite" className="mt-2 text-sm text-muted">{subscribed ? "Thanks! Your signup was noted for this preview only." : "Preview only. No email will be sent."}</p>
            </form>
          </div>
        </section>
      </main>

      <footer id="visit" className="bg-cream">
        <div className={`${wrap} grid gap-7 py-12 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_.75fr]`}>
          <div><Brand /><p className="mt-2 max-w-[250px] text-sm leading-relaxed text-muted">Little cakes for big days, small days, and everything in between.</p></div>
          <div><h2 className="mb-2 font-display text-2xl font-semibold">Come say hello</h2><address className="text-sm leading-relaxed text-muted not-italic">124 Blossom Lane<br />Portland, OR 97205</address></div>
          <div><h2 className="mb-2 font-display text-2xl font-semibold">Bakery hours</h2><p className="text-sm leading-relaxed text-muted">Tue–Sat: 10 am–6 pm<br />Sun: 10 am–3 pm<br />Mon: Closed</p></div>
          <div><h2 className="mb-2 font-display text-2xl font-semibold">Follow along</h2><div className="flex gap-2">{[["instagram", "Instagram", "https://www.instagram.com/sweetcrumbbakery/"], ["facebook", "Facebook", "https://www.facebook.com/sweetcrumbbakery/"]].map(([icon, label, href]) => <a key={label} href={href} aria-label={label} className="grid size-11 place-items-center rounded-full bg-blush text-berry transition-colors hover:bg-berry hover:text-white"><Icon name={icon} /></a>)}</div></div>
        </div>
        <div className="border-t border-[#eee1d8]"><div className={`${wrap} flex flex-wrap justify-between gap-2 py-5 text-sm text-muted`}><p>© {new Date().getFullYear()} Sweet Crumb Bakery</p><p className="flex items-center gap-2">Made with love and plenty of butter <Icon name="heart" className="size-4 text-berry" /></p></div></div>
      </footer>

      <dialog ref={dialog} aria-labelledby="order-title" className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-auto rounded-[26px] bg-cream p-5 text-ink shadow-xl backdrop:bg-[#34241d]/55 sm:p-8">
        <div className="mb-4 flex items-center justify-between gap-3"><h2 id="order-title" className="font-display text-3xl font-semibold tracking-[-.04em]">{mode === "order" ? "Build your cupcake box" : "Tell us what you’re dreaming up"}</h2><button type="button" onClick={() => dialog.current?.close()} aria-label="Close order dialog" className="grid size-11 shrink-0 place-items-center rounded-full bg-blush text-berry"><Icon name="close" /></button></div>
        {saved ? <div className="rounded-xl bg-[#eaf0dd] p-5"><p role="status" className="font-bold">{mode === "order" ? `Box preview ready · ${money(total)}` : "Your custom order draft is ready."}</p>
          {mode === "order"
            ? <ul className="mt-3 space-y-1 text-sm">{flavors.map((flavor, index) => quantities[index] > 0 && <li key={flavor.name}>{quantities[index]} × {flavor.name}</li>)}</ul>
            : <div className="mt-3 space-y-1 text-sm wrap-anywhere"><p>{inquiry.name} · {inquiry.email}</p><p>Event date: {inquiry.date}</p><p className="whitespace-pre-wrap">{inquiry.details}</p></div>}
          <p className="mt-3 text-sm text-muted">This is a preview. Nothing was sent to the bakery.</p><div className="mt-4 flex flex-wrap gap-2"><button type="button" className={outline} onClick={() => setSaved(false)}>Edit {mode === "order" ? "box" : "inquiry"}</button><button type="button" className={button} onClick={() => dialog.current?.close()}>Done</button></div></div>
          : mode === "order" ? <>
            <p className="mb-3 text-sm text-muted">Mix and match your favorites. No order or payment will be submitted.</p>
            {flavors.map((flavor, index) => <div key={flavor.name} className="flex items-center justify-between gap-2 border-b border-[#ecdcd2] py-1.5"><span className="text-sm font-bold">{flavor.name} <span className="block font-normal text-muted">{money(flavor.price)}</span></span><div className="flex shrink-0 items-center gap-2"><button aria-label={`Remove one ${flavor.name}`} type="button" onClick={() => changeQuantity(index, -1)} disabled={!quantities[index]} className="grid size-11 place-items-center rounded-full border border-[#edcfd0] text-berry disabled:opacity-50"><Icon name="minus" className="size-4" /></button><output className="min-w-5 text-center text-sm" aria-label={`${flavor.name} quantity`}>{quantities[index]}</output><button aria-label={`Add one ${flavor.name}`} type="button" onClick={() => changeQuantity(index, 1)} disabled={quantities[index] >= 99} className="grid size-11 place-items-center rounded-full bg-blush text-berry disabled:opacity-50"><Icon name="plus" className="size-4" /></button></div></div>)}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3"><p className="font-bold" aria-live="polite">Total: {money(total)}</p><button type="button" className={`${button} disabled:opacity-60`} disabled={!total} onClick={() => setSaved(true)}>Review Box</button></div>
          </> : <form className="grid gap-3" onSubmit={event => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            setInquiry({ name: String(data.get("name")), email: String(data.get("email")), date: String(data.get("date")), details: String(data.get("details")) });
            setSaved(true);
          }}><p className="text-sm text-muted">Draft the details for your celebration. This preview won’t send an inquiry.</p><label className="grid gap-1 text-sm font-bold">Your name<input className={field} autoComplete="name" name="name" defaultValue={inquiry.name} required /></label><label className="grid gap-1 text-sm font-bold">Email<input className={field} autoComplete="email" name="email" type="email" defaultValue={inquiry.email} required /></label><label className="grid gap-1 text-sm font-bold">Event date<input className={field} name="date" type="date" defaultValue={inquiry.date} required /></label><label className="grid gap-1 text-sm font-bold">What are we celebrating?<textarea name="details" className={field} rows={3} defaultValue={inquiry.details} placeholder="Tell us about your cake, flavors, and guest count…" required /></label><button type="submit" className={`${button} justify-self-start`}>Preview Inquiry <Icon name="arrow" className="size-4" /></button></form>}
      </dialog>
    </div>
  );
}

export default App;
