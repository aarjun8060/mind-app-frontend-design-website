import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';

const ServicesSection = () => {
  const containerRef = useRef(null);
  const leftContentRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });
  
  const { scrollYProgress } = useScroll({
    target: leftContentRef,
    offset: ["start end", "end start"]
  });

  const [currentService, setCurrentService] = useState(0);

  const services = [
    {
      title: "Brand Strategy",
      description: "Developing comprehensive brand strategies that resonate with your target audience and drive business growth.",
      details: "We dive deep into your brand's essence, values, and market position to create a strategic foundation that guides all creative decisions.",
      features: ["Brand Positioning", "Market Research", "Competitive Analysis", "Brand Guidelines"]
    },
    {
      title: "Visual Identity",
      description: "Creating distinctive visual identities that capture your brand's personality and establish strong market presence.",
      details: "From logo design to comprehensive brand systems, we craft visual languages that speak to your audience and stand the test of time.",
      features: ["Logo Design", "Typography", "Color Palette", "Visual System"]
    },
    {
      title: "Digital Design",
      description: "Designing digital experiences that engage users and drive conversions across all platforms and devices.",
      details: "We create intuitive, beautiful digital experiences that combine form and function to deliver exceptional user journeys.",
      features: ["Website Design", "Mobile Apps", "User Interface", "User Experience"]
    },
    {
      title: "Print & Packaging",
      description: "Crafting tangible brand experiences through thoughtful print design and innovative packaging solutions.",
      details: "Every touchpoint matters. We design print materials and packaging that reinforce your brand and create memorable experiences.",
      features: ["Packaging Design", "Marketing Materials", "Editorial Design", "Environmental Graphics"]
    }
  ];

  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const leftVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8
      }
    }
  };

  const rightVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8
      }
    }
  };

  return (
    <section ref={containerRef} className="py-32 bg-muted/30">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground font-medium mb-4">
            What We Do
          </p>
          <h2 className="section-heading mb-6">Services</h2>
          <div className="section-divider"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-16 items-start"
        >
          {/* Left Side - Scrollable Content */}
          <motion.div
            ref={leftContentRef}
            variants={leftVariants}
            className="space-y-12"
            style={{ y }}
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                onViewportEnter={() => setCurrentService(index)}
                className="group cursor-pointer"
              >
                <div className={`border-l-4 pl-8 py-8 transition-all duration-500 ${
                  currentService === index 
                    ? 'border-l-primary bg-card shadow-soft rounded-r-2xl' 
                    : 'border-l-border hover:border-l-primary/50'
                }`}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                      currentService === index 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-accent text-accent-foreground'
                    }`}>
                      <span className="text-sm font-bold">{String(index + 1).padStart(2, '0')}</span>
                    </div>
                    <h3 className="text-xl font-heading font-semibold text-foreground">{service.title}</h3>
                  </div>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed">{service.description}</p>
                  
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ 
                      height: currentService === index ? 'auto' : 0,
                      opacity: currentService === index ? 1 : 0
                    }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 border-t border-border">
                      <p className="text-sm text-muted-foreground mb-4">{service.details}</p>
                      <div className="flex flex-wrap gap-2">
                        {service.features.map((feature, featureIndex) => (
                          <span
                            key={featureIndex}
                            className="px-3 py-1 text-xs bg-accent text-accent-foreground rounded-full"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Right Side - Fixed Content */}
          <motion.div
            variants={rightVariants}
            className="sticky top-32 bg-card rounded-2xl shadow-medium overflow-hidden"
          >
            <div className="h-96 bg-gradient-primary relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-10 left-10 w-20 h-20 border border-white rounded-full"></div>
                <div className="absolute bottom-20 right-15 w-32 h-32 border border-white rounded-full"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 border border-white rounded-full"></div>
              </div>
              
              {/* Content */}
              <div className="relative h-full flex items-center justify-center p-12">
                <div className="text-center text-primary-foreground">
                  <motion.div
                    key={currentService}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <span className="text-2xl font-bold">{String(currentService + 1).padStart(2, '0')}</span>
                    </div>
                    <h3 className="text-2xl font-heading font-semibold mb-4">
                      {services[currentService].title}
                    </h3>
                    <p className="text-primary-foreground/80 leading-relaxed">
                      {services[currentService].details}
                    </p>
                  </motion.div>
                </div>
              </div>
            </div>
            
            <div className="p-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-medium 
                         hover:shadow-medium transition-all duration-300"
              >
                Get Started
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;