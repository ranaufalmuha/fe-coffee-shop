import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";

export default function HeroSection() {
  return (
    <div className="p-4">
      <section className="bg-container w-full max-w-content mx-auto rounded-2xl px-8 py-16 relative overflow-hidden flex">
        <div className="flex w-full max-w-6xl mx-auto z-1">
          {/* left  */}
          <div className="w-2/5 max-lg:w-3/4 max-md:w-full duration-300 flex flex-col gap-4 items-start">
            <h1 className="text-5xl leading-tight text-background">
              Where good Coffee and great Ideas meet!
            </h1>
            <p className="text-background">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Tempora
              nesciunt, cumque odit qui quaerat quidem placeat soluta iste
              doloremque molestias.
            </p>
            <button className="bg-foreground text-background py-1 pr-1 pl-6 my-1 rounded-full flex items-center gap-3 ">
              <span>Lihat Menu</span>
              <div className="aspect-square bg-background w-9 h-9 rounded-full text-foreground p-2">
                <FontAwesomeIcon icon={faArrowRight} />
              </div>
            </button>
          </div>

          {/* right  */}
          <div className=""></div>
        </div>

        <div className="absolute w-full h-full top-0 left-0 z-0 bg-foreground">
          <Image
            src="/img/coffee.avif"
            alt=""
            className="w-full h-full  object-cover opacity-60"
            draggable={false}
            width={1920}
            height={1080}
          />
        </div>
      </section>
    </div>
  );
}
