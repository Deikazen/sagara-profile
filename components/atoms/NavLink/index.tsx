import Link, { LinkProps } from 'next/link'
import React from 'react'
import { useRouter } from 'next/router'
import useMobileDeviceDetection from 'hooks/useMobileDetection'
interface Props {
  href: string
  value: string
  canActive?: boolean
  onClick?: () => void
  isScrolled?: boolean
}
const NavLink = ({ href, value, canActive = false, onClick, isScrolled = false }: Props) => {
  const router = useRouter()
  const isMobile = useMobileDeviceDetection()
  const isActive = router.pathname === href && canActive

  return (
    <Link href={href} passHref>
      <p
        onClick={onClick}
        className={`select-none transition-all duration-200 py-1 font-medium ${
          isScrolled
            ? 'text-sm lg:text-base xl:text-lg'
            : 'text-base lg:text-lg xl:text-xl'
        } ${
          isActive
            ? 'text-white font-semibold'
            : 'text-white/80 hover:text-white'
        } ${isMobile ? 'cursor-default' : 'cursor-pointer'}`}
      >
        {value}
      </p>
    </Link>
  )
}

export default NavLink
