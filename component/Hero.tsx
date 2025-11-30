import React from 'react'
import Image from 'next/image'

const Hero = () => {
  return (
    <div>
        <div className="relative w-full h-[400px]">
        <Image
            src="/featured.png"
            alt="Hero Image"
            fill
            className="object-contain p-8"
        />
        </div>


    </div>
  )
}

export default Hero