import Link from "next/link";
import {
  ArrowRight,
  CarFront,
  Clock3,
  MapPin,
  ParkingCircle,
  Sparkles,
  Star,
  UtensilsCrossed,
  Wifi,
  Wine,
} from "lucide-react";
import Button from "../../components/Button";

const quickStats = [
  {
    label: "Current Status",
    value: "Open & Serving",
    detail: "Green light for walk-ins and reservations",
    icon: Sparkles,
  },
  {
    label: "Wait Time",
    value: "~15 Mins",
    detail: "Typical during peak dining hours",
    icon: Clock3,
  },
  {
    label: "Table Availability",
    value: "High",
    detail: "Best availability before 7:30 PM",
    icon: UtensilsCrossed,
  },
  {
    label: "Today’s Special",
    value: "Truffle Risotto",
    detail: "Chef’s recommendation for tonight",
    icon: Wine,
  },
];

const infoCards = [
  {
    title: "Our Address",
    description: "128 Gourmet Way, Mayfair, London",
    icon: MapPin,
    large: true,
    body: "Find us in the heart of the dining district with easy cab drop-off and clear signage.",
  },
  {
    title: "Average Cost",
    description: "A premium dining experience tailored for value.",
    icon: ParkingCircle,
    body: "£85 per couple",
    highlight: true,
  },
  {
    title: "Wait Time",
    description: "Average wait during peak hours (Fri-Sun).",
    icon: Clock3,
    body: "20–30 Minutes",
  },
  {
    title: "Seating",
    description: "Indoor, Terrace & Private booths available.",
    icon: UtensilsCrossed,
    body: "Individual  ·  Group  ·  Lounge",
  },
  {
    title: "Parking",
    description: "Valet services and dedicated visitor slots.",
    icon: CarFront,
    body: "Complimentary Valet",
  },
];

const ratingBreakdown = [
  { label: "Food", value: 4.9 },
  { label: "Service", value: 5.0 },
  { label: "Ambiance", value: 4.8 },
];

export default function VisitPage() {
  return (
    <main className="relative overflow-hidden bg-background text-on-surface">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[26rem] bg-[radial-gradient(circle_at_top,_rgba(92,6,28,0.1),_transparent_45%),linear-gradient(180deg,rgba(253,248,247,1)_0%,rgba(253,248,247,0.55)_100%)]" />
      <div className="pointer-events-none absolute right-0 top-40 -z-10 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />

      <section className="px-margin-mobile pt-24 sm:pt-28 lg:px-margin-desktop lg:pt-32">
        <div className="mx-auto max-w-container-max">
          <div className="grid gap-4 rounded-[28px] border border-black/5 bg-white/70 p-4 shadow-[0_20px_50px_rgba(92,6,28,0.06)] backdrop-blur-sm lg:grid-cols-4">
            {quickStats.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="flex items-center gap-4 rounded-[22px] px-4 py-3 lg:justify-center"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/6 text-burgundy">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-label-caps text-[11px] uppercase tracking-[0.24em] text-charcoal/55">
                      {item.label}
                    </p>
                    <p className="mt-1 font-headline-md text-lg text-burgundy sm:text-xl">
                      {item.value}
                    </p>
                    <p className="mt-1 text-sm text-charcoal/70">{item.detail}</p>
                  </div>
                </div>
              );
            })}

            <div className="flex items-center lg:justify-end">
              <Button href="/reserve" variant="cta" className="px-5 py-3">
                Book a Table
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="px-margin-mobile pb-12 pt-16 lg:px-margin-desktop lg:pb-14 lg:pt-20">
        <div className="mx-auto max-w-container-max">
          <p className="font-label-caps text-sm uppercase tracking-[0.3em] text-burgundy/60">
            Before You Visit
          </p>
          <h1 className="mt-4 max-w-3xl font-headline-xl text-4xl leading-tight text-burgundy sm:text-5xl lg:text-[4.5rem]">
            Everything you need to know for a seamless dining experience at Krish Bistro.
          </h1>
          <p className="mt-6 max-w-3xl font-body-lg text-charcoal/80">
            We prioritize your comfort from arrival to departure.
          </p>
        </div>
      </section>

      <section className="px-margin-mobile pb-16 lg:px-margin-desktop lg:pb-20">
        <div className="mx-auto grid max-w-container-max gap-gutter lg:grid-cols-[2fr_1fr]">
          <article className="overflow-hidden rounded-[28px] border border-black/5 bg-white/70 shadow-[0_24px_60px_rgba(92,6,28,0.06)]">
            <div className="relative h-[24rem] sm:h-[28rem]">
              <img
                src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1600&q=80"
                alt="Stylized map and location card for Krish Bistro"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/90 p-4 shadow-lg backdrop-blur-sm sm:left-4 sm:right-auto sm:max-w-md">
                <p className="font-label-caps text-[11px] uppercase tracking-[0.22em] text-charcoal/55">
                  Our Address
                </p>
                <p className="mt-1 font-headline-md text-xl text-burgundy">
                  128 Gourmet Way, Mayfair, London
                </p>
              </div>
            </div>
          </article>

          <article className="rounded-[28px] border border-black/5 bg-white/70 p-8 shadow-[0_24px_60px_rgba(92,6,28,0.06)] backdrop-blur-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/6 text-burgundy">
              <ParkingCircle className="h-5 w-5" />
            </div>
            <h2 className="mt-10 font-headline-md text-3xl text-burgundy">
              Average Cost
            </h2>
            <p className="mt-4 max-w-xs font-body-md text-charcoal/80">
              A premium dining experience tailored for value.
            </p>
            <p className="mt-8 flex items-end gap-2 text-burgundy">
              <span className="font-headline-xl text-4xl leading-none">£85</span>
              <span className="pb-1 font-body-md text-charcoal/70">per couple</span>
            </p>
          </article>
        </div>
      </section>

      <section className="px-margin-mobile pb-14 lg:px-margin-desktop lg:pb-20">
        <div className="mx-auto grid max-w-container-max gap-gutter md:grid-cols-2 lg:grid-cols-3">
          {infoCards.slice(2).map((card) => {
            const Icon = card.icon;

            return (
              <article
                key={card.title}
                className="rounded-[28px] border border-black/5 bg-white/70 p-8 shadow-[0_24px_60px_rgba(92,6,28,0.06)] backdrop-blur-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/6 text-burgundy">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-10 font-headline-md text-3xl text-burgundy">
                  {card.title}
                </h2>
                <p className="mt-4 font-body-md text-charcoal/80">{card.description}</p>
                <p className="mt-7 font-headline-md text-2xl text-burgundy">
                  {card.body}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="px-margin-mobile pb-20 lg:px-margin-desktop lg:pb-28">
        <div className="mx-auto grid max-w-container-max gap-gutter lg:grid-cols-[1.2fr_1.8fr]">
          <article className="rounded-[28px] border border-black/5 bg-white/70 p-8 shadow-[0_24px_60px_rgba(92,6,28,0.06)] backdrop-blur-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/6 text-burgundy">
              <Star className="h-5 w-5 fill-current" />
            </div>
            <div className="mt-8 flex items-end gap-4">
              <span className="font-headline-xl text-6xl text-burgundy">4.9</span>
              <div>
                <div className="flex gap-1 text-accent-gold">
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                </div>
                <p className="mt-2 font-label-caps text-sm uppercase tracking-[0.22em] text-charcoal/60">
                  8.2K Reviews
                </p>
              </div>
            </div>
          </article>

          <article className="rounded-[28px] border border-black/5 bg-white/70 p-8 shadow-[0_24px_60px_rgba(92,6,28,0.06)] backdrop-blur-sm">
            <div className="space-y-5">
              {ratingBreakdown.map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-charcoal/55">
                    <span>{item.label}</span>
                    <span>{item.value.toFixed(1)}</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-rose-light">
                    <div
                      className="h-2 rounded-full bg-accent-gold"
                      style={{ width: `${item.value * 20}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-8 max-w-2xl font-headline-md text-2xl italic text-charcoal/70">
              “An unforgettable evening. The attention to detail is matched only by the incredible flavors.”
            </p>
          </article>
        </div>
      </section>

      <section className="px-margin-mobile pb-20 lg:px-margin-desktop lg:pb-28">
        <div className="mx-auto max-w-container-max overflow-hidden rounded-[34px] bg-[linear-gradient(180deg,rgba(70,15,20,0.15),rgba(70,15,20,0.65)),url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center p-6 shadow-[0_30px_70px_rgba(92,6,28,0.14)] sm:p-10 lg:p-16">
          <div className="mx-auto max-w-3xl text-center text-white">
            <h2 className="font-headline-xl text-3xl leading-tight sm:text-4xl lg:text-[3.5rem]">
              Ready for an Exceptional Experience?
            </h2>
            <p className="mt-4 font-body-lg text-white/90">
              Reservations are recommended for peak hours and weekends.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href="/reserve" variant="cta-light" className="min-w-40 px-6 py-3">
                Reserve Now
              </Button>
              <Button href="/flavours" variant="cta-secondary" className="min-w-40 px-6 py-3">
                View Menu
              </Button>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}