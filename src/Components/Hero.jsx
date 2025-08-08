import React from 'react'
import { IoDiamondSharp } from "react-icons/io5";
import { FaExternalLinkAlt } from "react-icons/fa";
import Spline from '@splinetool/react-spline';


const Hero = () => {
  return (
    <>
    <main className='flex lg:mt-20 flex-col lg:flex-row lg:justify-between
    lg:items-center min-h[calc(90vh-6rem)]'>
        <div className='max-w-xl ml-[5%] z-10 mt-[90%] md:mt-[60%] lg:mt-0'>
            <div className='relative w-[95%] sm:w-48 h-10 bg-gradient-to-r from-[#656565]
            to-[#e99b63] rounded-full'>
                <div className='absolute inset-[3px] bg-black rounded-full flex items-center
                justify-center gap-1'>
                    <IoDiamondSharp />
                    INTR0DUCING
                </div>
            </div>
                
                  <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-wider
                  my-8'>
                        EMAIL FOR
                        <br/>
                        DEVOLOPER
                  </h1>
                  <p className='tracking-wider text-base sm:text-lg text-gray-400  max-w-[25rem] lg:wax-w-[30rem]'>
                    The Best Way To Reach uumans insted odf spam folder,dlever transectional and
                    Merkating email at scale.
                  </p>
                  <div className='flex mt-[50px] gap-x-4'>
                    <a className='border border-[#2a2a2a] py-2 sm:pt-3 lg:px-15 sm:px-10
                  rounded-full sm:text-lg text-sm font-semibold duration-300 hover:bg-[#1a1a1a]' href="http://">
                    Documentation <FaExternalLinkAlt />
                    </a>
                    <a className='border border-[#2a2a2a] lg:8 py-1 sm:pt-3  sm:px-10
                  rounded-full sm:text-lg  font-semibold duration-300 hover:bg-[#1a1a1a]
                  bg-gray-400 text-black hover:text-white' href="http://">
                    GetStarted <FaExternalLinkAlt /></a>
                  </div>
               
        </div>

        {/* 3D ROBOT */}

        <div>
          <Spline className='absolute lg:top-0 top-[-20%] bottom-0 lg:left-[25%] sm:left-[-2%] h-full ' scene="https://prod.spline.design/ghYgJFoQLUG3t3sa/scene.splinecode" />
        </div>
    </main>
    </>
  )
}

export default Hero