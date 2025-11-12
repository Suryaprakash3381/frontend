import React from "react";
import Header from "../components/Header.jsx";

const galleryData = [
  {
    id: 1,
    title: "Modern Steel Manufacturing Plant",
    description:
      "Take a look inside our advanced production facility, where high-grade steel is processed using state-of-the-art technology for precision and consistency.",
    image: "https://rockwellautomation.scene7.com/is/image/rockwellautomation/16x9-steel-production-metallurgical-plant-SHS-292901249.2400.jpg",
  },
  {
    id: 2,
    title: "Premium Steel Coils",
    description:
      "Our steel coils are engineered for superior durability and uniform thickness, ready to meet the needs of construction and industrial applications.",
    image: "https://tiimg.tistatic.com/fp/1/008/939/premium-design-polished-steel-coil-102.jpg",
  },
  {
    id: 3,
    title: "Precision Fabrication Unit",
    description:
      "We specialize in custom steel fabrication — cutting, bending, and welding solutions built exactly to project specifications.",
    image: "https://www.kellertechnology.com/wp-content/uploads/2025/05/Group-6.png",
  },
  {
    id: 4,
    title: "Trusted by Top Infrastructure Projects",
    description:
      "Our steel has powered major construction and infrastructure projects across multiple industries, ensuring strength and reliability at every stage.",
    image: "https://sceniccomm.in/wp-content/uploads/2024/05/Scenic-Communication-Webp-Image.webp",
  },
];

function Gallery() {
  return (

    <>
        
   
    <section className="gallery-section bg-gradient-to-br from-gray-900 to-black text-white py-16">
       
       
      <div className="container mx-auto px-6 mt-4">
        {/* Section Header */}
        <div className="text-center mb-16">
           <div className="head ml-[280px]">
            <Header />
           </div>
          <h2 className="text-4xl font-bold mb-4 mt-6 ">Our Gallery</h2>
          <p className="text-lg max-w-3xl mx-auto text-gray-300">
            A closer look at our facilities, products, and craftsmanship that
            define our strength in the steel industry.
          </p>
        </div>

        {/* Alternating Layout */}
        <div className="flex flex-col gap-20">
          {galleryData.map((item, index) => (
            <div
              key={item.id}
              className={`flex flex-col md:flex-row items-center gap-10 ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <div className="md:w-1/2">
                <img
                  src={item.image}
                  alt={item.title}
                  className="rounded-2xl shadow-lg w-full h-80 object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Text */}
              <div className="md:w-1/2 flex flex-col gap-4">
                <h3 className="text-2xl font-bold">{item.title}</h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
     </>
  );
}

export default Gallery;
