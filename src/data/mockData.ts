export interface Project {
    id: number;
    title: string;
    category: string;
    image: string;
    description: string;
    link: string;
  }
  
  export interface Testimonial {
    id: number;
    name: string;
    role: string;
    company: string;
    content: string;
    avatar: string;
  }
  
  export const projects: Project[] = [
    {
      id: 1,
      title: "Ethereal Commerce",
      category: "E-commerce",
      image: "https://images.unsplash.com/photo-1581529238021-433b692337a1?q=80&w=1000&auto=format&fit=crop",
      description: "A minimalist shopping experience for a luxury fashion brand.",
      link: "https://nille.qodeinteractive.com/landing-page/"
    },
    {
      id: 2,
      title: "Nexus Tech",
      category: "Corporate",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop",
      description: "Modern corporate identity and digital presence for a tech giant.",
      link: "https://nille.qodeinteractive.com/landing-page/"
    },
    {
      id: 3,
      title: "Culinary Art",
      category: "Hospitality",
      image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1000&auto=format&fit=crop",
      description: "Immersive web experience for a Michelin-star restaurant.",
      link: "https://nille.qodeinteractive.com/landing-page/"
    },
    {
      id: 4,
      title: "DevPortfolio",
      category: "Portfolio",
      image: "https://images.unsplash.com/photo-1502945015378-0e284ca1a5be?q=80&w=1000&auto=format&fit=crop",
      description: "A sleek, high-performance portfolio for a senior full-stack developer.",
      link: "https://nille.qodeinteractive.com/landing-page/"
    },
    {
      id: 5,
      title: "CodeMastery",
      category: "Course Landing Page",
      image: "https://images.unsplash.com/photo-1581089786257-d34fe7d9bff6?q=80&w=1000&auto=format&fit=crop",
      description: "Conversion-optimized landing page for an advanced coding bootcamp.",
      link: "https://nille.qodeinteractive.com/landing-page/"
    },
    {
      id: 6,
      title: "ResumeBuilder",
      category: "Resume Site",
      image: "https://images.unsplash.com/photo-1588511986632-592db3d6c81f?q=80&w=1000&auto=format&fit=crop",
      description: "Interactive resume builder with real-time preview and PDF export." , 
      link: "https://nille.qodeinteractive.com/landing-page/"
    },
    {
      id: 7,
      title: "DesignMasterclass",
      category: "Course Landing Page",
      image: "https://images.unsplash.com/photo-1615623705641-db34ad498cc5?q=80&w=1000&auto=format&fit=crop",
      description: "A visually stunning landing page for a graphic design masterclass." ,
      link: "https://nille.qodeinteractive.com/landing-page/"
    },
    {
      id: 8,
      title: "CreativeCV",
      category: "Interactive Resume",
      image: "https://images.unsplash.com/photo-1706700392626-5279fb90ae73?q=80&w=1000&auto=format&fit=crop",
      description: "A unique, interactive CV website for a creative director.",  
      link: "https://nille.qodeinteractive.com/landing-page/"
    }
  ];
  
  export const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Lorenah Amani",
      role: "Marketing Director",
      company: "Luxe Co.",
      content: "Ornava transformed our digital presence. The attention to detail and smooth animations are unmatched.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
    },
    {
      id: 2,
      name: "Michael Mwaura",
      role: "CEO",
      company: "Nexus Tech",
      content: "Professional, creative, and technically brilliant. The team delivered beyond our expectations.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop"
    }
  ];
  