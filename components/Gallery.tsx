import Image from "next/image";
import { galleryImages } from "@/lib/site-data";
import { SectionHeader } from "./SectionHeader";

export function Gallery() {
  return (
    <section id="projectos" className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader title="Projectos e Trabalhos Realizados" description="Registos reais de serviços, equipamentos, instalações e soluções fornecidas pela TIICE." />
        <div className="grid auto-rows-[240px] gap-4 md:grid-cols-3">
          {galleryImages.map((image, index) => (
            <figure
              key={image.src}
              className={`relative overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm ${index === 0 ? "md:col-span-2 md:row-span-2" : ""}`}
            >
              <Image src={image.src} alt={image.alt} fill className="object-cover transition duration-500 hover:scale-105" sizes="(min-width: 768px) 33vw, 100vw" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-4 text-sm font-bold text-white">
                {image.alt}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
