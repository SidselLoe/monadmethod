import coastlineCreatives from "@/assets/logo-coastline-creatives.png";
import coinvise from "@/assets/logo-coinvise.png";
import cultureDrivers from "@/assets/logo-culture-drivers.png";
import earnkit from "@/assets/logo-earnkit.png";
import helixMarkets from "@/assets/logo-helix-markets.png";
import infyos from "@/assets/logo-infyos.png";
import pwrHouse from "@/assets/logo-pwr-house.png";
import kintsugiStudio from "@/assets/logo-kintsugi-studio.png";
import polizziMedia from "@/assets/logo-polizzi-media.png";
import ember from "@/assets/logo-ember.png";
import rosebud from "@/assets/logo-rosebud.png";
import ofTheIslands from "@/assets/logo-of-the-islands.png";

const logos = [
  { src: coastlineCreatives, alt: "Coastline Creatives" },
  { src: coinvise, alt: "Coinvise" },
  { src: cultureDrivers, alt: "CultureDrivers" },
  { src: earnkit, alt: "Earnkit" },
  { src: helixMarkets, alt: "Helix Markets" },
  { src: infyos, alt: "Infyos" },
  { src: pwrHouse, alt: "PWR House" },
  { src: kintsugiStudio, alt: "Kintsugi Studio" },
  { src: polizziMedia, alt: "Polizzi Media" },
  { src: ember, alt: "Ember" },
  { src: rosebud, alt: "Rosebud" },
  { src: ofTheIslands, alt: "Of The Islands" },
];

const LogoMarquee = () => {
  return (
    <section className="bg-surface py-[100px] px-8">
      <div className="max-w-[1100px] mx-auto">
        <h2 className="text-3xl sm:text-4xl md:text-[48px] font-normal text-foreground text-center tracking-[-0.025em] mb-10">
          <span className="font-extrabold">Become</span> the upgrade
        </h2>
      </div>

      <div className="overflow-hidden">
        <div className="flex items-center gap-16 animate-marquee">
          {[...logos, ...logos].map((logo, i) => (
            <img
              key={i}
              src={logo.src}
              alt={logo.alt}
              className="flex-shrink-0 [filter:brightness(0)] h-10 sm:h-14 w-auto max-w-[160px] object-contain"
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoMarquee;
