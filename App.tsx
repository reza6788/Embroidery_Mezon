import React, { useState, useEffect } from 'react';
import { Menu, X, Instagram, Facebook, Mail, Phone, MapPin, ChevronRight, Star, ShoppingBag, Layers, PenTool, Scissors, Upload, Calendar, BadgePercent } from 'lucide-react';
import AIStitchConsultant from './components/AIStitchConsultant';
import { Service, PortfolioItem, Testimonial } from './types';

// --- Mock Data ---

const services: Service[] = [
  {
    id: '1',
    title: 'Custom Apparel & Mezon',
    description: 'Bespoke tailoring and premium embroidery on t-shirts, hoodies, and jackets using high-tensile threads.',
    icon: <ShoppingBag className="w-8 h-8 text-gold-500" />
  },
  {
    id: '2',
    title: 'Corporate Branding',
    description: 'Professional logo digitization and uniform stitching to elevate your brand identity.',
    icon: <Layers className="w-8 h-8 text-gold-500" />
  },
  {
    id: '3',
    title: 'Digitization Service',
    description: 'Expert conversion of your artwork into machine-readable embroidery files (DST, PES, EXP).',
    icon: <PenTool className="w-8 h-8 text-gold-500" />
  },
  {
    id: '4',
    title: 'Custom Patches',
    description: 'Durable, high-quality embroidered patches with iron-on, velcro, or sew-on backings.',
    icon: <BadgePercent className="w-8 h-8 text-gold-500" />
  },
  {
    id: '5',
    title: 'Promotional Items',
    description: 'Branded tote bags, hats, towels, and accessories perfect for events and giveaways.',
    icon: <Star className="w-8 h-8 text-gold-500" />
  },
  {
    id: '6',
    title: 'Alterations & Repair',
    description: 'Complete mezon services including garment resizing, hem repair, and zipper replacement.',
    icon: <Scissors className="w-8 h-8 text-gold-500" />
  }
];

const portfolio: PortfolioItem[] = [
  { id: '1', title: 'Vintage Rose Hoodie', category: 'Apparel', imageUrl: 'https://picsum.photos/id/103/600/600' },
  { id: '2', title: 'Coffee Shop Aprons', category: 'Corporate', imageUrl: 'https://picsum.photos/id/225/600/600' },
  { id: '3', title: 'Golden Eagle Patch', category: 'Patches', imageUrl: 'https://picsum.photos/id/342/600/600' },
  { id: '4', title: 'Monogrammed Towels', category: 'Home Decor', imageUrl: 'https://picsum.photos/id/449/600/600' },
  { id: '5', title: 'Varsity Jacket Back', category: 'Apparel', imageUrl: 'https://picsum.photos/id/531/600/600' },
  { id: '6', title: 'Wedding Handkerchief', category: 'Home Decor', imageUrl: 'https://picsum.photos/id/612/600/600' },
  { id: '7', title: 'Tech Startup Caps', category: 'Corporate', imageUrl: 'https://picsum.photos/id/804/600/600' },
  { id: '8', title: 'Biker Club Backpatch', category: 'Patches', imageUrl: 'https://picsum.photos/id/453/600/600' },
];

const testimonials: Testimonial[] = [
  { id: '1', name: 'Sarah Jenkins', company: 'Bloom Boutique', content: "The level of detail StitchCraft achieved on our intricate floral logo is mind-blowing. Our staff loves the new aprons!", rating: 5 },
  { id: '2', name: 'Marcus Thorne', company: 'Thorne Logistics', content: "Fast turnaround and incredibly durable stitching. We've washed the uniforms 50+ times and they still look new.", rating: 5 },
  { id: '3', name: 'Emily Dao', company: 'Personal Gift', content: "I used the AI consultant to help design a custom gift for my husband. The final product matched the suggestion perfectly.", rating: 5 },
];

const pricingGuide = [
  { service: 'Standard Digitizing', price: '$15 - $30 flat fee' },
  { service: 'Left Chest / Hat Logo', price: 'Starts at $8.00 / item' },
  { service: 'Jacket Back (Large)', price: 'Starts at $35.00 / item' },
  { service: 'Custom Patches (Min 50)', price: '$3.50 / patch' },
  { service: 'Monogramming (Name)', price: '$12.00 / item' },
  { service: 'Garment Sourcing', price: 'Varies by brand' },
];

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [portfolioFilter, setPortfolioFilter] = useState('All');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredPortfolio = portfolioFilter === 'All' 
    ? portfolio 
    : portfolio.filter(item => item.category === portfolioFilter);

  const categories = ['All', 'Apparel', 'Corporate', 'Home Decor', 'Patches'];

  return (
    <div className="min-h-screen font-sans text-slate-800 bg-slate-50">
      
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-serif font-bold text-navy-900 tracking-tight">
            Stitch<span className="text-gold-600">Craft</span>
            <span className="text-xs font-sans font-normal ml-2 text-slate-500 tracking-widest uppercase">Mezon</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-navy-900">
            <button onClick={() => scrollToSection('services')} className="hover:text-gold-600 transition-colors">Services</button>
            <button onClick={() => scrollToSection('portfolio')} className="hover:text-gold-600 transition-colors">Portfolio</button>
            <button onClick={() => scrollToSection('process')} className="hover:text-gold-600 transition-colors">Process</button>
            <button onClick={() => scrollToSection('contact')} className="px-5 py-2.5 bg-navy-900 text-white rounded-full hover:bg-navy-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
              Get a Quote
            </button>
          </div>

          <button className="md:hidden text-navy-900" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-slate-100 shadow-lg py-4 px-6 flex flex-col gap-4">
            <button onClick={() => scrollToSection('services')} className="text-left py-2 font-medium text-slate-700">Services</button>
            <button onClick={() => scrollToSection('portfolio')} className="text-left py-2 font-medium text-slate-700">Portfolio</button>
            <button onClick={() => scrollToSection('process')} className="text-left py-2 font-medium text-slate-700">Process</button>
            <button onClick={() => scrollToSection('contact')} className="text-center w-full py-3 bg-navy-900 text-white rounded-lg font-medium">Get a Quote</button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-50 via-slate-50/90 to-transparent z-10"></div>
          <img 
            src="https://picsum.photos/id/1069/1920/1080" 
            alt="Embroidery Machine" 
            className="w-full h-full object-cover opacity-80"
          />
        </div>

        <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold-100 text-gold-700 rounded-full text-xs font-semibold uppercase tracking-wider">
              <Star className="w-3 h-3 fill-current" />
              Premier Embroidery Workshop & Mezon
            </div>
            <h1 className="text-5xl lg:text-7xl font-serif font-bold text-navy-900 leading-[1.1]">
              We Bring Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-600 to-amber-500">Vision to Fabric</span> <br />
              With Precision.
            </h1>
            <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
              From corporate branding to bespoke fashion tailoring, our workshop delivers industrial-grade precision with the soul of an artisan studio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button onClick={() => scrollToSection('consultant')} className="px-8 py-4 bg-navy-900 text-white rounded-full font-medium hover:bg-navy-800 transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-2">
                Start Design
                <ChevronRight className="w-4 h-4" />
              </button>
              <button onClick={() => scrollToSection('portfolio')} className="px-8 py-4 bg-white text-navy-900 border border-slate-200 rounded-full font-medium hover:bg-slate-50 transition-all flex items-center justify-center">
                View Gallery
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* AI Consultant Section */}
      <section id="consultant" className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
             <h2 className="text-3xl lg:text-4xl font-serif font-bold text-navy-900 mb-4">Not Sure What You Need?</h2>
             <p className="text-slate-600 max-w-2xl mx-auto">
               Use our AI-powered consultant to get professional recommendations on thread colors, stitch types, and placement for your unique ideas.
             </p>
          </div>
          <AIStitchConsultant />
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="max-w-xl">
              <h2 className="text-4xl font-serif font-bold text-navy-900 mb-4">Our Craftsmanship</h2>
              <p className="text-slate-600">We combine traditional tailoring techniques with modern embroidery technology to deliver outstanding results.</p>
            </div>
            <div className="hidden md:block h-px bg-slate-200 w-1/3 mb-4"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {services.map((service) => (
              <div key={service.id} className="group p-8 bg-slate-50 hover:bg-white rounded-2xl border border-slate-100 hover:border-gold-200 transition-all duration-300 hover:shadow-xl">
                <div className="mb-6 p-4 bg-white rounded-xl shadow-sm inline-block group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-navy-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>

          {/* Pricing Guide */}
          <div className="bg-navy-900 rounded-3xl p-8 md:p-12 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10 flex flex-col lg:flex-row gap-12 items-start">
              <div className="lg:w-1/3">
                <h3 className="text-2xl font-serif font-bold mb-4 text-gold-400">General Pricing Guide</h3>
                <p className="text-slate-300 mb-6">Prices vary based on stitch count, quantity, and garment type. This guide represents starting estimates for standard orders.</p>
                <button onClick={() => scrollToSection('contact')} className="text-white border border-white/20 hover:bg-white/10 px-6 py-3 rounded-lg text-sm font-medium transition-colors">
                  Get Precise Quote
                </button>
              </div>
              <div className="lg:w-2/3 w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                  {pricingGuide.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center py-3 border-b border-white/10 hover:bg-white/5 px-2 rounded transition-colors">
                      <span className="font-medium text-slate-200">{item.service}</span>
                      <span className="font-bold text-gold-400">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold mb-4">Our Masterpieces</h2>
            <p className="text-slate-400">Explore our diverse gallery of stitches, from corporate branding to delicate home decor.</p>
          </div>

          {/* Portfolio Filter */}
          <div className="flex justify-center flex-wrap gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setPortfolioFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  portfolioFilter === cat 
                    ? 'bg-gold-500 text-navy-900' 
                    : 'bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredPortfolio.map((item) => (
              <div key={item.id} className="group relative overflow-hidden rounded-xl aspect-square cursor-pointer bg-navy-800">
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-gold-400 text-xs font-bold uppercase tracking-widest mb-1">{item.category}</span>
                  <h3 className="text-lg font-serif font-bold">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-navy-900 mb-4">The StitchCraft Process</h2>
          </div>

          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0"></div>

            <div className="grid md:grid-cols-4 gap-8 relative z-10">
              {[
                { step: '01', title: 'Consult', desc: 'Share your design, garment choice, and quantity requirements.' },
                { step: '02', title: 'Digitize', desc: 'We convert your artwork into a high-fidelity stitch file.' },
                { step: '03', title: 'Sample', desc: 'We stitch a sample proof for your approval before production.' },
                { step: '04', title: 'Stitch', desc: 'Full production run, quality assurance, and delivery.' }
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-6 text-center">
                  <div className="w-16 h-16 mx-auto bg-navy-900 text-gold-400 rounded-full flex items-center justify-center text-xl font-bold mb-6 shadow-lg relative group">
                    <span className="relative z-10">{item.step}</span>
                    <div className="absolute inset-0 rounded-full bg-gold-400 opacity-0 group-hover:opacity-20 transition-opacity animate-ping"></div>
                  </div>
                  <h3 className="text-lg font-bold text-navy-900 mb-2">{item.title}</h3>
                  <p className="text-slate-500 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold-500 fill-current" />
                  ))}
                </div>
                <p className="text-slate-700 mb-6 italic">"{t.content}"</p>
                <div>
                  <div className="font-bold text-navy-900">{t.name}</div>
                  <div className="text-sm text-slate-500">{t.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section / Inquiry Form */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="bg-navy-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
            <div className="md:w-5/12 p-12 text-white flex flex-col justify-between relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
               <div className="relative z-10">
                 <h2 className="text-4xl font-serif font-bold mb-6">Let's Thread the Needle</h2>
                 <p className="text-slate-300 mb-12">Submit your inquiry below for a custom quote. Our team usually responds within 24 hours.</p>
                 
                 <div className="space-y-6">
                   <div className="flex items-center gap-4">
                     <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                       <Phone className="w-5 h-5 text-gold-400" />
                     </div>
                     <div>
                       <div className="text-sm text-slate-400">Call Us</div>
                       <div className="font-medium">+1 (555) 123-4567</div>
                     </div>
                   </div>
                   <div className="flex items-center gap-4">
                     <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                       <Mail className="w-5 h-5 text-gold-400" />
                     </div>
                     <div>
                       <div className="text-sm text-slate-400">Email Us</div>
                       <div className="font-medium">hello@stitchcraft.com</div>
                     </div>
                   </div>
                   <div className="flex items-center gap-4">
                     <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                       <MapPin className="w-5 h-5 text-gold-400" />
                     </div>
                     <div>
                       <div className="text-sm text-slate-400">Visit Us</div>
                       <div className="font-medium">123 Thread Lane, Fashion Dist.</div>
                     </div>
                   </div>
                 </div>
               </div>
            </div>

            <div className="md:w-7/12 bg-white p-12">
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700">Full Name</label>
                    <input type="text" placeholder="John Doe" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-navy-900 focus:border-navy-900 outline-none transition-all" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700">Phone Number</label>
                    <input type="tel" placeholder="(555) 000-0000" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-navy-900 focus:border-navy-900 outline-none transition-all" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-slate-700">Email Address</label>
                  <input type="email" placeholder="john@company.com" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-navy-900 focus:border-navy-900 outline-none transition-all" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700">Item Type</label>
                    <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-navy-900 focus:border-navy-900 outline-none transition-all text-slate-600">
                      <option>T-Shirts / Polos</option>
                      <option>Hats / Beanies</option>
                      <option>Jackets / Outerwear</option>
                      <option>Patches</option>
                      <option>Home Decor</option>
                      <option>Other</option>
                    </select>
                  </div>
                   <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700">Quantity</label>
                    <input type="number" min="1" placeholder="12" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-navy-900 focus:border-navy-900 outline-none transition-all" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700">Deadline</label>
                    <div className="relative">
                       <Calendar className="absolute left-3 top-2.5 w-5 h-5 text-slate-400" />
                       <input type="date" className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-navy-900 focus:border-navy-900 outline-none transition-all text-slate-600" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-slate-700">Design Details</label>
                  <textarea rows={3} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-navy-900 focus:border-navy-900 outline-none transition-all" placeholder="Describe your design, placement (e.g., left chest), and specific colors..."></textarea>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-slate-700">Upload Artwork (Optional)</label>
                  <div className="border-2 border-dashed border-slate-200 rounded-lg p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-slate-50 transition-colors">
                    <Upload className="w-8 h-8 text-slate-400 mb-2" />
                    <p className="text-sm text-slate-500">Click to upload image or vector file</p>
                    <p className="text-xs text-slate-400 mt-1">(JPG, PNG, PDF, AI accepted)</p>
                  </div>
                </div>

                <button className="w-full py-4 bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold rounded-lg transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                  Submit Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-900 text-slate-400 py-12 border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <div className="text-2xl font-serif font-bold text-white mb-2">
                Stitch<span className="text-gold-600">Craft</span>
              </div>
              <p className="text-sm">Embroidery Workshop & Mezon</p>
              <p className="text-xs mt-1 text-slate-500">Est. 2015</p>
            </div>
            
            <div className="flex gap-6 mb-6 md:mb-0">
              <a href="#" className="hover:text-gold-400 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-gold-400 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-gold-400 transition-colors"><Mail className="w-5 h-5" /></a>
            </div>
          </div>
          <div className="border-t border-white/10 mt-8 pt-8 text-center md:text-left text-xs flex flex-col md:flex-row justify-between">
            <p>&copy; {new Date().getFullYear()} StitchCraft Studios. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;