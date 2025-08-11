import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const OurWork = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const projects = [
    {
      id: 1,
      title: "The Y.A.N.A Method",
      category: "Brand Identity",
      description: "A holistic wellness approach combining mindfulness and natural healing",
      bgColor: "bg-sage",
      textColor: "text-cream"
    },
    {
      id: 2,
      title: "Human Nature",
      category: "Product Design",
      description: "Organic skincare line focused on natural ingredients and sustainable packaging",
      bgColor: "bg-fuchsia-600",
      textColor: "text-charcoal"
    },
    {
      id: 3,
      title: "Free Spirit",
      category: "Digital Experience",
      description: "E-commerce platform for wellness products with immersive user experience",
      bgColor: "bg-muted",
      textColor: "text-foreground"
    },
    {
      id: 4,
      title: "Project Power",
      category: "Mobile App",
      description: "Fitness tracking app with AI-powered workout recommendations",
      bgColor: "bg-accent",
      textColor: "text-accent-foreground"
    },
    {
      id: 5,
      title: "Zooki",
      category: "Packaging Design",
      description: "Innovative supplement brand with vibrant, health-focused packaging",
      bgColor: "bg-secondary",
      textColor: "text-secondary-foreground"
    },
    {
      id: 6,
      title: "Knitted",
      category: "Web Design",
      description: "Sustainable fashion brand showcasing handcrafted knitwear collections",
      bgColor: "bg-primary",
      textColor: "text-primary-foreground"
    }
  ];

  return (
    <div ref={containerRef} className="relative">
      <Navbar />
      
      {/* Fixed header */}
      <div className="fixed top-0 left-0 right-0 z-40 pt-20 pb-2 border px-6 bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-text !text-xl"
          >
            Our Work
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="subheading !text-lg"
          >
            Thoughtfully crafted projects that inspire and elevate
          </motion.p>
        </div>
      </div>

      {/* Stacked sections */}
      <div className="pt-40">
        {projects.map((project, index) => {
          const y = useTransform(
            scrollYProgress,
            [index / projects.length, (index + 1) / projects.length],
            ['0%', '-100%']
          );

          const scale = useTransform(
            scrollYProgress,
            [index / projects.length, (index + 0.5) / projects.length, (index + 1) / projects.length],
            [1, 0.95, 0.9]
          );

          const opacity = useTransform(
            scrollYProgress,
            [index / projects.length, (index + 0.8) / projects.length],
            [1, 0.3]
          );

          return (
            <motion.section
              key={project.id}
              style={{ 
                y: index === 0 ? 0 : y,
                scale,
                opacity: index === projects.length - 1 ? 1 : opacity
              }}
              className={`sticky top-0 min-h-screen flex items-center justify-center ${project.bgColor} ${project.textColor} z-${30 - index}`}
            >
              <div className="max-w-7xl mx-auto px-6 py-20">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                  >
                    <div className="text-lg font-medium mb-4 opacity-70">
                      {String(project.id).padStart(2, '0')}
                    </div>
                    <h2 className="text-6xl lg:text-8xl font-heading font-bold mb-6 leading-none">
                      {project.title}
                    </h2>
                    <div className="text-xl font-medium mb-6 opacity-80">
                      {project.category}
                    </div>
                    <p className="text-xl leading-relaxed mb-8 max-w-lg opacity-90">
                      {project.description}
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-background text-foreground px-8 py-4 rounded-full font-medium hover:shadow-medium transition-all duration-300"
                    >
                      View Project
                    </motion.button>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-soft">
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.5 }}
                        className="w-full h-full bg-background/10 backdrop-blur-sm flex items-center justify-center"
                      >
                        <div className="text-center">
                          <div className="w-24 h-24 rounded-full bg-background/20 mx-auto mb-4 flex items-center justify-center">
                            <div className="w-12 h-12 rounded-full bg-current opacity-60"></div>
                          </div>
                          <div className="text-lg font-medium opacity-80">
                            {project.category}
                          </div>
                        </div>
                      </motion.div>
                    </div>
                    
                    {/* Floating elements */}
                    <motion.div
                      animate={{ 
                        y: [0, -20, 0],
                        rotate: [0, 5, 0]
                      }}
                      transition={{ 
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="absolute -top-8 -right-8 w-16 h-16 rounded-full bg-background/20 backdrop-blur-sm"
                    />
                    <motion.div
                      animate={{ 
                        y: [0, 15, 0],
                        rotate: [0, -3, 0]
                      }}
                      transition={{ 
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1
                      }}
                      className="absolute -bottom-12 -left-12 w-24 h-24 rounded-2xl bg-background/15 backdrop-blur-sm"
                    />
                  </motion.div>
                </div>
              </div>
            </motion.section>
          );
        })}
      </div>
      
      <Footer />
    </div>
  );
};

export default OurWork;