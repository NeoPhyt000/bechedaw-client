import Image from "next/image";
import { LinkButton } from "@/components/shared/LinkButton";
import { Reveal } from "@/components/shared/Reveal";

const photos = [
  { src: "/images/hero-sofa.jpg", alt: "Green velvet sofa", shape: "aspect-10/7" },
  { src: "/images/hero-camera.jpg", alt: "White instant camera", shape: "aspect-square" },
  { src: "/images/hero-bicycle.jpg", alt: "White road bicycle", shape: "aspect-square" },
  { src: "/images/hero-headphones.jpg", alt: "Black headphones on a yellow background", shape: "aspect-10/7" },
];

function Photo({ photo }: { photo: (typeof photos)[number] }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl ${photo.shape}`}>
      <Image src={photo.src} alt={photo.alt} fill priority sizes="(min-width: 1024px) 270px, 45vw" className="object-cover" />
    </div>
  );
}

export function Hero({ sellLink }: { sellLink: string }) {
  return (
    <section className="bg-secondary">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-12 lg:grid-cols-2 lg:gap-14 lg:py-16">
        <div>
          <h1 className="text-4xl leading-[1.1] font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Give good things a second home
          </h1>
          <p className="mt-5 max-w-md text-lg text-muted-foreground">
            Buy and sell pre-owned phones, furniture, books and more. Every seller is verified and every listing is
            checked before you see it.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href={sellLink} variant="accent" className="h-12 px-6 text-base">
              Start Selling
            </LinkButton>
            <LinkButton href="/listings" className="h-12 px-6 text-base">
              Explore Listings
            </LinkButton>
          </div>
        </div>

        {/* Two columns with different photo heights, like a pinboard. */}
        <Reveal className="grid grid-cols-2 gap-3 sm:gap-4">
          <div className="space-y-3 sm:space-y-4">
            <Photo photo={photos[0]} />
            <Photo photo={photos[1]} />
          </div>
          <div className="space-y-3 sm:space-y-4">
            <Photo photo={photos[2]} />
            <Photo photo={photos[3]} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
