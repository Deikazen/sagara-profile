import LineDivider from 'components/atoms/LineDivider'
import Image from 'next/image'
import React from 'react'

const LogoList = () => {
  return (
    <>
      <section className="py-8 m-0 flex flex-row flex-wrap place-items-center justify-around gap-4 md:gap-0 border-y border-borderLight" data-aos='fade-left'>
        <div className="">
          <Image
            src={'/images/nvidia-logo-svgrepo-com.svg'}
            width={350}
            height="100"
            alt="nvidia logo"
          />
        </div>
        <div className="">
          <Image
            src={'/images/blueos-banner.svg'}
            width={250}
            height="100 "
            alt="Blue Os Logo"
          />
        </div>
        <div className="">
          <Image
            src={'/images/pixhawk.svg'}
            width={250}
            height="100"
            alt="google logo"
          />
        </div>
        <div className="">
          <Image
            src={'/images/cockpit-banner.png'}
            width={250}
            height="70"
            alt="microsoft logo"
          />
        </div>
        {/* <div className="">
          <Image
            src={'/images/docker2.png'}
            width={250}
            height="100"
            alt="facebook logo"
          />
        </div> */}
      </section>
    </>
  )
}

export default LogoList
