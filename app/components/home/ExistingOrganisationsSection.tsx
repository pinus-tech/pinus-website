import Image from "next/image";

/** Existing content preserved until Dilbert supplies OrganisationsSection. */
export default function ExistingOrganisationsSection() {
  return <section id="organisations" aria-label="PINUS organisations" className="mx-auto max-w-screen-lg px-6 py-16 md:px-10">
          <h2 className="text-2xl font-bold text-center text-[#727272] md:text-5xl md:mt-10">
            Our Ad-Hoc Organisations
          </h2>
          <div className="flex flex-col items-centre gap-5 w-full">
            <div className="w-full relative aspect-video rounded-3xl overflow-hidden shadow-xl">
              <Image
                src="/adhoc-thumbnail-latest-nuansa.jpeg"
                fill
                alt="Picture of nuansa"
                className="w-full h-full top-0 left-0 object-cover"
              />
            </div> 
            <div className="flex flex-col items-center gap-1 text-center">
              <div className="text-xl font-bold text-[#9D8270] md:text-3xl">
                NUANSA
              </div>
              <div className="text-lg font-bold text-center italic text-[#866C49] md:text-3xl">
                Cultural Productions
              </div>
            </div>
          </div>
          <div className="flex flex-col items-centre gap-5 mt-10 w-full">
            <div className="w-full relative aspect-video rounded-3xl overflow-hidden shadow-xl">
              <Image
                src="/adhoc-thumbnail-latest-mkp.jpeg"
                fill
                alt="Picture of mkp"
                className="w-full h-full top-0 left-0 object-cover"
              />
            </div> 
            <div className="flex flex-col items-center gap-1 text-center">
              <div className="text-xl font-bold text-[#9D8270] md:text-3xl">
                Misi Kami Peduli
              </div>
              <div className="text-lg font-bold text-center italic text-[#866C49] md:text-3xl">
                Volunteering Initiative
              </div>
            </div>
          </div>
          <div className="flex flex-col items-centre gap-5 mt-10 w-full">
            <div className="w-full relative aspect-video rounded-3xl overflow-hidden shadow-xl">
              <Image
                src="/adhoc-thumbnail-angklung.jpg"
                fill
                alt="Picture of angklung"
                className="w-full h-full top-0 left-0 object-cover"
              />
            </div> 
            <div className="flex flex-col items-center gap-1 text-center">
              <div className="text-xl font-bold text-[#9D8270] md:text-3xl">
                NUS CAC Angklung Ensemble
              </div>
              <div className="text-lg font-bold text-center italic text-[#866C49] md:text-3xl">
                NUS Cultural Activity Club
              </div>
            </div>
          </div>          

  </section>;
}
