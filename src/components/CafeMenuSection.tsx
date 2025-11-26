"use client";

import { useRef, useState, MouseEvent } from "react";
import {
  faBowlFood,
  faCheese,
  faMartiniGlassCitrus,
  faMugSaucer,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function CafeMenuSection() {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const isDownRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);

  const listMenu = [
    {
      category: "Coffee",
      icon: faMugSaucer,
      item: [
        {
          title: "Cafe Latte",
          price: 22000,
          imageUrl: "/images/menu/cafe-latte.jpg",
        },
        {
          title: "Cappuccino",
          price: 23000,
          imageUrl: "/images/menu/cappuccino.jpg",
        },
        {
          title: "Americano",
          price: 20000,
          imageUrl: "/images/menu/americano.jpg",
        },
        {
          title: "Caramel Macchiato",
          price: 26000,
          imageUrl: "/images/menu/caramel-macchiato.jpg",
        },
        {
          title: "Vanilla Latte",
          price: 24000,
          imageUrl: "/images/menu/vanilla-latte.jpg",
        },
      ],
    },
    {
      category: "Non Coffee",
      icon: faMartiniGlassCitrus,
      item: [
        {
          title: "Jus Mangga",
          price: 18000,
          imageUrl: "/images/menu/jus-mangga.jpg",
        },
        {
          title: "Lemon Tea",
          price: 15000,
          imageUrl: "/images/menu/lemon-tea.jpg",
        },
        {
          title: "Lychee Tea",
          price: 17000,
          imageUrl: "/images/menu/lychee-tea.jpg",
        },
        {
          title: "Strawberry Fizz",
          price: 19000,
          imageUrl: "/images/menu/strawberry-fizz.jpg",
        },
        {
          title: "Mineral Water",
          price: 8000,
          imageUrl: "/images/menu/mineral-water.jpg",
        },
      ],
    },
    {
      category: "Cake",
      icon: faCheese,
      item: [
        {
          title: "Croissant Butter",
          price: 20000,
          imageUrl: "/images/menu/croissant-butter.jpg",
        },
        {
          title: "Chocolate Brownies",
          price: 22000,
          imageUrl: "/images/menu/brownies.jpg",
        },
        {
          title: "Cheesecake Slice",
          price: 25000,
          imageUrl: "/images/menu/cheesecake.jpg",
        },
        {
          title: "Red Velvet Slice",
          price: 26000,
          imageUrl: "/images/menu/red-velvet.jpg",
        },
      ],
    },
    {
      category: "Foods",
      icon: faBowlFood,
      item: [
        {
          title: "Nasi Goreng Spesial",
          price: 28000,
          imageUrl: "/images/menu/nasi-goreng.jpg",
        },
        {
          title: "Mie Goreng Jawa",
          price: 25000,
          imageUrl: "/images/menu/mie-goreng.jpg",
        },
        {
          title: "Chicken Katsu Rice Bowl",
          price: 32000,
          imageUrl: "/images/menu/chicken-katsu.jpg",
        },
        {
          title: "Beef Teriyaki Rice Bowl",
          price: 34000,
          imageUrl: "/images/menu/beef-teriyaki.jpg",
        },
      ],
    },
  ];

  const activeItems = listMenu[activeCategoryIndex].item;

  function formatIDRPrice({ price }: { price: number }) {
    const formatter = new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    });
    return formatter.format(price);
  }

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (!scrollRef.current) return;
    isDownRef.current = true;

    startXRef.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeftRef.current = scrollRef.current.scrollLeft;
  };

  const handleMouseLeave = () => {
    isDownRef.current = false;
  };

  const handleMouseUp = () => {
    isDownRef.current = false;
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDownRef.current || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startXRef.current) * 1.2; // speed drag
    scrollRef.current.scrollLeft = scrollLeftRef.current - walk;
  };

  return (
    <div className="px-8">
      <section className="flex flex-col items-center gap-8">
        <h2 className="text-4xl font-bold">Best Menu Our Have</h2>

        {/* category – UI sama, cuma ditambah onClick */}
        <div className="flex items-center gap-4 w-full max-w-6xl mx-auto">
          {listMenu.map((item, index) => (
            <button
              key={index}
              onClick={() => {
                setActiveCategoryIndex(index);
                if (scrollRef.current) {
                  scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
                }
              }}
              className="flex items-center border border-hard-border gap-2 py-1 pl-1 pr-4 rounded-full cursor-pointer group hover:bg-foreground duration-300"
            >
              <div className="h-8 aspect-square p-2  rounded-full flex items-center justify-center bg-background duration-300">
                <FontAwesomeIcon icon={item.icon} />
              </div>
              <span className="text-sm group-hover:text-background">
                {item.category}
              </span>
            </button>
          ))}
        </div>

        {/* cards – tetap align max-w-6xl, tapi bisa overflow & drag */}
        <div
          ref={scrollRef}
          className="
            flex items-center gap-4 
            w-full max-w-6xl mx-auto 
            overflow-x-auto scrollbar-hide
            cursor-grab
          "
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
        >
          {activeItems.map((item, index) => (
            <div
              key={index}
              className="flex flex-col border border-soft-border gap-2 p-2 rounded-xl w-48 shrink-0"
            >
              <div className="w-full aspect-4/3 bg-muted overflow-hidden rounded-lg">
                <img
                  src={item.imageUrl}
                  alt={item.title + " Image"}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-lg line-clamp-2">{item.title}</span>
              <span className="font-bold mt-2">
                {formatIDRPrice({ price: item.price })}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
