import useMobileDeviceDetection from "hooks/useMobileDetection";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface NavBrandProps {
  isScrolled?: boolean;
  className?: string;
}

const NavBrand = ({ isScrolled = false, className = "" }: NavBrandProps) => {
  const isMobile = useMobileDeviceDetection();
  return (
    <div
      className={`select-none flex items-center ${
        isMobile ? "cursor-default" : "cursor-pointer"
      } ${className}`}
    >
      <Link href={"/"} passHref>
        <div
          className={`relative flex items-center transition-all duration-300 ${
            isScrolled
              ? "w-[40px] h-[40px] lg:w-[64px] lg:h-[64px]"
              : "w-[60px] h-[60px] lg:w-[120px] lg:h-[120px]"
          }`}
        >
          <Image
            src={"/images/logo_sagara_putih.png"}
            layout="fill"
            alt="company brand"
            objectFit="contain"
            priority
          />
        </div>
      </Link>
    </div>
  );
};

export default NavBrand;
