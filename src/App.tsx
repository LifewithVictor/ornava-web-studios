import React from 'react';
import { MainLayout } from './layouts/MainLayout';
import { Hero } from './components/Hero';
import { Portfolio } from './components/Portfolio';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';

function App() {
  return (
    <MainLayout>
      <Hero />
      <Portfolio />
      <Testimonials />
      <Contact />
    </MainLayout>
  );
}

export default App;
