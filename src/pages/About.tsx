import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const About = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const [valuesScrollX, setValuesScrollX] = useState(0);
  
  // Parallax effects
  const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);
  const y2 = useTransform(scrollYProgress, [0, 1], ['0%', '-25%']);
  
  useEffect(() => {
    const handleScroll = () => {
      if (valuesRef.current) {
        const rect = valuesRef.current.getBoundingClientRect();
        const isInView = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isInView) {
          const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / window.innerHeight));
          const maxScroll = valuesRef.current.scrollWidth - valuesRef.current.clientWidth;
          setValuesScrollX(progress * maxScroll);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const values = [
    {
      number: "01",
      title: "Connection",
      description: "We believe in fostering meaningful connections between people and design."
    },
    {
      number: "02", 
      title: "Wellbeing",
      description: "Creating spaces and experiences that promote physical and mental wellness."
    },
    {
      number: "03",
      title: "Intention",
      description: "Every design decision is made with purpose and thoughtful consideration."
    }
  ];

  const teamMembers = [
    { name: "Sarah Chen", role: "Creative Director", image: "/placeholder.svg" },
    { name: "Maya Patel", role: "Senior Designer", image: "/placeholder.svg" },
    { name: "Alex Thompson", role: "Brand Strategist", image: "/placeholder.svg" }
  ];

  return (
    <div ref={containerRef} className="overflow-x-hidden bg-background">
      <Navbar />
      
      {/* Hero About Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            style={{ y: y1 }}
            className="grid lg:grid-cols-2 gap-16 items-center"
          >
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="hero-text mb-8"
              >
                About us
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="subheading mb-8"
              >
                Meet our leaders and visionaries. And learn what drives our design studio.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="grid grid-cols-2 gap-6"
              >
                <div className="aspect-square bg-muted rounded-lg overflow-hidden">
                  <img 
                    src="/placeholder.svg" 
                    alt="Team workspace" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square bg-muted rounded-lg overflow-hidden">
                  <img 
                    src="/placeholder.svg" 
                    alt="Design process" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </div>
            <motion.div
              style={{ y: y2 }}
              className="relative"
            >
              <div className="aspect-[4/5] bg-muted rounded-2xl overflow-hidden">
                <img 
                  src="/placeholder.svg" 
                  alt="About us hero" 
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Our Values Section with Horizontal Scroll */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="section-heading mb-16 text-center"
          >
            Our Values
          </motion.h2>
          
          <div 
            ref={valuesRef}
            className="overflow-hidden"
            style={{ height: '500px' }}
          >
            <motion.div
              className="flex gap-8 w-max"
              style={{ transform: `translateX(-${valuesScrollX}px)` }}
              transition={{ type: "spring", stiffness: 100, damping: 30 }}
            >
              {values.map((value, index) => (
                <motion.div
                  key={value.number}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="min-w-[400px] bg-card rounded-2xl p-8 shadow-soft"
                >
                  <div className="text-6xl font-heading text-primary/20 mb-4">
                    {value.number}
                  </div>
                  <h3 className="text-2xl font-heading font-semibold mb-4 text-foreground">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                    {value.description}
                  </p>
                  <div className="aspect-video bg-muted rounded-xl overflow-hidden">
                    <img 
                      src="/placeholder.svg" 
                      alt={value.title} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="section-heading mb-16"
          >
            Meet our team of collaborators
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="aspect-[3/4] bg-muted rounded-2xl overflow-hidden mb-4 group-hover:shadow-medium transition-all duration-300">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-heading font-semibold text-lg text-foreground">
                  {member.name}
                </h3>
                <p className="text-muted-foreground">
                  {member.role}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Work With Us Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="section-heading mb-8">
                Work with us
              </h2>
              <p className="subheading mb-8">
                Let's create something beautiful together. We're passionate about bringing your vision to life.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium hover:shadow-medium transition-all duration-300"
              >
                Get in Touch
              </motion.button>
            </motion.div>
            
            <motion.div
              style={{ y: y2 }}
              className="relative"
            >
              <div className="aspect-square bg-muted rounded-2xl overflow-hidden">
                <img 
                  src="/placeholder.svg" 
                  alt="Work with us" 
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default About;