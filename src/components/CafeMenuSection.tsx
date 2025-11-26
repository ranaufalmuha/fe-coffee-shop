import {
  faBowlFood,
  faCheese,
  faMartiniGlassCitrus,
  faMugSaucer,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

export default function CafeMenuSection() {
  const listMenu = [
    {
      category: "Coffee",
      icon: faMugSaucer,
      item: [
        {
          title: "Cafe Latte",
          price: 12000,
          imageUrl: "",
        },
      ],
    },
    {
      category: "Non Coffee",
      icon: faMartiniGlassCitrus,
      item: [
        {
          title: "Jus Mangga",
          price: 12000,
          imageUrl: "",
        },
      ],
    },
    {
      category: "Cake",
      icon: faCheese,
      item: [
        {
          title: "Croasant",
          price: 12000,
          imageUrl: "",
        },
      ],
    },
    {
      category: "Foods",
      icon: faBowlFood,
      item: [
        {
          title: "Nasi Goreng",
          price: 12000,
          imageUrl: "",
        },
      ],
    },
  ];
  return (
    <div>
      <section className="flex flex-col items-center gap-8">
        <h2 className="text-4xl font-bold">Best Menu Our Have</h2>

        {/* category  */}
        <div className="flex items-center gap-4 w-full max-w-6xl mx-auto">
          {listMenu.map((item, index) => (
            <div
              key={index}
              className="flex items-center border gap-2 py-1 pl-1 pr-4 rounded-full"
            >
              <div className="h-8 aspect-square p-2 bg-foreground rounded-full text-background flex items-center justify-center">
                <FontAwesomeIcon icon={item.icon} />
              </div>
              <span className="text-sm">{item.category}</span>
            </div>
          ))}
        </div>

        <div className=""></div>
      </section>
    </div>
  );
}
