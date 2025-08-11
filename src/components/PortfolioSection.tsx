import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import portfolioImage1 from '@/assets/portfolio-branding.jpg';
import portfolioImage2 from '@/assets/portfolio-packaging.jpg';
import portfolioImage3 from '@/assets/portfolio-web.jpg';

const PortfolioSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const portfolioItems = [
    {
      id: 1,
      title: "Te-Tava Method",
      category: "Branding",
      image: portfolioImage1,
      description: "Complete visual identity and brand strategy for wellness brand"
    },
    {
      id: 2,
      title: "Product Packaging",
      category: "Design",
      image: portfolioImage2,
      description: "Sustainable packaging design for premium cosmetics line"
    },
    {
      id: 3,
      title: "Luminate Studio",
      category: "Web Design",
      image: portfolioImage3,
      description: "Modern website design for creative agency"
    },
    {
      id: 4,
      title: "Editorial Design",
      category: "Print",
      image: portfolioImage1,
      description: "Magazine layout and editorial design system"
    },
    {
      id: 5,
      title: "Refined Collection",
      category: "Branding",
      image: portfolioImage2,
      description: "Luxury brand identity and collateral design"
    },
    {
      id: 6,
      title: "Digital Experience",
      category: "UX/UI",
      image: portfolioImage3,
      description: "User experience design for mobile application"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8
      }
    }
  };

  const imageVariants = {
    hidden: { scale: 1.2, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 1
      }
    }
  };

  return (
    <section id="portfolio" className="py-32 bg-background" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground font-medium mb-4">
            Our Work
          </p>
          <h2 className="section-heading mb-6">Highlighted work</h2>
          <div className="section-divider"></div>
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl bg-card shadow-soft hover:shadow-medium transition-all duration-500">
                {/* Image Container */}
                <div className="relative h-80 overflow-hidden">
                  <motion.img
                    variants={imageVariants}
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Overlay Content */}
                  <div className="absolute inset-0 flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="text-card-foreground">
                      <p className="text-xs uppercase tracking-wider text-primary font-medium mb-1">
                        {item.category}
                      </p>
                      <h3 className="text-lg font-heading font-semibold mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-primary font-medium mb-1">
                        {item.category}
                      </p>
                      <h3 className="font-heading font-semibold text-foreground">{item.title}</h3>
                    </div>
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 45 }}
                      className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-accent-foreground"
                    >
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="transition-transform duration-300">
                        <path d="M1 11L11 1M11 1H1M11 1V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-transparent border-2 border-primary text-primary px-8 py-4 rounded-full 
                     font-medium hover:bg-primary hover:text-primary-foreground 
                     transition-all duration-300"
          >
            View All Projects
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSection;