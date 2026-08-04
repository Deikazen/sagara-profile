import Text from 'components/atoms/Text'
import Image from 'next/image'
import React from 'react'

interface TeamCardProps {
  imageSrc: string
  name: string
  job: string
}

const TeamCard = ({ imageSrc, job, name }: TeamCardProps) => {
  return (
    <div className="w-full rounded-md overflow-hidden">
      {/* Container dengan rasio lanskap 16:9 */}
      <div className="w-full aspect-video relative overflow-hidden">
        <Image
          layout="fill"
          objectFit="cover"
          src={imageSrc}
          quality={80}
          alt={name}
        />
      </div>

      <div className="w-full bg-light px-8 py-7 grid gap-2">
        <Text textStyle="TeamName" value={name} />
        <Text textStyle="TeamJob" value={job} />
      </div>
    </div>
  )
}

export default TeamCard