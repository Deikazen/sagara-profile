import Image from 'next/image'
import React from 'react'

interface TeamCardProps {
  imageSrc: string
  name?: string
  job?: string
}

const TeamCard = ({ imageSrc, name = 'Team Member' }: TeamCardProps) => {
  return (
    <div className="w-full rounded-md overflow-hidden border border-primary/20 shadow-md">
      {/* Container Lanskap (16:9) agar foto tidak gepeng */}
      <div className="w-full aspect-video relative overflow-hidden">
        <Image
          layout="fill"
          objectFit="cover"
          src={imageSrc}
          quality={80}
          alt={name}
        />
      </div>
    </div>
  )
}

export default TeamCard