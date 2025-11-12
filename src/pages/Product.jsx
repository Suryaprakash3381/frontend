import React from "react";
import Header from "../components/Header.jsx";

// Example JSON data (you can move this to a separate file like productData.js)
const products = [
  {
    id: 1,
    name: "Structural Steel",
    description:
      "High-strength steel beams, channels, and angles used for large-scale construction and industrial frameworks.",
    image: "https://ajmarshall.com/wp-content/uploads/2023/10/high-strength-structural-steel-benefits-ajmarshall-uk.webp",
  },
  {
    id: 2,
    name: "TMT Bars (Rebars)",
    description:
      "Thermo Mechanically Treated bars designed for reinforced concrete structures with superior durability and flexibility.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXmEacgnpGoUdqprqLdKSXfOHdKew82OAPQw&s",
  },
  {
    id: 3,
    name: "Steel Sheets & Plates",
    description:
      "Precision-rolled sheets and plates used in manufacturing, fabrication, and structural applications.",
    image: "https://5.imimg.com/data5/SELLER/Default/2024/4/411547349/GU/WB/QC/4947466/carbon-steel-sheets.jpg",
  },
  {
    id: 4,
    name: "Pipes & Tubes",
    description:
      "Durable and corrosion-resistant steel pipes and tubes for construction, plumbing, and gas applications.",
    image: "https://www.aonesteelgroup.com/wp-content/uploads/2022/01/know-your-product-1.jpg",
  },
  {
    id: 5,
    name: "Steel Coils",
    description:
      "Hot rolled, cold rolled, and galvanized steel coils with precise surface finish and consistent thickness.",
    image: "https://cpimg.tistatic.com/09966632/b/4/Stainless-Steel-316-Coil..jpg",
  },
  {
    id: 6,
    name: "Custom Fabrication",
    description:
      "Laser cutting, bending, and welding solutions for customized steel components built to your exact specs.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGy35jLVhuM2v9wgPV85NrHhhMiSYC1JlYhw&s",
  },
];

function Product() {
  return (
    
    <div className="product px-6 py-12 bg-gradient-to-br from-black to-gray-700 text-white flex flex-col items-center">
        <Header />
      <h1 className="text-3xl font-bold mb-4 mt-4">Our Products.</h1>
      <p className="text-lg text-center max-w-3xl mb-12">
        Explore our diverse range of high-quality steel products designed to
        meet the needs of various industries. From structural steel to specialty
        alloys, we offer solutions that combine strength, durability, and
        innovation.
      </p>

      <div className="flex flex-col gap-12 w-full max-w-5xl">
        {products.map((product) => (
          <div
            key={product.id}
            className="flex flex-col md:flex-row items-center gap-8 bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition duration-300"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full md:w-1/2 h-64 object-cover rounded-xl"
            />
            <div className="flex flex-col gap-4 text-left">
              <h2 className="text-2xl font-bold">{product.name}</h2>
              <p className="text-gray-300">{product.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Product;
