import Image from "next/image";

import HeroImageSquare from "@/public/hero-image-square.png";

export default function About() {
  return (
    <main>
      <section className="container mx-auto px-4 mb-8">
        <div className="flex flex-col md:grid md:grid-cols-2 gap-8 md:gap-13 items-center ">
          <div className="w-full lg:p-8">
            <Image
              src={HeroImageSquare.src}
              alt="3D printing models showcase"
              width={HeroImageSquare.width}
              height={HeroImageSquare.height}
              preload
              className="w-full h-auto"
            />
          </div>
          <div>
            <p className="title-label mb-4">About printforge</p>

            <h1 className="display-title mb-4">Empowering makers worldwide</h1>

            <p className="body-large leading-tight mb-4">
              Founded in 2023, PrintForge has quickly become the go-to platform
              for 3D printing enthusiasts, makers, and professional designers to
              share and discover amazing STL files for 3D printing.
            </p>
            <p className="body-large leading-tight">
              Our mission is to foster a vibrant community where creativity
              meets technology, enabling anyone to bring their ideas to life
              through 3D printing.
            </p>
          </div>
        </div>
      </section>
      <section className="border-y-1 border-border-light mb-8 py-10 ">
        <div className="container mx-auto px-4 flex flex-col gap-6 lg:gap-0 lg:grid md:grid-cols-3 lg:divide-x lg:divide-border-grey">
          <div className="lg:px-12">
            <p className="body-large font-bold flex items-center gap-2 leading-snug mb-4">
              <Image
                src="/stack.svg"
                alt="3D printing models showcase"
                width={32}
                height={32}
              />
              100K+ Models
            </p>
            <p className="leading-none">
              Access our vast library of community-created 3D models, from
              practical tools to artistic creations.
            </p>
          </div>
          <div className="lg:px-12">
            <p className="body-large font-bold flex items-center gap-2 leading-snug mb-4">
              <Image
                src="/globe.svg"
                alt="3D printing models showcase"
                width={32}
                height={32}
              />
              Active Community
            </p>
            <p className="leading-none">
              Join thousands of makers who share tips, provide feedback, and
              collaborate on projects.
            </p>
          </div>
          <div className="lg:px-12">
            <p className="body-large font-bold flex items-center gap-2 leading-snug mb-4">
              <Image
                src="/flag.svg"
                alt="3D printing models showcase"
                width={32}
                height={32}
              />
              Free to Use
            </p>
            <p className="leading-none">
              Most models are free to download, with optional premium features
              for power users.
            </p>
          </div>
        </div>
      </section>
      <section className="max-w-lg mx-auto">
        <h2>Our vision</h2>
        <p>
          At PrintForge, we believe that 3D printing is revolutionizing the way
          we create, prototype, and manufacture. Our platform serves as a bridge
          between designers and makers, enabling the sharing of knowledge and
          creativity that pushes the boundaries of what's possible with 3D
          printing.
        </p>
        <p>
          At PrintForge, we believe that 3D printing is revolutionizing the way
          we create, prototype, and manufacture. Our platform serves as a bridge
          between designers and makers, enabling the sharing of knowledge and
          creativity that pushes the boundaries of what's possible with 3D
          printing.
        </p>
      </section>
    </main>
  );
}
