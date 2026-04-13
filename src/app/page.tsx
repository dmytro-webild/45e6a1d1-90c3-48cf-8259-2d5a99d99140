"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="small"
        sizing="mediumLargeSizeMediumTitles"
        background="grid"
        cardStyle="glass-elevated"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="solid"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Services",
          id: "services",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Results",
          id: "results",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Book Now",
          id: "contact",
        },
      ]}
      brandName="ASPIRE ENHANCEMENTS"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="Aspire to Your Best Self"
      description="Premium aesthetic enhancements across the UK. Professional, personalised, and effective."
      testimonials={[
        {
          name: "Hollie L.",
          handle: "@hollie",
          testimonial: "The most professional and friendly clinician, achieved great results tailored to my needs.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-standing-bathroom_1157-20467.jpg?_wi=1",
          imageAlt: "aesthetic clinic interior clean",
        },
        {
          name: "Georgia T.",
          handle: "@georgia",
          testimonial: "Astounded at the amount of knowledge the practitioner had about these procedures.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/caucasian-woman-going-through-microblading-treatment_23-2149102677.jpg?_wi=1",
          imageAlt: "aesthetic clinic interior clean",
        },
        {
          name: "Elisabeta L.",
          handle: "@elisabeta",
          testimonial: "The team treated me with so much care and warmth. I have felt heard and respected.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautician-spa-beauty-salon-applies-cream-client-s-face-girl-lies-cosmetology-table_343596-4278.jpg?_wi=1",
          imageAlt: "aesthetic clinic interior clean",
        },
        {
          name: "Alexandra V.",
          handle: "@alexandra",
          testimonial: "Extremely impressed and delighted with the consultation and service.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/black-woman-with-short-haircut-studio-shoot-closeup-wearing-glasses-cobra_633478-1581.jpg?_wi=1",
          imageAlt: "aesthetic clinic interior clean",
        },
        {
          name: "Sarah M.",
          handle: "@sarah",
          testimonial: "They made it so easy. I was nervous but the team explained the process perfectly.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/elegant-couple-draws-art-studio_1157-30469.jpg?_wi=1",
          imageAlt: "aesthetic clinic interior clean",
        },
      ]}
      buttons={[
        {
          text: "View Treatments",
          href: "#services",
        },
        {
          text: "Book Today",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/beautiful-woman-standing-bathroom_1157-20467.jpg?_wi=2"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-adult-businesswoman-smiling_23-2148452640.jpg",
          alt: "Portrait of adult businesswoman smiling",
        },
        {
          src: "http://img.b2bpic.net/free-photo/corporate-young-woman-posing-office_23-2148452662.jpg",
          alt: "Corporate young woman posing at the office",
        },
        {
          src: "http://img.b2bpic.net/free-photo/pretty-girl-waiting-hair-coloring_23-2147769779.jpg",
          alt: "Pretty girl waiting for hair coloring",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-young-woman-going-through-microblading-treatment_23-2149238673.jpg",
          alt: "Beautiful young woman going through a microblading treatment",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-smiley-woman-posing_23-2149265857.jpg",
          alt: "Close up smiley woman posing",
        },
      ]}
      avatarText="Trusted by 500+ happy clients"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        {
          title: "Fat Dissolving",
          description: "Non-invasive body contouring for stubborn fat reduction.",
          imageSrc: "http://img.b2bpic.net/free-photo/caucasian-woman-going-through-microblading-treatment_23-2149102677.jpg?_wi=2",
        },
        {
          title: "Dermal Fillers",
          description: "Bespoke volumising treatments for lips and facial contours.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautician-spa-beauty-salon-applies-cream-client-s-face-girl-lies-cosmetology-table_343596-4278.jpg?_wi=2",
        },
        {
          title: "Skin Rejuvenation",
          description: "Intense hydration and lifting with premium skin boosters.",
          imageSrc: "http://img.b2bpic.net/free-photo/black-woman-with-short-haircut-studio-shoot-closeup-wearing-glasses-cobra_633478-1581.jpg?_wi=2",
        },
      ]}
      title="Our Treatments"
      description="Expert aesthetic care tailored to your unique beauty goals."
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="Why Choose Aspire Enhancements"
      buttons={[
        {
          text: "Learn More",
          href: "#contact",
        },
      ]}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Hollie L.",
          role: "Patient",
          testimonial: "Professional, friendly, and great results.",
          imageSrc: "http://img.b2bpic.net/free-photo/elegant-couple-draws-art-studio_1157-30469.jpg?_wi=2",
        },
        {
          id: "2",
          name: "Georgia T.",
          role: "Patient",
          testimonial: "Knowledgeable specialists who care about safety.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-front-view-business-man_23-2148763836.jpg",
        },
        {
          id: "3",
          name: "Elisabeta L.",
          role: "Patient",
          testimonial: "I felt truly heard and respected throughout.",
          imageSrc: "http://img.b2bpic.net/free-photo/studio-portrait-brunette-female-blue-shirt-grey-background_613910-7970.jpg",
        },
        {
          id: "4",
          name: "Alexandra V.",
          role: "Patient",
          testimonial: "Amazing work and quick, effective results.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-portrait-blonde-african-young-women-holding-wooden-frame-front-their-face_23-2148178772.jpg",
        },
        {
          id: "5",
          name: "Sarah M.",
          role: "Patient",
          testimonial: "Everything was made easy, and I felt at ease.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-doctor-sitting-isolated-grey_651396-917.jpg",
        },
      ]}
      title="What Our Patients Say"
      description="Read experiences from those who have achieved their best selves with us."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      text="Ready to aspire to your best self? Book your consultation today and discover our premium aesthetic treatments."
      buttons={[
        {
          text: "Call to Book",
          href: "tel:+441173458901",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="ASPIRE ENHANCEMENTS"
      columns={[
        {
          title: "Clinic Info",
          items: [
            {
              label: "Clifton, Bristol",
              href: "#",
            },
            {
              label: "Locations Nationwide",
              href: "#",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "hello@aspireenh.co.uk",
              href: "mailto:hello@aspireenh.co.uk",
            },
            {
              label: "+44 117 345 8901",
              href: "tel:+441173458901",
            },
          ],
        },
      ]}
      copyrightText="© 2026 Aspire Enhancements. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
