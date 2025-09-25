"use client";

import React from "react";

const FoodGourmetHassan: React.FC = () => {
  const dishes = [
    {
      img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?crop=entropy&cs=tinysrgb&fit=max&w=600&q=80",
      title: "Hassan Pasta",
      desc: "Delicious pasta with fresh ingredients."
    },
    {
      img: "https://images.unsplash.com/photo-1562967916-eb82221dfb33?crop=entropy&cs=tinysrgb&fit=max&w=600&q=80",
      title: "Hassan Burger",
      desc: "Juicy burgers curated by Hassan."
    },
    {
      img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?crop=entropy&cs=tinysrgb&fit=max&w=600&q=80",
      title: "Hassan Sushi",
      desc: "Fresh sushi rolls for food lovers."
    },
    {
      img: "https://images.unsplash.com/photo-1604908177542-0e453c5a9f24?crop=entropy&cs=tinysrgb&fit=max&w=600&q=80",
      title: "Hassan Dessert",
      desc: "Sweet treats to satisfy your cravings."
    }
  ];

  const heroImg = "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?crop=entropy&cs=tinysrgb&fit=max&w=1200&q=80";

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="bg-yellow-500 text-white px-8 py-4 flex justify-between items-center shadow-lg">
        <h1 className="text-2xl font-bold">Food Hassan Gourmet</h1>
        <nav className="flex gap-6 font-medium">
          <a href="#dishes" className="hover:underline">Dishes</a>
          <a href="#about" className="hover:underline">About</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative w-full h-64 mt-6 mx-8 rounded-lg overflow-hidden shadow-lg">
        <img
          src={heroImg}
          alt="Food Hassan Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/25 flex flex-col justify-center items-center text-white text-center">
          <h2 className="text-4xl font-bold">Delicious Food by Hassan</h2>
          <p className="mt-2 text-lg">Explore gourmet dishes and recipes.</p>
        </div>
      </section>

      {/* Dishes Section */}
      <section id="dishes" className="p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {dishes.map((dish, i) => (
          <div key={i} className="bg-white shadow-lg rounded-lg overflow-hidden hover:scale-105 transition transform duration-300">
            <img src={dish.img} alt={dish.title} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg">{dish.title}</h3>
              <p className="text-gray-600 mt-2 text-sm">{dish.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="bg-white text-center py-6 text-gray-500 text-sm mt-6 shadow-inner">
        © {new Date().getFullYear()} Food Hassan Gourmet
      </footer>
    </div>
  );
};

export default FoodGourmetHassan;
