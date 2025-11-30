import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const Footer = () => {
  return (
    <div className='bg-gray-800 flex flex-row justify-around items-center py-8 px-4 md:px-16 lg:px-32 gap-8 md:gap-16 '>
      <div className='flex flex-col gap-2 md:gap-8  justify-center '>
        <div className=' flex flex-row items-center '>
          <Link href="/">
            <Image src="/logo.png" alt="Logo" width={45} height={45}/>
          </Link>
            <h1 className='text-whi text-xl text-white md:text-3xl lg:text-4xl font-bold'>ACHRI</h1>
        </div>

        <p className='text-xs md:text-xl text-gray-400 '>ALL RIGHTS RESERVED</p>
        <p className='text-xs md:text-xl text-gray-400 '>2025 ACHRI</p>
      </div>

      <div className='flex flex-col gap-2 md:gap-8  justify-center'>
        <p className='text-xs md:text-xl text-white'>Links</p>
        <p className='text-xs md:text-xl text-gray-400'>Homepage</p>
        <p className='text-xs md:text-xl text-gray-400'>Contact</p>
        <p className='text-xs md:text-xl text-gray-400'>Terms of Services</p>
        <p className='text-xs md:text-xl text-gray-400'>Privacy Policy</p>
      </div>

      <div className='flex flex-col gap-2 md:gap-8  justify-center'>
        <p className='text-xs md:text-xl text-white'>Products</p>
        <p className='text-xs md:text-xl text-gray-400'>All products</p>
        <p className='text-xs md:text-xl text-gray-400'>New arrivals</p>
        <p className='text-xs md:text-xl text-gray-400'>Best sellers</p>
        <p className='text-xs md:text-xl text-gray-400'>Sale</p>
      </div>

      <div className='flex flex-col gap-2 md:gap-8  justify-center'>
        <p className='text-xs md:text-xl text-white'>Company</p>
        <p className='text-xs md:text-xl text-gray-400'>About</p>
        <p className='text-xs md:text-xl text-gray-400'>Contact</p>
        <p className='text-xs md:text-xl text-gray-400'>Blog</p>
        <p className='text-xs md:text-xl text-gray-400'>Affiliate PRogram</p>
      </div>
    </div>
  )
}

export default Footer