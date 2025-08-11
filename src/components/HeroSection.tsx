import { motion, useAnimation } from 'framer-motion';
import { useState, useEffect } from 'react';
import heroImage from '@/assets/hero-workspace.jpg';
import portfolioImage1 from '@/assets/portfolio-branding.jpg';
import portfolioImage2 from '@/assets/portfolio-packaging.jpg';
import portfolioImage3 from '@/assets/portfolio-web.jpg';

const HeroSection = () => {
  const [hoveredImage, setHoveredImage] = useState<number | null>(null);
  const controls = useAnimation();

  const images = [
    { id: 1, src: portfolioImage1, alt: "Branding Project", title: "Visual Identity" },
    { id: 2, src: portfolioImage2, alt: "Packaging Design", title: "Product Design" },
    { id: 3, src: portfolioImage3, alt: "Web Design", title: "Digital Experience" }
  ];

  useEffect(() => {
    controls.start("visible");
  }, [controls]);

  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const sidebarVariants = {
    hidden: { x: 100, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        delay: 0.4
      }
    }
  };

  const imageVariants = {
    rest: { x: 0, scale: 1 },
    hover: { 
      x: -20, 
      scale: 1.05,
      transition: {
        duration: 0.4
      }
    }
  };

  return (
    <section className="min-h-screen bg-gradient-hero relative overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-primary/10 blur-3xl"></div>
        <div className="absolute bottom-40 right-20 w-40 h-40 rounded-full bg-accent/10 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 h-full py-24 flex items-center">
        <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
          <motion.div
            variants={textVariants}
            initial="hidden"
            animate={controls}
            className="space-y-8"
          >
            <motion.div variants={itemVariants} className="space-y-4">
              <motion.p 
                variants={itemVariants}
                className="text-sm uppercase tracking-[0.2em] text-muted-foreground font-medium"
              >
                Creative Studio
              </motion.p>
              <motion.h1 
                variants={itemVariants}
                className="hero-text"
              >
                We create intuitive, creative
                <span className="block text-gradient">solutions that elevate</span>
                and inspire brands to
                <span className="block">captivate hearts and minds.</span>
              </motion.h1>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-6">
              <p className="subheading max-w-lg">
                We design strategic visual stories that your audience will love, engaging 
                with outstanding experiences and artwork.
              </p>
              
              <motion.div 
                variants={itemVariants}
                className="flex items-center gap-6"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium 
                           hover:shadow-medium transition-all duration-300"
                >
                  Our Services
                </motion.button>
                
                <motion.a
                  href="#portfolio"
                  whileHover={{ x: 5 }}
                  className="text-foreground hover:text-primary transition-colors duration-300 
                           font-medium underline underline-offset-4"
                >
                  View our work
                </motion.a>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Sidebar - Preview Images */}
          <motion.div
            variants={sidebarVariants}
            initial="hidden"
            animate={controls}
            className="relative"
          >
            <div className="relative h-[600px] bg-card rounded-2xl shadow-medium overflow-hidden">
              {/* Main Background Image */}
              <div className="absolute inset-0">
                <img 
                  src={heroImage}
                  alt="Creative Workspace"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent"></div>
              </div>

              {/* Floating Preview Images */}
              <div className="absolute right-6 top-1/2 -translate-y-1/2 space-y-4">
                {images.map((image, index) => (
                  <motion.div
                    key={image.id}
                    variants={imageVariants}
                    initial="rest"
                    whileHover="hover"
                    animate={hoveredImage === image.id ? "hover" : "rest"}
                    onHoverStart={() => setHoveredImage(image.id)}
                    onHoverEnd={() => setHoveredImage(null)}
                    className="relative group cursor-pointer"
                  >
                    <div className="w-24 h-32 rounded-lg overflow-hidden shadow-soft glass-effect border border-border/20">
                      <img 
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                    
                    {/* Tooltip */}
                    <motion.div
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ 
                        opacity: hoveredImage === image.id ? 1 : 0,
                        x: hoveredImage === image.id ? -10 : 10
                      }}
                      className="absolute right-full top-1/2 -translate-y-1/2 mr-4 
                               bg-card border border-border rounded-lg px-3 py-2 shadow-medium
                               whitespace-nowrap"
                    >
                      <p className="text-sm font-medium text-foreground">{image.title}</p>
                      <div className="absolute left-full top-1/2 -translate-y-1/2 
                                    border-l-4 border-l-card border-y-4 border-y-transparent"></div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary rounded-full opacity-60 float-animation"></div>
            <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-accent rounded-full opacity-40 float-animation" style={{ animationDelay: '2s' }}></div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <p className="text-xs uppercase tracking-wider">Scroll to explore</p>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-0.5 h-8 bg-primary rounded-full"
          ></motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;