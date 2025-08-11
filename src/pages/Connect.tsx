import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';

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

const Connect = () => {
  const { toast } = useToast();

  useEffect(() => {
    document.title = 'Connect | Mindfully Made';
    upsertMeta('description', 'Let’s connect and start creating your dream brand. Share your details and we’ll be in touch.');
    setCanonical('/connect');
  }, []);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({ title: 'Thanks for reaching out!', description: 'We\'ll get back to you within 2 business days.' });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 lg:pt-36 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
              <img
                src="/placeholder.svg"
                alt="Minimal contact page inspiration with laptop and neutral tones"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} viewport={{ once: true }} className="space-y-6">
            <h1 className="text-4xl lg:text-6xl font-heading font-light leading-tight text-foreground">
              Let’s connect so you can start creating your dream brand.
            </h1>
            <div className="border-l pl-6 text-muted-foreground">
              <p>
                We specialise in branding and design for wellness, lifestyle, and purpose-driven businesses. Our collaborative approach ensures every brand identity and website design aligns with your vision and goals.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Enquiry form */}
      <section className="py-16 lg:py-20 px-6 bg-muted/40">
        <div className="max-w-5xl mx-auto">
          <p className="uppercase text-xs tracking-wider text-muted-foreground mb-6">Fill out our custom enquiry form and we’ll be in touch</p>
          <form onSubmit={onSubmit} className="space-y-6">
            <div className="space-y-4 text-foreground">
              <p className="text-xl lg:text-2xl">
                Hello, my name is
                <Input required placeholder="First & Last Name" className="mt-2" aria-label="Full name" />
                you can contact me via
                <Input required type="email" placeholder="Email Address" className="mt-2" aria-label="Email" />
                . My current website or social links are
                <Input type="url" placeholder="https://website-or-social" className="mt-2" aria-label="Website or Social" />
                . I'm interested in booking your services for
                <div className="mt-2">
                  <Select>
                    <SelectTrigger aria-label="Select a service">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="brand">Brand Identity</SelectItem>
                      <SelectItem value="web">Website Design</SelectItem>
                      <SelectItem value="vip">1:1 Design Day</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                . My estimated budget for this project is
                <div className="mt-2">
                  <Select>
                    <SelectTrigger aria-label="Select budget">
                      <SelectValue placeholder="Select budget" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2-5k">$2k – $5k</SelectItem>
                      <SelectItem value="5-10k">$5k – $10k</SelectItem>
                      <SelectItem value="10k+">$10k+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                . We discovered Mindfully Made via
                <div className="mt-2">
                  <Select>
                    <SelectTrigger aria-label="Select source">
                      <SelectValue placeholder="Select source" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="instagram">Instagram</SelectItem>
                      <SelectItem value="pinterest">Pinterest</SelectItem>
                      <SelectItem value="referral">Referral</SelectItem>
                      <SelectItem value="search">Search</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                .
              </p>
            </div>

            <div className="space-y-4">
              <label className="text-lg">We want to work with you specifically because:</label>
              <Textarea placeholder="Tell us why..." className="min-h-28" />
            </div>

            <div className="space-y-4">
              <label className="text-lg">Any other project details we should know about:</label>
              <Textarea placeholder="Additional details..." className="min-h-28" />
            </div>

            <Button type="submit" className="mt-4 w-full sm:w-auto">Submit →</Button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Connect;
