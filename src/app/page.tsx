import React from 'react';
import Intro from '@/modules/Intro';
import Work from '@/modules/Work';
import Contact from '@/modules/Contact';
import Footer from '@/modules/Footer';
import Experience from '@/modules/Experience';
import Expertise from '@/modules/Expertise';
import RevealSection from '@/components/RevealSection';

interface Props {}

const Home: React.FC<Props> = () => {
  return (
    <main id="main-content" className="w-full">
      <Intro />
      <RevealSection><Experience /></RevealSection>
      <RevealSection><Expertise /></RevealSection>
      <RevealSection><Work /></RevealSection>
      <RevealSection><Contact /></RevealSection>
      <Footer />
    </main>
  );
};

export default Home;
