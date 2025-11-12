import React from 'react'
import Header from "../components/Header.jsx";



const TeamData = [
  {
    id: 1,
    name: "Rajesh Kumar",
    role: "Managing Director",
    image: "https://randomuser.me/api/portraits/men/12.jpg",
    description: "Leads company strategy and oversees all operations to ensure excellence in every steel product."
  },
  {
    id: 2,
    name: "Anita Verma",
    role: "Head of Production",
    image: "https://randomuser.me/api/portraits/women/14.jpg",
    description: "Supervises the manufacturing process to maintain precision, safety, and top-tier quality standards."
  },
  {
    id: 3,
    name: "Amit Sharma",
    role: "Quality Control Engineer",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    description: "Ensures every batch of steel meets international strength and durability benchmarks."
  },
  {
    id: 4,
    name: "Priya Singh",
    role: "Design Engineer",
    image: "https://randomuser.me/api/portraits/women/47.jpg",
    description: "Focuses on innovative designs and custom steel structures that align with client specifications."
  }
];


function Team() {
  return (
    <>
     
      <div className="team min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 to-black text-white py-16 px-6">
        
        <h1 className="text-4xl font-bold mb-8">Meet Our Experts.</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 w-full max-w-6xl">
          {TeamData.map((member) => (
            <div key={member.id} className="bg-gray-800 rounded-lg p-6 flex flex-col items-center text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold">{member.name}</h3>
                <p className="text-gray-400">{member.role}</p>
                <p className="mt-2 text-gray-300">{member.description}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default Team
