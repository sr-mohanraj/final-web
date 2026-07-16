import { MapPin } from "lucide-react";
import company from "@/data/company.json";

export function FacilityMap() {
  const address = company.addresses[0];
  const query = encodeURIComponent(address.mapQuery);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {company.addresses.map((addr) => (
        <div
          key={addr.line1}
          className="flex items-start gap-3 rounded-2xl border border-navy-100 bg-white p-5 dark:border-navy-700 dark:bg-navy-800"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-600 dark:bg-navy-700 dark:text-seafoam-400">
            <MapPin className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <p className="font-bold text-navy-800 dark:text-ice-100">{addr.label}</p>
            <p className="mt-1 text-sm text-navy-500 dark:text-ice-300">
              {addr.line1}, {addr.line2}
            </p>
          </div>
        </div>
      ))}
      <div className="overflow-hidden rounded-2xl border border-navy-100 shadow-card dark:border-navy-700 lg:col-span-2">
        <iframe
          title={`Map showing ${address.label}`}
          src={`https://www.google.com/maps?q=${query}&output=embed`}
          className="h-80 w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
