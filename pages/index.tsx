import ButtonLink from "components/atoms/Button/ButtonLink";
import LineDivider from "components/atoms/LineDivider";
import FeatureCard from "components/molecules/Card/FeatureCard";
import PageSentence from "components/molecules/PageSentence";
import PricingCard from "components/molecules/Card/PricingCard";
import ProjectCard from "components/molecules/Card/ProjectCard";
import SectionSentence from "components/molecules/SectionSentence";
import LogoList from "components/organisms/LogoList";
import TestimonialList from "components/organisms/TestimonialList";
import PageTemplate from "components/templates/PageTemplate";
import Image from "next/image";
import React from "react";
import { FiFigma, FiCode, FiBox } from "react-icons/fi";
import { RiAiGenerate3dFill } from "react-icons/ri";
import { TbSubmarine } from "react-icons/tb";

import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

const Home = () => {
  return (
    <>
      <PageTemplate title="Home - Collosal">
        {/* Banner Section */}
        <section
          className="flex flex-col gap-10 items-center"
          data-aos="fade-up"
        >
          <div className="w-10/12 md:w-8/12 text-center">
            <PageSentence
              title="We Build. We Develop. We Dive. In The Same Day."
              description="We are committed to fast, high-precision engineering. Our team streamlines development to build, test, and deploy ROV systems on the exact same day, maintaining top-tier standards at every step."
              badge="ROV Under Water"
            />
          </div>
          {/* <div className="flex flex-col gap-6 sm:flex-row w-full sm:w-fit">
            <ButtonLink value="3D Modeling" href="/quote" />
            <ButtonLink
              value="Learn More"
              color="white"
              style="light"
              href="/about"
            />
          </div> */}
        </section>
        {/* Feature List */}
        <section className="grid grid-cols-1 gap-5 md:grid-cols-3 mb-16">
          <Card sx={{ maxWidth: 345, bgcolor: "#a3a3a3" }}>
            <CardMedia
              sx={{ height: 140 }}
              image="/images/member/mech_1.png"
              title="Build / Design"
            />
            <CardContent>
              <Typography gutterBottom variant="h5" component="div">
                Build / Design
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Designing 3D CAD frames, hydrodynamic hulls, and high-efficiency
                thruster layouts.
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{ maxWidth: 345, bgcolor: "#a3a3a3" }}>
            <CardMedia
              sx={{ height: 140 }}
              image="/images/member/if_3.png"
              title="Develop"
            />
            <CardContent>
              <Typography gutterBottom variant="h5" component="div">
                Develop
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Writing custom control software, sensor fusion logic, and
                computer vision processing.
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{ maxWidth: 345, bgcolor: "#a3a3a3" }}>
            <CardMedia
              sx={{ height: 140 }}
              image="/images/dive_rov.jpg"
              title="Dive"
            />
            <CardContent>
              <Typography gutterBottom variant="h5" component="div">
                Dive
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Conducting pool and subsea trials to test real-world buoyancy,
                maneuverability, and stability.
              </Typography>
            </CardContent>
          </Card>
        </section>
        {/* Logo List */}
        <LogoList />
        {/* How We Work */}
        <section className="grid grid-cols-1 gap-6 sm:gap-8 place-items-center lg:grid-cols-2">
          <aside
            className="relative w-full h-[280px] sm:h-[350px] lg:h-[450px] flex items-center justify-center p-2 sm:p-4 overflow-hidden"
            data-aos="fade-right"
          >
            <Image
              src="/images/rov-rbg-removebg-preview.png"
              layout="fill"
              objectFit="contain"
              className="scale-110 sm:scale-105 lg:scale-100 transition-transform duration-300 drop-shadow-2xl"
              alt="ROV Sagara"
              priority
            />
          </aside>
          <aside
            className="text-center sm:w-10/12 lg:text-left lg:w-full"
            data-aos="fade-left"
          >
            <SectionSentence
              title="Systematic Planning, Hydrodynamic Precision, and Wholehearted Execution"
              paragraph="Setiap tahapan pengembangan ROV Sagara diawali dengan kalkulasi mekanika cairan, simulasi kestabilan, dan pembuatan prototipe berbasis standar keteknikan. Kami menguji wahana secara menyeluruh sebelum diterjunkan ke arena kompetisi."
              badge="OUR METHODOLOGY"
            />
          </aside>
        </section>
        {/* Our Teams */}
        <section className="grid grid-cols-1 gap-6 sm:gap-8 place-items-center lg:grid-cols-2">
          <aside className="text-center sm:w-10/12 lg:text-left lg:w-full">
            <div className="space-y-12" data-aos="fade-right">
              <SectionSentence
                title="Multidisciplinary Engineers & Underwater Robotics Enthusiasts"
                paragraph="Tim Sagara terdiri dari mahasiswa lintas disiplin yang berkolaborasi dalam divisi Mekanik, Elektrikal, Software/Computer Vision, serta Operasional untuk menghasilkan wahana ROV yang tangguh dan andal."
                badge="MEET THE TEAM"
              />
              <ButtonLink
                value="See Our Teams"
                href="/teams"
                size="small"
                color="white"
                style="light"
              />
            </div>
          </aside>

          {/* BAGIAN GAMBAR YANG DIUBAH */}
          <aside
            className="w-full relative sm:w-8/12 lg:w-full h-[400px] lg:h-[500px]"
            data-aos="fade-left"
          >
            {/* Tampil hanya di Mobile, sembunyi di Desktop (lg) */}
            <div className="block lg:hidden w-full h-full relative">
              <Image
                src="/images/photo-collage.mobile.png"
                layout="fill"
                objectFit="contain"
                alt="Code editor and UI Editing popup mobile"
              />
            </div>

            {/* Tampil hanya di Desktop (lg), sembunyi di Mobile */}
            <div className="hidden lg:block w-full h-full relative">
              <Image
                src="/images/photo-collage.desktop.png"
                layout="fill"
                objectFit="contain"
                alt="Code editor and UI Editing popup desktop"
              />
            </div>
          </aside>
        </section>
        <LineDivider />
        {/* Our Projects */}
        {/* <section className="flex flex-col gap-16 items-center">
          <div
            className="text-center sm:w-10/12 md:w-8/12 lg:w-6/12"
            data-aos="zoom-in-up"
          >
            <SectionSentence
              title="Innovative Underwater Robotics Built for High-Precision Missions"
              badge="ROV DEVELOPMENT"
            />
          </div>
          <div className="w-full grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-5">
            <div data-aos="flip-left">
              <ProjectCard
                title="The Desktop App Landing Page"
                description="A landing page for desktop app"
                image="/images/github-logo.svg"
              />
            </div>
            <div data-aos="flip-right">
              <ProjectCard
                title="The Mobile App Landing Page"
                description="A landing page for mobile app"
                bottomSquareSize="big"
              />
            </div>
          </div>
        </section> */}
        {/* Prices */}
        {/* <section className="flex flex-col gap-16 items-center">
          <div
            className="text-center sm:w-10/12 md:w-8/12 lg:w-6/12"
            data-aos="zoom-in-up"
          >
            <SectionSentence
              title="What do you need? Choose a service that can help you"
              badge="GET STARTED"
            />
          </div>
          <div className="w-full grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            <div data-aos="fade-up-right">
              <PricingCard
                price="1200$"
                title="UI Design"
                features={[
                  '10 design pages',
                  'Well-documented',
                  '4 revisions',
                  '$100/additional page',
                ]}
              />
            </div>
            <div data-aos="fade-up" data-aos-delay="300">
              <PricingCard
                price="5000$"
                title="Development"
                features={[
                  'Web & Mobile',
                  'Well-documented',
                  '8 revisions',
                  '$1000/additional page',
                ]}
              />
            </div>
            <div data-aos="fade-up-left">
              <PricingCard
                price="3000$"
                title="Maintenance"
                features={[
                  'Daily backup',
                  '3 hours of maintenance',
                  'Including fixing',
                  '$50/additional hour',
                ]}
              />
            </div>
          </div>
        </section> */}
        {/* Testimonial */}
        {/* <section className="flex flex-col gap-16 items-center"> */}
        {/* <div className="text-center sm:w-10/12 md:w-8/12 lg:w-6/12" data-aos="zoom-in-up">
            <SectionSentence
              title="Help Us Grow: Share Your Feedback & Thoughts with Sagara ROV"
              badge="FEEDBACK & SUGGESTIONS"
            />
          </div> */}
        {/* <div className="w-full" data-aos="fade-up">
            <TestimonialList />
          </div> */}
        {/* </section> */}
      </PageTemplate>
    </>
  );
};

export default Home;
