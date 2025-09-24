
import Header from "components/Header";
import Hero from "components/Hero";
import About from "components/About";
import Services from "components/Services";
import GimmickSections from "components/GimmickSections";
import AvatarGimmick from "components/AvatarGimmick";
import WorldCreation from "components/WorldCreation";
import Note from "components/Note";
import ContactUs from "components/ContactUs";
import LinkFooter from "components/LinkFooter";

import Features from "components/Features";
import Section from "components/Section";
import Footer from "components/Footer";
import Customers from "components/Customers";
import Image from "next/image";
import Accordion from "components/Accordion";
import Reviews from "components/Reviews";
import Download from "components/Download";
import LoadingScreen from "components/LoadingScreen";
import React, { useEffect, useState } from 'react';
import Navbar from 'components/Navbar';

export default function Page() {
  //<Header />
  return (
      // <LoadingScreen>
      <div>
        <Navbar/>
        {/* <div className="flex flex-col min-h-screen bg-white dark:bg-black"> */}
        <div className="flex flex-col min-h-screen bg-white">
        <main>
          <Hero />
          <About />
          <Services />
          <GimmickSections/>
          {/* <AvatarGimmick /> */}
          <WorldCreation />
          <Note />
          <ContactUs />
        </main>
        <LinkFooter/>
        {/* <Footer /> */}
        </div>
      </div>
      //{/* </LoadingScreen> */}
  );
}
