import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8
      }
    }
  };

  return (
    <section ref={ref} className="py-32 bg-accent/30">
      <div className="container mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground font-medium mb-4">
              Get In Touch
            </p>
            <h2 className="section-heading mb-6">
              Love notes from<br />our people.
            </h2>
            <div className="section-divider"></div>
          </motion.div>

          {/* Main Content */}
          <motion.div variants={itemVariants} className="mb-16">
            <h3 className="text-3xl md:text-4xl font-heading font-medium text-foreground mb-8 leading-tight">
              Let's connect<br />
              <span className="text-gradient">so you can start</span><br />
              creating your<br />
              <em className="font-serif italic">dream brand</em>
            </h3>
          </motion.div>

          {/* Contact Information */}
          <motion.div 
            variants={itemVariants}
            className="grid md:grid-cols-3 gap-12 mb-16"
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-primary-foreground">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <polyline points="22,6 12,13 2,6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h4 className="font-heading font-semibold text-foreground mb-2">Email Us</h4>
              <p className="text-muted-foreground">hello@mindfullyMade.com</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-accent-foreground">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h4 className="font-heading font-semibold text-foreground mb-2">Call Us</h4>
              <p className="text-muted-foreground">+1 (555) 123-4567</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-secondary-foreground">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h4 className="font-heading font-semibold text-foreground mb-2">Visit Us</h4>
              <p className="text-muted-foreground">123 Creative St, Design City</p>
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div variants={itemVariants}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-primary-foreground px-12 py-4 rounded-full font-medium 
                       hover:shadow-medium transition-all duration-300 text-lg"
            >
              Start Your Project
            </motion.button>
          </motion.div>

          {/* Testimonial Quote */}
          <motion.div 
            variants={itemVariants}
            className="mt-20 p-8 bg-card rounded-2xl shadow-soft max-w-2xl mx-auto"
          >
            <blockquote className="text-lg text-muted-foreground italic mb-4 leading-relaxed">
              "Working with this team was transformational for our brand. They didn't just design our identity, 
              they helped us discover who we truly are as a company."
            </blockquote>
            <cite className="text-sm font-medium text-foreground not-italic">
              — Sarah Johnson, CEO of Luminate Studio
            </cite>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;