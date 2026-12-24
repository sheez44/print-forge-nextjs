import models from "@/app/data/models.json";
import Image from "next/image";
import heartSvg from "@/public/heart.svg";

export default async function Models() {
  return (
    <main className="container mx-auto px-5 py-10">
      <h1 className="mb-10 font-bold text-4xl">3D Models</h1>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-8 lg:gap-10 xl:gap-x-10 xl:gap-y-14 items-stretch">
        {models.map((model) => (
          <li
            key={model.id}
            className="flex flex-col h-full rounded-lg border border-[#A1A1A1] overflow-hidden transition duration-100 hover:-translate-y-2 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:transform-none"
          >
            <Image
              src={model.image}
              width={267}
              height={267}
              alt={model.name}
              className="w-full aspect-square object-cover"
            />

            <div className="p-4 flex flex-col flex-1 gap-4">
              <h2 className="font-bold text-xl">{model.name}</h2>

              <p className="text-lg">{model.description}</p>

              <span className="inline-block rounded-full border border-[#A1A1A1] px-3 text-[16px] w-fit">
                {model.category}
              </span>

              <div className="flex items-center gap-x-1 mt-auto">
                <Image src={heartSvg} width={18} height={15} alt="heart icon" />
                <span className="text-[#606060] text-[14px]">
                  {model.likes}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
