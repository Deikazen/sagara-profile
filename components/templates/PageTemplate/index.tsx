import NavBar from "components/organisms/NavBar";
import CallOut from "components/organisms/CallOut";
import Footer from "components/organisms/Footer";
import React, { ReactNode } from "react";
import Container from "components/templates/Container";
import Head from "next/head";

interface PageTemplateProps {
  children: ReactNode[] | JSX.Element;
  title?: string;
}
const PageTemplate = ({ children, title = "Collosal" }: PageTemplateProps) => {
  return (
    <>
      <Head>
        <title>{title}</title>
      </Head>
      {/* Navbar Fixed on top */}
      <NavBar />
      {/* Background Polos / Solid */}
      <div className="w-full h-fit min-h-screen bg-slate-900 overflow-x-hidden">
        {/* Space for navbar, because navbar is absolute */}
        <div className="h-[105px] lg:h-[135px]"></div>
        {/* Padding */}
        <Container>
          {children}
          <div data-aos="fade-right">
            <CallOut />
          </div>
          <Footer />
        </Container>
      </div>
    </>
  );
};

export default PageTemplate;
