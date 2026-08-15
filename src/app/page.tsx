import React from 'react';
import Intro from '@/modules/Intro';
import Work from '@/modules/Work';
import Contact from '@/modules/Contact';
import Footer from '@/modules/Footer';
import Experience from '@/modules/Experience';
import Expertise from '@/modules/Expertise';

interface Props {}

const Home: React.FC<Props> = () => {
  return (
    <main id="main-content" className="w-full">
      <Intro />
      <Work />
      <Experience />
      <Expertise />
      <Contact />
      <Footer />
    </main>
  );
};

export default Home;
