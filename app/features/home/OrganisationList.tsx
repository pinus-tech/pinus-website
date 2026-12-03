import Image from "next/image";
import { AD_HOC_ORGANISATIONS } from "@/lib/content/home";

export default function OrganisationList() {
  return (
    <>
      <h2 className="text-2xl font-bold text-center text-[#727272] md:text-5xl md:mt-10">
        Our Ad-Hoc Organisations
      </h2>
      {AD_HOC_ORGANISATIONS.map((organisation, index) => (
        <div
          key={organisation.name}
          className={`flex flex-col items-center gap-5 w-full ${index > 0 ? "mt-10" : ""}`}
        >
          <div className="w-full relative aspect-video rounded-3xl overflow-hidden shadow-xl">
            <Image
              src={organisation.image}
              fill
              sizes="(min-width: 1024px) 944px, 100vw"
              alt={organisation.name}
              className="object-cover"
            />
          </div>
          <div className="flex flex-col items-center gap-1 text-center">
            <h3 className="text-xl font-bold text-[#9D8270] md:text-3xl">
              {organisation.name}
            </h3>
            <p className="text-lg font-bold italic text-[#866C49] md:text-3xl">
              {organisation.description}
            </p>
          </div>
        </div>
      ))}
    </>
  );
}
