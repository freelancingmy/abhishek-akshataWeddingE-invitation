import React from 'react'

const Ceremony = () => {
  return (
     <section className="flex flex-col md:flex-row items-center justify-center gap-10 px-6 py-16 bg-[#fff8f0]">
      {/* Left Side Image */}
      <div className="w-full md:w-1/2 flex justify-center">
        <img
          src="/InviteBg.jpeg" // replace with your ceremony image
          alt="Ceremony"
          className="rounded-2xl shadow-2xl w-full max-w-md object-cover"
        />
      </div>

      {/* Right Side Info */}
      <div className="w-full md:w-1/2 flex flex-col items-start text-[#4b2e05] space-y-3">
        <h2 className="text-4xl sm:text-5xl font-bold font-serif tracking-wide">
          Ceremony
        </h2>
        <p className="text-2xl font-medium">12:23 PM</p>
        <p className="text-xl">Arjun Palace Hall, Peth-ishwarpur road </p>
        <a
          href="https://maps.app.goo.gl/CGZTyTvA5fDfbXKc6" // replace with actual map link
          target="_blank"
          rel="noopener noreferrer"
          className="text-lg text-blue-700 font-semibold hover:underline mt-2"
        >
          Map →
        </a>
      </div>
    </section>
  )
}

export default Ceremony