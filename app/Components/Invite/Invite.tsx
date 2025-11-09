import React from 'react'

const Invite = () => {
  return (
   <section
      className="relative flex items-center justify-center h-[80vh] bg-cover bg-center"
      style={{
        backgroundImage: "url('/Ceremonybg.jpeg')", // your uploaded image
      }}
    >
      {/* Overlay for text readability */}
      <div className="absolute inset-0 bg-white/40"></div>

      {/* Text Section */}
      <div className="relative text-center text-[#000000] drop-shadow-md">
        <h2 className="text-5xl sm:text-6xl font-serif font-bold mb-3">
          Join Us
        </h2>
        <p className="text-2xl sm:text-3xl font-light">
          We Hope You Can Make It!
        </p>
      </div>
    </section>
  )
}

export default Invite