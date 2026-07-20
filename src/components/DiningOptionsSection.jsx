import Image from "next/image";
import { ArrowRight } from "lucide-react";

const diningOptions = [
  {
    key: "family",
    title: "Family & Friends Dining",
    description:
      "Spacious tables for families and groups to enjoy togetherness and shared platters.",
    seats: "4 - 12 Seats",
    price: "From ₹85/pp",
    image: "/images/family-dining.jpg",
  },
  {
    key: "couples",
    title: "Couples Dining",
    description:
      "Cozy and intimate seating perfect for date nights and special occasions.",
    seats: "2 Seats",
    price: "From ₹120/pp",
    image: "/images/couples-dining.jpg",
  },
  {
    key: "solo",
    title: "Solo Dining",
    description:
      "Comfortable quiet corners for peaceful solo meals and quick premium bites.",
    seats: "1 Seat",
    price: "From ₹70/pp",
    image: "/images/solo-dining.jpg",
  },
];

export default function DiningOptionsSection() {
  return (
    <section className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {diningOptions.map((item) => (
          <article key={item.key} className="rounded-3xl overflow-hidden bg-white shadow-md">
            <div className="relative h-56 sm:h-64">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
                sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
              />
            </div>
            <div className="p-5 sm:p-6 space-y-4">
              <h3 className="font-serif text-2xl font-bold text-burgundy">{item.title}</h3>
              <p className="text-[#3F3335]/80">{item.description}</p>
              <div className="text-xs sm:text-sm font-semibold tracking-wide text-[#3F3335]/70">
                {item.seats} | {item.price}
              </div>
              <button className="w-full rounded-full bg-burgundy text-white py-3 px-5 inline-flex items-center justify-center gap-2">
                Reserve Now <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}