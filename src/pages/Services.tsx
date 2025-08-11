import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useEffect } from 'react';
import portfolioBranding from '@/assets/portfolio-branding.jpg';
import portfolioWeb from '@/assets/portfolio-web.jpg';
import portfolioPackaging from '@/assets/portfolio-packaging.jpg';

const upsertMeta = (name: string, content: string) => {
  let tag = document.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
};

const setCanonical = (path: string) => {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = window.location.origin + path;
};

const Services = () => {
  useEffect(() => {
    document.title = 'Services | Mindfully Made';
    upsertMeta('description', 'Brand identity, website design, and VIP 1:1 design days crafted for wellness brands.');
    setCanonical('/services');
  }, []);

  const services = [
    {
      title: 'Brand Identity',
      content:
        "Complete brand strategy and visual identity that resonates with your audience and sets you apart with purpose-driven design.",
    },
    {
      title: 'Website Design',
      content:
        'Custom, responsive websites that blend elegant design with performance and conversion-focused UX.' ,
    },
    {
      title: '1:1 Design Day',
      content:
        'An intensive, collaborative day to rapidly create high-impact brand or web deliverables.' ,
    },
  ];

  const approach = [
    {
      number: '1',
      title: 'Discover & Define',
      description:
        "Every great brand starts with clarity. We uncover your vision, values and audience, creating a strong strategic foundation.",
    },
    { number: '2', title: 'Create & Refine', description: 'With strategy as our base, we craft distinctive visual identities and digital experiences.' },
    { number: '3', title: 'Launch & Thrive', description: 'We support implementation and long-term success with guidance and care.' },
  ];

  const portfolio = [
    { title: 'The YANA Method', image: portfolioBranding },
    { title: 'Zooki', image: portfolioPackaging },
    { title: 'Free Spirit', image: portfolioWeb },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero with background image and overlay title */}
      <section className="relative pt-28 lg:pt-36">
        <div className="relative h-[52vh] lg:h-[70vh] overflow-hidden">
          <img
            src="/placeholder.svg"
            alt="Calm workspace with laptop and wellness objects"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/10 to-background/0" />
          <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2">
            <div className="max-w-7xl mx-auto">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="text-6xl lg:text-9xl font-heading font-light text-foreground"
              >
                Our <span className="italic font-normal">Services</span>
              </motion.h1>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-16 lg:py-24 px-6 bg-background">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-heading font-light leading-tight text-foreground"
          >
            We believe in the power of <em className="italic font-normal">mindful</em> design to elevate wellness brands.
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-2xl">
              <img
                src="/placeholder.svg"
                alt="Designer at a serene desk setup"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <p className="text-muted-foreground">
              At Mindfully Made, we craft cohesive brand identities, websites, and visual assets that support and inspire.
              Our process blends strategy, creativity, and purpose-driven design, ensuring every detail resonates with your audience.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Accordion on muted band */}
      <section className="py-16 px-6 bg-muted">
        <div className="max-w-5xl mx-auto">
          <Accordion type="single" collapsible className="space-y-6">
            {services.map((service, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-0 bg-transparent">
                <AccordionTrigger className="text-left hover:no-underline py-6 text-3xl lg:text-4xl font-heading font-light group border-b border-border/30">
                  <div className="flex items-center justify-between w-full text-foreground">
                    <span>{service.title}</span>
                    <span className="text-muted-foreground transition-transform duration-300 group-data-[state=open]:rotate-45">＋</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="py-6">
                  <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">{service.content}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Approach */}
      <section className="py-16 lg:py-24 px-6 bg-background">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h3 className="text-2xl font-heading font-light text-foreground mb-8">Our holistic approach combines deep understanding, collaboration, and creativity to bring your vision to life.</h3>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl">
              <img src="/placeholder.svg" alt="Design process mood" className="w-full h-full object-cover" loading="lazy" />
            </div>
          </div>
          <div>
            <p className="uppercase text-xs tracking-wider text-muted-foreground mb-6">Our Approach</p>
            <div className="space-y-10">
              {approach.map((step, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex items-center gap-4">
                    <span className="text-3xl font-heading font-light text-muted-foreground">{step.number}.</span>
                    <h4 className="text-2xl font-heading font-light text-foreground">{step.title}</h4>
                  </div>
                  <p className="text-muted-foreground ml-12">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio preview */}
      <section className="py-16 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl font-heading font-light text-foreground tracking-wide">Recent Work</h2>
            <a href="/our-work" className="text-sm text-muted-foreground hover:text-foreground transition-colors">VIEW ALL WORK →</a>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {portfolio.map((item, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/5] overflow-hidden rounded-2xl mb-4">
                  <img src={item.image} alt={`${item.title} project`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
                <h3 className="text-lg font-heading font-light text-foreground">{item.title}</h3>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;

