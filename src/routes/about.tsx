import { SITE_URL } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BottomNav } from "@/components/BottomNav";
import { StatsRow } from "@/components/StatsRow";
import { TrustBadges } from "@/components/TrustBadges";
import { RouteInfo } from "@/components/RouteInfo";
import { FAQ } from "@/components/FAQ";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Heart, Users, Compass } from "lucide-react";

const URL = SITE_URL + "/about";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Nortigo — Private Transport Isiolo ⇄ Nairobi, Kenya" },
      { name: "description", content: "Nortigo connects travellers with verified drivers for private transport between Isiolo and Nairobi. Our story, services, route details and safety standards." },
      { property: "og:title", content: "About Nortigo — Private Transport Isiolo ⇄ Nairobi" },
      { property: "og:description", content: "Verified drivers, fair fares and reliable daily private transport between Isiolo and Nairobi." },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: AboutPage,
});


function AboutPage() {
  return (
    <div className="min-h-screen bg-background pb-28 md:pb-0">
      <Header />
      <section className="mx-auto max-w-4xl px-4 py-16">
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">Our story</span>
        <h1 className="mt-3 font-display text-5xl font-bold tracking-tight">Built for the Isiolo ⇄ Nairobi corridor.</h1>
        <p className="mt-5 text-lg text-muted-foreground">
          Nortigo started with one simple idea: travelers between Isiolo and Nairobi deserve a transparent,
          trustworthy way to book a seat — without calling around, queuing at the stage, or risking a
          no-show. We connect everyday Kenyans with vetted Sienta drivers, real seat availability,
          and honest fares.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {[
            { icon: Heart, title: "Our mission", body: "Make intercity travel safe, fair, and effortless for every Kenyan family." },
            { icon: Compass, title: "Our route", body: "We focus on the 285 km A2 highway between Isiolo and Nairobi — and we do it well." },
            { icon: ShieldCheck, title: "Our standard", body: "Drivers and vehicles are checked before trips are listed. Trip details are shown before you reserve." },
            { icon: Users, title: "Our community", body: "We help travellers, drivers, and families plan journeys along the Isiolo–Nairobi corridor." },
          ].map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-xl font-bold">{title}</h2>
              <p className="mt-1.5 text-sm text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-14 font-display text-3xl font-bold tracking-tight">What we do</h2>
        <p className="mt-3 text-muted-foreground">
          Nortigo is an online booking platform for private road transport between Isiolo and
          Nairobi. Passengers browse daily departures, pick an exact seat, and reserve without
          paying anything upfront — the fare is settled with the driver on board, in cash or by
          M-Pesa. Drivers who own a 7-seater Sienta can join, publish their own departure times,
          and manage their bookings from a dashboard.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {[
            { title: "Daily scheduled seats", body: "Morning and evening departures in both directions, with live seat availability on every listing." },
            { title: "Group and charter trips", body: "Book several seats together, or arrange a full-vehicle trip by calling the driver directly from the listing." },
            { title: "Verified drivers", body: "Every driver and vehicle is checked before trips go live. Vehicle name and plate number are shown before booking." },
            { title: "Support after booking", body: "Contact us about bookings, lost items, payments, or to report driver misconduct — we follow up on every report." },
          ].map((s) => (
            <div key={s.title} className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
              <h3 className="font-display text-lg font-bold">{s.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-14 font-display text-3xl font-bold tracking-tight">How booking works</h2>
        <ol className="mt-4 space-y-3 text-muted-foreground">
          <li><strong className="text-foreground">1. Pick a trip.</strong> Choose a departure date, time and direction from the trips page.</li>
          <li><strong className="text-foreground">2. Choose your seat.</strong> The seat map shows exactly which seats are still free.</li>
          <li><strong className="text-foreground">3. Confirm.</strong> Enter your name and phone number — your seat is held instantly.</li>
          <li><strong className="text-foreground">4. Travel and pay on board.</strong> Meet the driver at the pickup point and pay in cash or via M-Pesa.</li>
        </ol>
      </section>

      <StatsRow />
      <TrustBadges />
      <RouteInfo />
      <FAQ />



      <section className="mx-auto max-w-4xl px-4 pb-20 text-center">
        <h2 className="font-display text-3xl font-bold">Ready to ride?</h2>
        <p className="mt-2 text-muted-foreground">Browse upcoming trips and reserve your seat in under a minute.</p>
        <Button asChild size="lg" className="mt-6 h-12 rounded-xl px-8">
          <Link to="/trips">See upcoming trips</Link>
        </Button>
      </section>

      <Footer />
      <BottomNav />
    </div>
  );
}
