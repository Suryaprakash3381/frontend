import React from 'react'
import Header from '../components/Header.jsx'
import About from '../assets/About.png'

function Home() {
  return (
    <>
    
    <div className="container flex flex-col items-center  min-h-screen px-4  bg-gradient-to-br from-black to-gray-500">
      <Header />
      <div className=" flex flex-col items-center justify-center text-center mt-20 gap-6">
        <h1 className="text-white text-8xl font-extrabold">Building the future with the strength of steel.</h1>
        <p className="text-gray-400 text-2xl max-w-3xl mt-6">
          We are a leading steel manufacturer and supplier committed to delivering high-quality steel products that power industries, infrastructure, and innovation across the globe.
        </p>

        <div className="button">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full shadow-lg transition duration-300 mt-3">
            Explore Our Products
          </button>
        

        </div>
      </div>
       <img src={About} alt="About us"  className='h-50 w-50'/>
        <p className='text-center mt-6 mb-10 max-w-5xl text-lg text-white'>
         We pride ourselves on our unwavering commitment to quality, innovation, and customer satisfaction. With decades of experience in the steel industry, we have established ourselves as a trusted partner for businesses worldwide. Our state-of-the-art manufacturing facilities and rigorous quality control processes ensure that every product we deliver meets the highest standards of excellence. Whether you're in construction, automotive, or manufacturing, FastChat Steel is your reliable source for premium steel solutions that drive success.
        </p>

     
    </div>

   
     


      
    </>
  )
}

export default Home

