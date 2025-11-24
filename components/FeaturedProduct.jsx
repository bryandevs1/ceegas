import React from "react";
import { assets } from "@/assets/assets";
import Image from "next/image";

const products = [
  {
    id: 1,
    image: assets.feature1, // Replace with actual gas-related image
    title: "Reliable Gas Supply",
    description:
      "Get clean, affordable cooking gas delivered straight to your home—fast and safely.",
  },
  {
    id: 2,
    image: assets.feature2,
    title: "Premium Accessories",
    description:
      "Shop premium burners, regulators, hoses, and fittings built for safety and durability.",
  },
  {
    id: 3,
    image: assets.feature3,
    title: "Perfect Fit",
    description:
      "Find the right gas cylinder size for your home or business with confidence.",
  },
];

const FeaturedProduct = () => {
  return (
    <div className="mt-14 mb-14">
      <div className="flex flex-col items-center">
        <p className="text-3xl font-medium">Our Gas Solutions</p>
        <div className="w-28 h-0.5 bg-orange-600 mt-2"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-14 mt-12 md:px-14 px-4">
        {products.map(({ id, image, title, description }) => (
          <div key={id} className="relative group overflow-hidden rounded-lg">
            {/* Image */}
            <Image
              src={image}
              alt={title}
              className="w-full h-auto object-cover transform group-hover:scale-105 transition duration-500"
            />
            {/* Dark overlay/tint */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/25 transition duration-500"></div>
            {/* Text content */}
            <div className="absolute bottom-8 left-8 text-white space-y-2 z-10 transform group-hover:-translate-y-4 transition duration-500">
              <p className="font-medium text-xl lg:text-2xl">{title}</p>
              <p className="text-sm lg:text-base leading-5 max-w-60">
                {description}
              </p>
              <button className="flex items-center gap-1.5 bg-orange-600 px-4 py-2 rounded hover:bg-orange-500 transition">
                Buy now
                <Image
                  className="h-3 w-3"
                  src={assets.redirect_icon}
                  alt="Redirect Icon"
                />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedProduct;
