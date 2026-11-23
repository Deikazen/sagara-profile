import React, { useEffect, useState } from 'react'
import NavBrand from 'components/atoms/NavBrand'
import NavLink from 'components/atoms/NavLink'
import ButtonLink from 'components/atoms/Button/ButtonLink'
import Container from 'components/templates/Container'
import { FiMenu, FiX } from 'react-icons/fi'
import UAParser from 'ua-parser-js'
import useMobileDeviceDetection from 'hooks/useMobileDetection'
import useGetBrowserName from 'hooks/useGetBrowserName'
const NavBar = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const [isScrolled, setIsScrolled] = useState<boolean>(false)
  const browserName = useGetBrowserName()
  const isMobile = useMobileDeviceDetection()
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 150) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  return (
    <>
      <nav
        className={`w-full top-0 left-0 z-50 transition-all duration-300 ${
          isScrolled ? 'fixed pt-3 lg:pt-4' : 'absolute pt-6 lg:pt-8'
        }`}
      >
        <Container>
          <div
            className={`${
              browserName == 'Firefox' ? 'bg-gray-900' : 'bg-light'
            } backdrop-blur-3xl transition-all duration-300 ease-in-out ${
              isOpen
                ? 'rounded-2xl p-5 border border-white/10 shadow-2xl w-full'
                : isScrolled
                ? 'rounded-full py-2.5 lg:py-3.5 px-6 sm:px-10 max-w-5xl xl:max-w-6xl mx-auto shadow-2xl border border-white/10'
                : 'rounded-full py-3 lg:py-5 px-6 lg:px-8 w-full lg:bg-transparent lg:px-0'
            }`}
          >
            <div className="flex flex-col lg:flex-row w-full items-center justify-between">
              {/* Brand & Mobile Burger */}
              <div className="w-full flex flex-row items-center justify-between lg:w-fit">
                <NavBrand isScrolled={isScrolled} />
                <div
                  className="lg:hidden cursor-pointer select-none"
                  onClick={() => setIsOpen(!isOpen)}
                >
                  <div className="text-white text-2xl transition-transform duration-200">
                    {isOpen ? <FiX /> : <FiMenu />}
                  </div>
                </div>
              </div>

              {/* Navigation Links */}
              <div
                className={`${
                  isOpen
                    ? 'flex flex-col space-y-4 pt-4 mt-3 border-t border-white/10 w-full'
                    : 'hidden'
                } lg:flex lg:flex-row lg:space-y-0 lg:space-x-10 xl:space-x-14 lg:items-center lg:w-auto lg:border-none lg:pt-0 lg:mt-0`}
              >
                <NavLink
                  href="/capabilities"
                  value="Capabilities"
                  canActive={true}
                  onClick={() => setIsOpen(false)}
                  isScrolled={isScrolled}
                />
                <NavLink
                  href="/how-we-work"
                  value="How We Work"
                  canActive={true}
                  onClick={() => setIsOpen(false)}
                  isScrolled={isScrolled}
                />
                <NavLink
                  href="/project"
                  value="Project"
                  canActive={true}
                  onClick={() => setIsOpen(false)}
                  isScrolled={isScrolled}
                />
                <NavLink
                  href="/teams"
                  value="Teams"
                  canActive={true}
                  onClick={() => setIsOpen(false)}
                  isScrolled={isScrolled}
                />
                <NavLink
                  href="/about"
                  value="About"
                  canActive={true}
                  onClick={() => setIsOpen(false)}
                  isScrolled={isScrolled}
                />
              </div>
            </div>
          </div>
        </Container>
      </nav>
    </>
  )
}

export default NavBar
