import { useLanguage } from "@/contexts/LanguageContext";
import festivalImg from "@/assets/gallery-festival.jpg";
import schoolImg from "@/assets/gallery-school.jpg";
import farmsImg from "@/assets/gallery-farms.jpg";
import panchayatImg from "@/assets/gallery-panchayat.jpg";
import roadImg from "@/assets/gallery-road.jpg";
import watertankImg from "@/assets/gallery-watertank.jpg";

const images = [
  { src: festivalImg, alt: "Village Festival" },
  { src: schoolImg, alt: "School Program" },
  { src: farmsImg, alt: "Farm Fields" },
  { src: panchayatImg, alt: "Panchayat Office" },
  { src: roadImg, alt: "Road Construction" },
  { src: watertankImg, alt: "Water Tank Project" },
];

const GallerySection = () => {
  const { t } = useLanguage();

  return (
    <section id="gallery" className="py-16 bg-card">
      <div className="container">
        <h2 className="text-3xl font-heading font-bold text-center mb-10 text-foreground">{t.galleryTitle}</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img) => (
            <div key={img.alt} className="group relative overflow-hidden rounded-lg">
              <img src={img.src} alt={img.alt} className="w-full h-48 md:h-56 object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors flex items-end">
                <span className="text-primary-foreground font-heading font-semibold text-sm p-3 opacity-0 group-hover:opacity-100 transition-opacity">{img.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
