'use client';

import { useState } from 'react';
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarCheck2,
  Heart,
  IndianRupee,
  ShieldCheck,
  Sparkles,
  Users,
  UserRound,
} from "lucide-react";
import Button from "../../components/Button";
import ReservationModal from "../../components/ReservationModal";

const experienceCards = [
  {
    title: "Family & Friends",
    description:
      "Spacious tables for families and groups to enjoy togetherness and shared platters.",
    seats: "4 - 12 Seats",
    price: "From ₹85/pp",
    icon: Users,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBVBOTYFleLDN6VI87_-4t6LGmHuwdtTIRO25TIrFR4r-bEyPgnGl3_6KeAvXmQT3F6bHhKzxU59ZmTiZHLhsi2zvJ9CxXC00V-Ba0vPwJ3maAlp2HReeyEIveAnyFkQEyD9ahNyBvVwdTE6AAM9254YKEx8ki-AUd0-LvI7B8ywUmpnAFJ-G6TXIPOzC7TApcfoGgoG8Wb6Ls8Y7DHNdFgBd54tl_n6AMqv_gFTf8x5nYHbwg3IWzj4Q",
    alt: "A warm, lively photograph of a multigenerational family sharing a large Mediterranean feast at a long wooden table in a high-end bistro.",
  },
  {
    title: "Couples",
    description:
      "Intimate seating for two, perfect for a special anniversary or a quiet, curated evening.",
    seats: "2 Seats",
    price: "From ₹95/pp",
    icon: Heart,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBVmfeym-QhiA_KQyNV0001z_uAXcoyoSV4r3A5vYI9Ic44yT39t--g6gipMHsEGl3JetFo2GkclqauWu9A-m1t_vzQRnPbJvpMuYUbOukbeVYcHLeb3vgm1MFKKWVr3tnK-JC9MgDBLKJx-OzQ7po7vJLIj4eNbvvURdzdbbejNP82-fgejIz4naOrfUjNatmkkjARHPGXj6Tdrg4AzYJRpv0D3KHqJOgUZqXiAMOZFkZUuoH0PJza8Q",
    alt: "An intimate, candlelit scene of a romantic couple enjoying a sophisticated dinner at a small, elegantly set table.",
  },
  {
    title: "Solo Workspace",
    description:
      "Comfortable, quiet corners designed for solo dining, reading, or focused remote working.",
    seats: "1 Seat",
    price: "From ₹75/pp",
    icon: UserRound,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD5mT7FvVg2EaeJ-RVuKApk05X6PjNmZvv5gN8ipafa1mN2uMvJr8xv_RjkjF0giOUDylMkChU2f8qe8mNm0zQIQLeSFN6oAZZbGFeqgzfxEoffjtFykZiegpvDp9efGdVkfkxx2tg91fxXi1Qi6LUm2HwCrBGouZxsrOZd5JgtYyGijmgLTHiIR7juOZFQBCghgnvBwiYF6v_t8zKr3AwZbHFdKCI-zwOABFaTVZk_8f7HgFCpSmYzxw",
    alt: "A tranquil and productive workspace setting in a quiet corner of a modern bistro.",
  },
];

const trustItems = [
  {
    title: "Instant Confirmation",
    description: "Your table is locked in seconds with real-time availability sync.",
    icon: CalendarCheck2,
  },
  {
    title: "Secure Reservations",
    description: "Encrypted booking system protecting your personal dining data.",
    icon: ShieldCheck,
  },
  {
    title: "Earn Bite Points",
    description: "Unlock exclusive rewards and tasting menus with every visit.",
    icon: Sparkles,
  },
];

export default function ReservePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedExperience, setSelectedExperience] = useState('Family & Friends');
  const [showProfile, setShowProfile] = useState(false);

  const openModal = (experience) => {
    setSelectedExperience(experience);
    setModalOpen(true);
  };

  return (
    <>
      <main className="relative overflow-hidden bg-background text-on-surface">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[28rem] bg-[radial-gradient(circle_at_top,_rgba(131,106,58,0.14),_transparent_40%),linear-gradient(180deg,rgba(253,248,247,1)_0%,rgba(246,236,236,0.55)_100%)]" />
        <div className="pointer-events-none absolute left-0 top-48 -z-10 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-[30rem] -z-10 h-80 w-80 rounded-full bg-secondary-fixed/35 blur-3xl" />

        <section className="px-margin-mobile pb-12 pt-20 sm:pt-24 lg:px-margin-desktop lg:pb-16 lg:pt-28">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <p className="font-label-caps text-sm uppercase tracking-[0.28em] text-burgundy/70">
              Reserve Your Table
            </p>
            <h1 className="mt-5 font-headline-xl text-4xl leading-tight text-burgundy sm:text-5xl lg:text-headline-xl">
              Perfect seating for every occasion.
            </h1>

            <div className="mt-7 flex items-center gap-4">
              <span className="h-px w-16 bg-outline-variant/40" />
              <Sparkles className="h-5 w-5 text-accent-gold" />
              <span className="h-px w-16 bg-outline-variant/40" />
            </div>

            <div className="mt-8 space-y-3">
              <p className="font-headline-md text-2xl text-burgundy sm:text-[2rem]">
                Choose Your Experience
              </p>
              <p className="font-label-caps text-sm uppercase tracking-[0.32em] text-charcoal/70 sm:text-base">
                Select the type of seating that suits your visit
              </p>
            </div>
          </div>
        </section>

        <section className="px-margin-mobile pb-20 lg:px-margin-desktop lg:pb-28">
          <div className="mx-auto grid max-w-container-max gap-gutter md:grid-cols-3">
            {experienceCards.map((card) => {
              const Icon = card.icon;

              return (
                <article
                  key={card.title}
                  className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-black/5 bg-white/80 shadow-[0_24px_60px_rgba(92,6,28,0.08)] backdrop-blur-sm transition-transform duration-500 hover:-translate-y-2"
                >
                  <div className="relative h-80 overflow-hidden bg-rose-light">
                    <div className="absolute inset-0 bg-burgundy/10 transition-colors duration-500 group-hover:bg-transparent" />
                    <img
                      src={card.image}
                      alt={card.alt}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  <div className="flex flex-1 flex-col px-7 pb-7 pt-6 sm:px-8 sm:pb-8">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/6 text-burgundy shadow-inner">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="mt-4 text-center">
                      <h2 className="font-headline-md text-2xl text-burgundy">
                        {card.title}
                      </h2>
                      <p className="mt-3 font-body-md text-charcoal/80">
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-y border-outline-variant/25 py-4 text-sm text-charcoal/85">
                      <div className="flex items-center gap-2 font-label-caps uppercase tracking-[0.12em]">
                        <Users className="h-4 w-4 shrink-0" />
                        <span>{card.seats}</span>
                      </div>
                      <span className="h-4 w-px bg-outline-variant/80" />
                      <div className="flex items-center gap-2 font-label-caps uppercase tracking-[0.12em]">
                        <IndianRupee className="h-4 w-4 shrink-0" />
                        <span>{card.price}</span>
                      </div>
                    </div>

                    {/* Reserve Now button — same appearance (variant="cta"), onClick opens modal */}
                    <Button
                      variant="cta"
                      className="mt-6 w-full"
                      onClick={() => openModal(card.title)}
                    >
                      Reserve Now
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="px-margin-mobile pb-20 lg:px-margin-desktop lg:pb-28">
          <div className="mx-auto max-w-container-max rounded-[32px] border border-outline-variant/10 bg-white/55 px-6 py-8 shadow-[0_24px_60px_rgba(92,6,28,0.06)] backdrop-blur-sm sm:px-10 sm:py-10 lg:px-12">
            <div className="grid gap-8 md:grid-cols-3 md:gap-10">
              {trustItems.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex items-start gap-5 text-left">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary/6 text-burgundy">
                      <Icon className="h-7 w-7" />
                    </div>
                    <div>
                      <h3 className="font-headline-md text-xl text-burgundy">
                        {item.title}
                      </h3>
                      <p className="mt-2 font-body-md text-charcoal/80">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

      </main>

      {/* Reservation Modal — rendered via portal */}
      <ReservationModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        initialExperience={selectedExperience}
        onViewProfile={() => {
          // Signal Navbar to open profile — we use a custom event
          window.dispatchEvent(new CustomEvent('kb:openProfile'));
        }}
      />
    </>
  );
}