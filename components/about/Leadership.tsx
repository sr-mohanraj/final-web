import Image from "next/image";
import { Reveal } from "../Reveal";
import company from "@/data/company.json";

const leaders = [
  {
    name: company.contact.contactPerson,
    role: "Chairman & Founder of United Enterprises",
    image: "/images/people/leadership-02.jpg",
    imageAlt: "Portrait of Senthil Kumar, Chairman & Founder of United Enterprises, wearing a dark suit",
    bio: "Leads buyer consultations, cold storage planning, and export documentation for new accounts.",
  },
  {
    name: "Mohan Raj",
    role: "Director & Head of Sales and Procurement",
    image: "/images/people/leadership-01.jpg",
    imageAlt: "Portrait of Mohan Raj, Director & Head of Sales and Procurement at United Enterprises",
    bio: "Over a decade of experience in cold chain logistics and seafood export operations across South India.",
  },
];

export function Leadership() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {leaders.map((leader, i) => (
        <Reveal key={leader.name} delay={i * 0.08}>
          <div className="flex items-center gap-4 rounded-2xl border border-navy-100 bg-white p-6 dark:border-navy-700 dark:bg-navy-800">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-navy-100 dark:bg-navy-700">
              {leader.image ? (
                <Image src={leader.image} alt={leader.imageAlt} fill quality={82} sizes="64px" className="object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-display text-xl font-bold text-navy-500 dark:text-ice-300">
                  {leader.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
              )}
            </div>
            <div>
              <p className="font-bold text-navy-800 dark:text-ice-100">{leader.name}</p>
              <p className="text-xs font-medium uppercase tracking-wide text-teal-600 dark:text-seafoam-400">
                {leader.role}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-navy-500 dark:text-ice-300">{leader.bio}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
