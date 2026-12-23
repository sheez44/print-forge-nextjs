import Image from "next/image";

import HeroImageDesktop from "@/public/hero-image.png";

export default function Home() {
  return (
    <main className="container mx-auto px-5 py-10">
      <div className="flex flex-col md:grid md:grid-cols-2 gap-8 md:gap-13 items-center">
        <div>
          <p className="hidden md:block title-label mb-4">
            Your go-to platform for 3D printing files
          </p>

          <h1 className="display-title mb-4">
            Discover what’s possible with 3D printing
          </h1>

          <p className="leading-tight mb-13">
            Join our community of creators and explore a vast library of
            user-submitted models.
          </p>

          <button className="btn-primary">Browse Models</button>
        </div>

        <div className="w-full">
          <Image
            src={HeroImageDesktop.src}
            alt="3D printing models showcase"
            width={HeroImageDesktop.width}
            height={HeroImageDesktop.height}
            preload
            className="w-full h-auto"
          />
        </div>
      </div>
    </main>
  );
}
