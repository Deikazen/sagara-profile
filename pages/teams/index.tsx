import LineDivider from 'components/atoms/LineDivider'
import Text from 'components/atoms/Text'
import TeamCard from 'components/molecules/Card/TeamCard'
import PageSentence from 'components/molecules/PageSentence'
import SectionSentence from 'components/molecules/SectionSentence'
import PageTemplate from 'components/templates/PageTemplate'
import Image from 'next/image'
import React from 'react'

// Interface Data
interface TeamMember {
  name: string
  division: string
  imageSrc: string
}

interface DivisionData {
  id: string
  badge: string
  title: string
  mainCard: {
    title: string
    division: string
    imageSrc: string
    badgeText?: string
  }
  members: TeamMember[]
}

// Card khusus untuk Foto Utama Divisi (Full Banner Style di Atas)
interface MainTeamCardProps {
  imageSrc: string
  title: string
  division: string
}

const MainTeamCard = ({
  imageSrc,
  title,
  division,
}: MainTeamCardProps) => {
  return (
    <div className="w-full rounded-xl overflow-hidden bg-light border border-primary/40 relative shadow-xl">
      {/* Banner Foto Utama - Lebih Lebar & Tinggi di Desktop */}
      <div className="w-full h-[260px] sm:h-[340px] lg:h-[400px] relative">
        <Image
          layout="fill"
          src={imageSrc}
          quality={90}
          alt={title}
          objectFit="cover"
        />
      </div>
      {/* Bar Keterangan Foto Utama Divisi */}
      <div className="w-full bg-light px-6 sm:px-8 py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-white/10">
        <div>
          <Text textStyle="TeamName" value={title} />
          <Text textStyle="TeamJob" value={division} />
        </div>
      </div>
    </div>
  )
}

const Teams = () => {
  // Data 4 Section Divisi dengan Grammar English Standard
  const divisions: DivisionData[] = [
    {
      id: 'mechanical-engineering',
      badge: 'MECHANICAL ENGINEERING',
      title: 'Mechanical Engineering Division',
      mainCard: {
        title: 'Divisi Mechanical Engineering & Workshop',
        division: 'Tim Utama Perancangan & Fabrikasi Mekanik',
        imageSrc: '/images/member/mechanical_div.jpg',
      },
      members: [
        {
          name: 'Alex Supriyanto',
          division: 'Mechanical Engineering - Lead Mechanical Engineer',
          imageSrc: '/images/member/mech_1.png',
        },
        {
          name: 'Budi Santoso',
          division: 'Mechanical Engineering - CAD Specialist',
          imageSrc: '/images/member/mech_2.png',
        },
        {
          name: 'Candra Wijaya',
          division: 'Mechanical Engineering - Manufacturing Engineer',
          imageSrc: '/images/member/mech_3.jpg',
        },
      ],
    },
    {
      id: 'electrical-engineering',
      badge: 'ELECTRICAL ENGINEERING',
      title: 'Electrical Engineering Division',
      mainCard: {
        title: 'Divisi Electrical Engineering & Systems',
        division: 'Tim Utama Wiring & Embedded Systems',
        imageSrc: '/images/member/electrical_div.jpg',
        badgeText: 'Foto Utama Divisi',
      },
      members: [
        {
          name: 'Dian Permana',
          division: 'Electrical Engineering - Lead Electrical Engineer',
          imageSrc: '/images/member/elec_1.png',
        },
        {
          name: 'Eko Raharjo',
          division: 'Electrical Engineering - PCB & Hardware Specialist',
          imageSrc: '/images/member/elec_2.jpg',
        },
        {
          name: 'Fajar Nugraha',
          division: 'Electrical Engineering - Power Systems Engineer',
          imageSrc: '/images/member/elec_3.png',
        },
      ],
    },
    {
      id: 'software-engineering',
      badge: 'SOFTWARE ENGINEERING',
      title: 'Software Engineering Division',
      mainCard: {
        title: 'Divisi Software Engineering',
        division: 'Tim Utama Pengembang Sistem & Software',
        imageSrc: '/images/member/software_div.jpg',
      },
      members: [
        {
          name: 'Gilang Ramadhan',
          division: 'Software Engineering - Lead Software Engineer',
          imageSrc: '/images/member/if_2.png',
        },
        {
          name: 'Hendra Setiawan',
          division: 'Software Engineering - Frontend Developer',
          imageSrc: '/images/member/if_1.jpg',
        },
        {
          name: 'Indra Kusuma',
          division: 'Software Engineering - Backend Engineer',
          imageSrc: '/images/member/if_3.png',
        },
      ],
    },
    {
      id: 'documentation',
      badge: 'DOCUMENTATION',
      title: 'Documentation Division',
      mainCard: {
        title: 'Divisi Documentation & Public Relations',
        division: 'Tim Utama Dokumentasi & Multimedia',
        imageSrc: '/images/member/documentation_div.jpg',
        badgeText: 'Foto Utama Divisi',
      },
      members: [
        // {
        //   name: 'Joko Widodo',
        //   division: 'Documentation - Head of Documentation',
        //   imageSrc: '/images/team-4.webp',
        // },
        // {
        //   name: 'Kharisma Putri',
        //   division: 'Documentation - Photographer & Videographer',
        //   imageSrc: '/images/team-5.webp',
        // },
        // {
        //   name: 'Lestari Anggraini',
        //   division: 'Documentation - Content & Media Specialist',
        //   imageSrc: '/images/team-6.webp',
        // },
      ],
    },
  ]

  return (
    <PageTemplate title="Teams - Collosal">
      {/* Header Page */}
      <section className="grid place-items-center">
        <div
          className="sm:w-10/12 md:w-8/12 lg:w-6/12 2xl:w-5/12 text-center"
          data-aos="zoom-in-up"
        >
          <PageSentence
            badge="OUR TEAMS"
            title="Anggota Tim Tiap Divisi"
            description="Masing-masing divisi didukung oleh talenta berbakat yang berdedikasi tinggi di bidang Mechanical Engineering, Electrical Engineering, Software Engineering, dan Documentation."
          />
        </div>
      </section>

      <LineDivider />

      {/* 4 Section Divisi */}
      {divisions.map((item, index) => (
        <React.Fragment key={item.id}>
          <section className="grid place-items-center gap-8">
            {/* Judul Section Divisi */}
            <div
              className="sm:w-10/12 md:w-8/12 lg:w-6/12 2xl:w-5/12 text-center"
              data-aos="zoom-in-up"
            >
              <SectionSentence badge={item.badge} title={item.title} />
            </div>

            {/* Container Divisi: Foto Utama di Atas (Banner Full Width), 3 Foto Anggota di Bawah */}
            <div className="w-full space-y-6">
              {/* 1. Foto Utama Divisi (Banner Lebar di Atas) */}
              <div data-aos="fade-up">
                <MainTeamCard
                  imageSrc={item.mainCard.imageSrc}
                  title={item.mainCard.title}
                  division={item.mainCard.division}
                />
              </div>

              {/* 2. 3 Foto Anggota Tim (Grid 3 Kolom di Bawah Foto Utama) */}
              <div className="w-full grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {item.members.map((member, mIdx) => (
                  <div
                    key={mIdx}
                    data-aos="fade-up"
                    data-aos-delay={(mIdx + 1) * 100}
                  >
                    <TeamCard
                      imageSrc={member.imageSrc}
                      name={member.name}
                      job={member.division}
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {index < divisions.length - 1 && <LineDivider />}
        </React.Fragment>
      ))}

      <LineDivider />
    </PageTemplate>
  )
}

export default Teams

