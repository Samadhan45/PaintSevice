import React from 'react';
import HeroSection from '../components/HeroSection';
import ServicesSection from '../components/ServicesSection';
import WhyChooseUs from '../components/WhyChooseUs';
import ProcessTimeline from '../components/ProcessTimeline';
import ProjectGallerySection from '../components/ProjectGallerySection';
import TestimonialsSection from '../components/TestimonialsSection';
import AboutSection from '../components/AboutSection';

const Home = () => {
    return (
        <>
            <HeroSection />
            <AboutSection />
            <ServicesSection />
            <ProjectGallerySection limit={2} />
            <TestimonialsSection />
            <WhyChooseUs />
            <ProcessTimeline />
        </>
    );
};

export default Home;
