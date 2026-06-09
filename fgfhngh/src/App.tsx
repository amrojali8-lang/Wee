import React, { useState, useEffect, useRef } from "react";
import { 
  Sparkles, 
  ShieldCheck, 
  Droplet, 
  Flame, 
  Star, 
  Award, 
  Phone, 
  Mail, 
  Clock, 
  Calendar, 
  X, 
  Menu, 
  CheckCircle2, 
  ChevronDown, 
  ArrowRight,
  Shield, 
  Info,
  Car,
  Search,
  Instagram,
  Heart,
  Check,
  ChevronRight,
  Navigation,
  MapPin
} from "lucide-react";
import { SERVICES_DATA, REVIEWS_DATA, WHY_CHOOSE_US_DATA, FAQS_DATA } from "./data";
import { BookingForm, QuoteForm } from "./types";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Home");
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  
  // Pre-selected service for modals
  const [selectedServiceId, setSelectedServiceId] = useState("essential-package");
  
  // Before-After slider state
  const [sliderPosition, setSliderPosition] = useState(50);
  const sliderRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  // FAQ accordion state
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>("faq-1");

  // Booking Form Submission State
  const [bookingForm, setBookingForm] = useState<BookingForm>({
    name: "",
    email: "",
    phone: "",
    carMakeModel: "",
    serviceId: "essential-package",
    preferredDate: "",
    preferredTime: "morning",
    notes: ""
  });
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  // Quote Form Submission State
  const [quoteForm, setQuoteForm] = useState<QuoteForm>({
    name: "",
    email: "",
    phone: "",
    carMakeModel: "",
    serviceId: "essential-package",
    condition: "Fair (light swirl marks)",
    notes: ""
  });
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  // Scroll effect to change nav background and track active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "packages", "about", "slider-proof", "faq", "contact"];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const offsetTop = el.offsetTop;
          const offsetHeight = el.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            const labelMap: { [key: string]: string } = {
              home: "Home",
              packages: "Our Works",
              about: "About",
              "slider-proof": "About",
              faq: "FAQ",
              contact: "Contact"
            };
            setActiveTab(labelMap[section]);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 85,
        behavior: "smooth"
      });
    }
  };

  // Before-After Slider Drag Handlers
  const handleMove = (clientX: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging.current) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const handleStop = () => {
    isDragging.current = false;
    window.removeEventListener("mousemove", handleMouseMove);
    window.removeEventListener("mouseup", handleStop);
    window.removeEventListener("touchmove", handleTouchMove);
    window.removeEventListener("touchend", handleStop);
  };

  const handleStart = (e: React.MouseEvent | React.TouchEvent) => {
    isDragging.current = true;
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleStop);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleStop);
  };

  const startBooking = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setBookingForm(prev => ({ ...prev, serviceId }));
    setBookingModalOpen(true);
  };

  const startQuote = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setQuoteForm(prev => ({ ...prev, serviceId }));
    setQuoteModalOpen(true);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSubmitted(true);
    setTimeout(() => {
      setBookingSubmitted(false);
      setBookingModalOpen(false);
      // Reset form
      setBookingForm({
        name: "",
        email: "",
        phone: "",
        carMakeModel: "",
        serviceId: "essential-package",
        preferredDate: "",
        preferredTime: "morning",
        notes: ""
      });
    }, 2500);
  };

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteSubmitted(true);
    setTimeout(() => {
      setQuoteSubmitted(false);
      setQuoteModalOpen(false);
      // Reset form
      setQuoteForm({
        name: "",
        email: "",
        phone: "",
        carMakeModel: "",
        serviceId: "essential-package",
        condition: "Fair (light swirl marks)",
        notes: ""
      });
    }, 2500);
  };

  return (
    <div id="app-root" className="min-h-screen bg-[#FDFEFE] text-gray-800 font-sans selection:bg-mint-100 selection:text-mint-800 antialiased relative">
      
      {/* HEADER / NAVIGATION */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 transition-all duration-300 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Element */}
          <div 
            id="brand-logo" 
            className="flex items-center space-x-2 cursor-pointer group" 
            onClick={() => scrollToSection("home")}
          >
            <div className="w-10 h-10 rounded-lg bg-mint-500 flex items-center justify-center shadow-md shadow-mint-500/10 group-hover:scale-105 transition-transform">
              <svg className="w-5.5 h-5.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="2.5" fill="currentColor" />
                <path d="M12 12L3.5 12" />
                <path d="M12 12L20.5 12" />
                <path d="M12 12L12 21" />
              </svg>
            </div>
            <div>
              <span className="text-xl md:text-2xl font-extrabold tracking-tight text-gray-950">
                WeClanCars<span className="text-mint-500">.UK</span>
              </span>
              <span className="block text-[9px] uppercase tracking-[0.22em] text-gray-500 font-mono -mt-1 font-semibold">
                Premium Mobile Detailing
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              id="nav-link-home"
              onClick={() => scrollToSection("home")}
              className={`text-xs font-bold tracking-widest uppercase transition-colors hover:text-mint-600 py-2 cursor-pointer ${activeTab === 'Home' ? 'text-mint-600 border-b-2 border-mint-500' : 'text-gray-600'}`}
            >
              Home
            </button>
            <button 
              id="nav-link-services"
              onClick={() => scrollToSection("packages")}
              className={`text-xs font-bold tracking-widest uppercase transition-colors hover:text-mint-600 py-2 cursor-pointer ${activeTab === 'Our Works' ? 'text-mint-600 border-b-2 border-mint-500' : 'text-gray-600'}`}
            >
              Our Works
            </button>
            <button 
              id="nav-link-about"
              onClick={() => scrollToSection("about")}
              className={`text-xs font-bold tracking-widest uppercase transition-colors hover:text-mint-600 py-2 cursor-pointer ${activeTab === 'About' ? 'text-mint-600 border-b-2 border-mint-500' : 'text-gray-600'}`}
            >
              About
            </button>
            <button 
              id="nav-link-contact"
              onClick={() => scrollToSection("contact")}
              className={`text-xs font-bold tracking-widest uppercase transition-colors hover:text-mint-600 py-2 cursor-pointer ${activeTab === 'Contact' ? 'text-mint-600 border-b-2 border-mint-500' : 'text-gray-600'}`}
            >
              Contact
            </button>
          </nav>

          {/* Contact action items */}
          <div className="hidden md:flex items-center space-x-6">
            <a 
              href="tel:+447422940842" 
              className="flex items-center space-x-2 text-xs font-extrabold text-gray-700 hover:text-mint-600 transition-colors"
            >
              <Phone className="w-4 h-4 text-mint-500" />
              <span className="font-mono">+44 7422940842</span>
            </a>
            <button 
              id="btn-navbar-book"
              onClick={() => startBooking("essential-package")}
              className="px-5 py-2.5 rounded text-xs font-bold uppercase tracking-wider bg-mint-500 hover:bg-mint-600 text-white shadow-md shadow-mint-500/15 hover:shadow-mint-500/25 transition-all duration-200"
            >
              Book Now
            </button>
          </div>

          {/* Mobile hamburger menu toggle */}
          <button 
            id="mobile-menu-toggle"
            className="md:hidden p-2 text-gray-600 hover:text-mint-600 focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* MOBILE NAV PANEL */}
      {mobileMenuOpen && (
        <div id="mobile-nav-panel" className="fixed inset-x-0 top-20 z-30 md:hidden bg-white border-b border-gray-100 shadow-xl transition-all duration-300 max-h-[85vh] overflow-y-auto px-6 py-8 flex flex-col justify-between">
          <div className="space-y-5">
            <button 
              onClick={() => scrollToSection("home")}
              className={`block w-full text-left text-lg font-bold uppercase tracking-wider pb-3 border-b border-gray-50 cursor-pointer ${activeTab === 'Home' ? 'text-mint-600' : 'text-gray-700'}`}
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection("packages")}
              className={`block w-full text-left text-lg font-bold uppercase tracking-wider pb-3 border-b border-gray-50 cursor-pointer ${activeTab === 'Our Works' ? 'text-mint-600' : 'text-gray-700'}`}
            >
              Our Works
            </button>
            <button 
              onClick={() => scrollToSection("about")}
              className={`block w-full text-left text-lg font-bold uppercase tracking-wider pb-3 border-b border-gray-50 cursor-pointer ${activeTab === 'About' ? 'text-mint-600' : 'text-gray-700'}`}
            >
              About Us
            </button>
            <button 
              onClick={() => scrollToSection("contact")}
              className={`block w-full text-left text-lg font-bold uppercase tracking-wider pb-3 border-b border-gray-50 cursor-pointer ${activeTab === 'Contact' ? 'text-mint-600' : 'text-gray-700'}`}
            >
              Contact Details
            </button>
          </div>

          <div className="space-y-6 pt-8 mt-4 border-t border-gray-100">
            <div className="flex flex-col space-y-3">
              <a href="tel:+447422940842" className="flex items-center space-x-3 text-gray-700 font-bold hover:text-mint-600">
                <Phone className="w-4 h-4 text-mint-500" />
                <span className="font-mono text-sm">+44 7422940842</span>
              </a>
              <a href="mailto:contact@wecleancars.uk" className="flex items-center space-x-3 text-gray-600 hover:text-mint-600">
                <Mail className="w-4 h-4 text-mint-500" />
                <span className="text-sm">contact@wecleancars.uk</span>
              </a>
              <a href="https://instagram.com/WeCleanCars.Uk" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 text-gray-600 hover:text-mint-600">
                <Instagram className="w-4 h-4 text-mint-500" />
                <span className="text-sm">@WeCleanCars.Uk</span>
              </a>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => { setMobileMenuOpen(false); startBooking("essential-package"); }}
                className="w-full text-center py-3 rounded text-xs font-bold uppercase tracking-wider bg-mint-500 text-white shadow-sm"
              >
                Book Valet
              </button>
              <button 
                onClick={() => { setMobileMenuOpen(false); startQuote("essential-package"); }}
                className="w-full text-center py-3 rounded text-xs font-bold uppercase tracking-wider border border-gray-200 text-gray-700 bg-gray-50"
              >
                Get Quote
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HERO SECTION */}
      <section 
        id="home" 
        className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-gradient-to-b from-mint-50/50 via-white to-white"
      >
        {/* Soft Background Accents */}
        <div className="absolute top-1/4 right-[8%] w-[30rem] h-[30rem] bg-mint-100/30 rounded-full blur-[100px] pointer-events-none z-0"></div>
        <div className="absolute bottom-1/4 left-[5%] w-[25rem] h-[25rem] bg-mint-100/20 rounded-full blur-[100px] pointer-events-none z-0"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content (Left column) */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="inline-flex flex-col sm:flex-row sm:items-center gap-2.5">
              <div className="inline-flex items-center space-x-2 bg-mint-100/70 border border-mint-200 px-3.5 py-1.5 rounded-full">
                <Sparkles className="w-4 h-4 text-mint-600 fill-mint-300" />
                <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-mint-800 font-extrabold">
                  Premium Vehicle Care Excellence
                </span>
              </div>
              <div className="inline-flex items-center space-x-1.5 bg-mint-50 border border-mint-200 px-4 py-2 rounded-full font-sans shadow-xs">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></span>
                <span className="text-xs sm:text-sm font-black uppercase tracking-[0.12em] text-mint-700 font-mono">
                  NOW IN SUSSEX & THE WEST MIDLANDS
                </span>
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-gray-950 leading-[1.1]">
              Premium Car Detailing <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-950 to-gray-800">
                That Brings Back
              </span> <br />
              <span className="text-mint-600 font-extrabold drop-shadow-[0_2px_12px_rgba(16,185,129,0.08)]">
                Showroom Shine
              </span>
            </h1>

            <p className="text-gray-600 text-base sm:text-lg max-w-xl leading-relaxed">
              Professional car care services designed to restore, protect, and enhance your vehicle. Operating on-site across Sussex and the West Midlands with complete mobile power and pure detail dedication.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button 
                id="hero-btn-book"
                onClick={() => startBooking("essential-package")}
                className="px-8 py-4 rounded text-xs font-extrabold uppercase tracking-widest bg-mint-500 hover:bg-mint-600 text-white shadow-lg shadow-mint-500/20 hover:shadow-mint-500/35 transform hover:-translate-y-0.5 active:translate-y-0 duration-200 text-center cursor-pointer"
              >
                Book Appointment
              </button>
              <button 
                id="hero-btn-quote"
                onClick={() => startQuote("essential-package")}
                className="px-8 py-4 rounded text-xs font-extrabold uppercase tracking-widest border border-gray-200 bg-white hover:bg-gray-50 text-gray-800 transition-colors shadow-xs text-center cursor-pointer hover:border-mint-300"
              >
                Get Free Quote
              </button>
            </div>

            {/* Premium quick stats list */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-gray-100 max-w-lg">
              <div>
                <span className="block text-2xl font-black text-gray-900 font-mono">100%</span>
                <span className="text-[10px] uppercase tracking-wider font-extrabold text-gray-400 font-mono">Mobile Insured</span>
              </div>
              <div>
                <span className="block text-2xl font-black text-gray-900 font-mono">4.9★</span>
                <span className="text-[10px] uppercase tracking-wider font-extrabold text-gray-400 font-mono">Customer Score</span>
              </div>
              <div>
                <span className="block text-2xl font-black text-gray-900 font-mono">Sussex</span>
                <span className="text-[10px] uppercase tracking-wider font-extrabold text-gray-400 font-mono">& Midlands</span>
              </div>
            </div>
          </div>

          {/* Hero Right Graphic with clean shadow styling */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg lg:max-w-none group">
              {/* Soft decorative shadow boundary */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-mint-500/10 to-mint-500/5 rounded-2xl blur-lg opacity-40 group-hover:opacity-60 transition duration-700"></div>
              
              <div className="relative bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-xl p-2.5">
                <img 
                  src="/src/assets/images/regenerated_image_1781002434376.jpg" 
                  alt="WeClanCars.UK Premium Car Care" 
                  className="rounded-xl w-full h-[280px] sm:h-[360px] object-cover scale-100 group-hover:scale-[1.015] transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual trust block over image */}
                <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-md rounded-lg border border-gray-150 p-4 text-left shadow-lg">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-2">
                    <span className="text-[9px] font-mono tracking-widest text-mint-700 font-extrabold uppercase">Mobile Detailing Base</span>
                    <div className="flex space-x-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="w-3 h-3 text-mint-500 fill-mint-500" />
                      ))}
                    </div>
                  </div>
                  <p className="text-[11px] text-gray-700 leading-normal font-medium">"My car had severe pet hair and seat staining. WeClanCars.UK made it feel and smell like it just rolled out of the showroom. Exceptional service."</p>
                  <p className="text-[9px] text-gray-500 font-semibold mt-1 font-mono uppercase">— Sussex Tesla Owner</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FULL VALET PACKAGES SECTION */}
      <section 
        id="packages" 
        className="py-24 relative bg-gray-50/55 border-t border-b border-gray-100"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Header Block */}
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-xs uppercase tracking-[0.3em] text-mint-600 font-black font-mono">
              Expert Restoration Menus
            </h2>
            <p className="text-3xl sm:text-4xl font-black tracking-tight text-gray-950">
              Full Valet Packages
            </p>
            <div className="w-16 h-1 bg-mint-500 mx-auto mt-2 rounded-full"></div>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mt-4">
              Select our highly tailored care sequences. Each package is executed with absolute professional diligence, using premium pH-balanced formulations to protect your vehicle's physical lifespan.
            </p>
          </div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch font-sans">
            {SERVICES_DATA.map((service) => (
              <div 
                key={service.id} 
                id={`service-card-${service.id}`}
                className="flex flex-col bg-white border border-gray-200/80 rounded-2xl overflow-hidden hover:border-mint-450 hover:shadow-xl transition-all duration-300 group relative"
              >
                {/* Package header tag */}
                {service.tag && (
                  <span className="absolute top-4 right-4 z-10 text-[9px] uppercase tracking-widest bg-mint-500 font-extrabold text-white px-2.5 py-1 rounded">
                    {service.tag}
                  </span>
                )}

                {/* Service image */}
                <div className="relative h-44 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/45 via-transparent to-transparent"></div>
                  
                  {/* Service duration tag */}
                  {service.duration && (
                    <span className="absolute bottom-3 left-3 bg-black/65 text-white font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded flex items-center space-x-1">
                      <Clock className="w-3 h-3 text-mint-300" />
                      <span>{service.duration}</span>
                    </span>
                  )}
                </div>

                {/* Card copy areas */}
                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between text-left">
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-black text-gray-900 group-hover:text-mint-600 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-[10px] font-bold text-mint-600 uppercase tracking-wider font-mono mt-0.5">
                        {service.subtitle}
                      </p>
                    </div>

                    {/* Highly visible core pricing */}
                    <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 text-left flex items-baseline space-x-1 select-none">
                      <span className="text-base text-gray-400 font-mono">From</span>
                      <span className="text-3xl font-black text-gray-950 font-mono tracking-tight">{service.price}</span>
                    </div>

                    {service.description && (
                      <p className="text-gray-500 text-xs leading-relaxed">
                        {service.description}
                      </p>
                    )}

                    {/* Includes checkboxes bullet points */}
                    {service.highlights && (
                      <div className="space-y-2 pt-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 font-mono block">Includes:</span>
                        <ul className="space-y-1.5 text-left">
                          {service.highlights.map((point, index) => (
                            <li key={index} className="flex items-start text-xs text-gray-600">
                              <span className="mr-2 text-mint-500 font-extrabold mt-0.5 shrink-0">✓</span>
                              <span className="leading-tight">{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Sizing options (7 seater / van) pricing details */}
                    {service.pricingNotes && (
                      <div className="pt-3 border-t border-gray-100 space-y-1">
                        <span className="text-[9px] font-mono uppercase tracking-widest text-mint-600 font-extrabold block">Alternative Car Sizing Rates:</span>
                        <div className="grid grid-cols-2 gap-2 text-left font-mono">
                          {service.pricingNotes.map((note, index) => (
                            <div key={index} className="bg-mint-50/60 rounded px-2.5 py-1.5 border border-mint-100/50 text-[10px] text-mint-800 font-bold">
                              {note}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Essential Location notes */}
                    {service.travelFeeNote && (
                      <div className="p-2.5 rounded bg-amber-50/50 border border-amber-150 flex items-start space-x-1.5 text-amber-800 text-[10px]">
                        <Info className="w-3.5 h-3.5 shrink-0 text-amber-600 mt-0.5" />
                        <span>{service.travelFeeNote}</span>
                      </div>
                    )}
                  </div>

                  {/* Actions buttons */}
                  <div className="pt-6 mt-6 border-t border-gray-100">
                    <button 
                      onClick={() => startBooking(service.id)}
                      className="w-full text-center py-3 bg-mint-500 hover:bg-mint-600 text-white font-extrabold rounded-lg text-xs uppercase tracking-widest transition-all shadow-md shadow-mint-500/5 duration-150 cursor-pointer"
                    >
                      Book Now
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 p-4.5 rounded-2xl bg-white border border-gray-100 text-center max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 shadow-xs">
            <span className="text-xs font-semibold text-gray-600">Have unique vehicle specifications or trade enquiries?</span>
            <button 
              onClick={() => startQuote("essential-package")}
              className="px-4 py-2 rounded-lg bg-gray-50 border border-gray-200 hover:bg-gray-100 text-xs font-bold uppercase tracking-wider text-mint-700 hover:text-mint-800 cursor-pointer text-center"
            >
              Get Bespoke Quote
            </button>
          </div>

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section 
        id="about" 
        className="py-24 relative bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* What they stand for */}
            <div className="lg:col-span-5 space-y-6 text-left">
              <span className="text-xs uppercase tracking-[0.3em] text-mint-600 font-black font-mono block">
                Pure Mobile Quality
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-gray-950 leading-tight">
                Restoring Showroom Pride, Right at Your Doorstep
              </h2>
              <div className="w-16 h-1 bg-mint-500 mt-2 rounded-full"></div>
              
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                At WeClanCars.UK, mobile detailing is a technical craft. We bypass the rapid, abrasive scratch tunnels of commercial "drive-by" hand washes. We utilize clean, pH-neutral formulas, dual-bucket scratch-safe washing tactics, and rich upholstery hot steam extraction to rejuvenate vehicles correctly.
              </p>

              {/* Guarantees column */}
              <div className="p-4.5 rounded-xl bg-gray-50 border border-gray-100 flex items-start space-x-4">
                <div className="p-2.5 w-10 h-10 flex items-center justify-center bg-mint-100 rounded text-mint-600 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 font-mono">Certified & Fully Comp Insured</h4>
                  <p className="text-[11px] text-gray-500 mt-0.5">We carry premium commercial coverages to ensure absolute reassurance when dealing with high-end sports and daily family cars.</p>
                </div>
              </div>

              <div className="pt-2">
                <button 
                  onClick={() => scrollToSection("contact")}
                  className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-mint-600 hover:text-mint-700 transition-colors cursor-pointer group"
                >
                  <span>Book Services in Sussex & West Midlands</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Feature lists */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {WHY_CHOOSE_US_DATA.map((item, index) => {
                // Icons dynamic mapper
                const icons = [
                  <Sparkles className="w-5 h-5 text-mint-600" />,
                  <Award className="w-5 h-5 text-mint-600" />,
                  <Search className="w-5 h-5 text-mint-600" />,
                  <CheckCircle2 className="w-5 h-5 text-mint-600" />
                ];
                
                return (
                  <div 
                    key={index}
                    className="p-6 md:p-8 bg-gray-50 border border-gray-100 hover:border-mint-200 hover:bg-white rounded-2xl transition-all text-left flex flex-col justify-between shadow-xs"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded bg-mint-100/65 flex items-center justify-center">
                          {icons[index]}
                        </div>
                        <span className="font-mono text-xs font-extrabold text-gray-300">
                          0{index + 1}
                        </span>
                      </div>
                      <h3 className="text-base font-black text-gray-950 mt-6 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </section>

      {/* TRUST SLIDER AND BEFORE/AFTER SHOWROOM RESTORATION */}
      <section 
        id="slider-proof" 
        className="py-24 bg-gray-50/50 border-t border-b border-gray-100 relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-mint-600 font-extrabold font-mono block">
              Pure Showroom Look
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
              We bring back the original showroom look of your car with expert detailing and care.
            </h2>
            <div className="w-16 h-1 bg-mint-500 mx-auto mt-2 rounded-full"></div>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto">
              Our specialists tackle stubborn surface scratches, road salts, water spots, and embedded pollutants to protect clear coat paintwork and clean materials correctly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Interactive paint slider (Left column) */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <div className="w-full max-w-xl text-left bg-white border border-gray-150 rounded-2xl overflow-hidden p-4 shadow-md">
                
                <div className="mb-4 flex items-center justify-between border-b border-gray-50 pb-3">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-mint-500 animate-pulse"></span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-gray-700 font-extrabold">Active Paint Correction Slider</span>
                  </div>
                  <span className="text-[9px] bg-mint-50 font-mono px-2 py-1 rounded text-mint-700 font-bold uppercase">Drag Center</span>
                </div>

                <div 
                  ref={sliderRef}
                  className="relative h-[250px] sm:h-[320px] w-full rounded-xl overflow-hidden cursor-ew-resize select-none border border-gray-100"
                  onMouseDown={handleStart}
                  onTouchStart={handleTouchMove}
                >
                  {/* AFTER (Detailed state) */}
                  <img 
                    src="/src/assets/images/exterior_detailing_1780998464932.png" 
                    alt="Restored shiny car clear coat" 
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-mint-600/90 text-white font-mono text-[9px] uppercase tracking-widest font-extrabold px-2.5 py-1 rounded z-10 shadow-sm">
                    Showroom Restored (After)
                  </div>

                  {/* BEFORE (Simulated scratched/cloudy state) */}
                  <div 
                    className="absolute inset-y-0 left-0 overflow-hidden pointer-events-none"
                    style={{ width: `${sliderPosition}%` }}
                  >
                    <div className="relative h-full w-[500px]" style={{ width: sliderRef.current?.getBoundingClientRect().width || "100%" }}>
                      <img 
                        src="/src/assets/images/exterior_detailing_1780998464932.png" 
                        alt="Uncorrected road swirls coat" 
                        className="absolute inset-0 w-full h-full object-cover pointer-events-none brightness-75 desaturate filter contrast-75 saturate-50"
                        referrerPolicy="no-referrer"
                      />
                      {/* Heavy scratch/swirl simulator filter layer */}
                      <div className="absolute inset-0 bg-white/20 opacity-30 pointer-events-none mix-blend-overlay"></div>
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08)_1.5px,transparent_1.5px),radial-gradient(circle_at_30%_60%,rgba(255,255,255,0.06)_1.5px,transparent_1.5px)] bg-[size:12px_12px] opacity-70 mix-blend-color-dodge"></div>
                      <div className="absolute top-4 left-4 bg-gray-900/90 text-white font-mono text-[9px] uppercase tracking-widest font-extrabold px-2.5 py-1 rounded z-10 border border-white/10">
                        Swirls / Scratches (Before)
                      </div>
                    </div>
                  </div>

                  {/* Vertical bar handle */}
                  <div 
                    className="absolute inset-y-0 z-20 w-1 bg-mint-500 cursor-ew-resize flex items-center justify-center"
                    style={{ left: `${sliderPosition}%` }}
                  >
                    <div className="w-8 h-8 rounded-full bg-mint-500 border-2 border-white flex items-center justify-center shadow-lg transform -translate-x-[45%]">
                      <div className="flex space-x-0.5 text-white">
                        <span className="font-extrabold text-[10px]">⟨</span>
                        <span className="font-extrabold text-[10px]">⟩</span>
                      </div>
                    </div>
                  </div>

                </div>

                <p className="text-[10px] text-gray-500 font-mono mt-3 text-center">
                  ← Slide LEFT to see scratches & oxides. Slide RIGHT to see the flawless finished polish.
                </p>

              </div>
            </div>

            {/* Testimonials (Right column) */}
            <div className="lg:col-span-6 space-y-6 text-left">
              <span className="text-xs uppercase tracking-[0.3em] font-mono text-mint-600 font-extrabold">
                Verified Reviews
              </span>
              <h3 className="text-2xl font-black text-gray-950">
                UK Car Owners Trust WeClanCars
              </h3>
              
              <div className="space-y-4">
                {REVIEWS_DATA.map((rev) => (
                  <div 
                    key={rev.id}
                    className="p-5 bg-white border border-gray-150 rounded-2xl flex items-start space-x-4 shadow-xs hover:border-mint-200 transition-colors"
                  >
                    <img 
                      src={rev.avatar} 
                      alt={rev.author} 
                      className="w-12 h-12 rounded-full object-cover bg-gray-50 border border-gray-100 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs sm:text-sm font-bold text-gray-950">{rev.author}</h4>
                        <span className="text-[10px] text-gray-400 font-mono font-medium">{rev.date}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <span className="text-[9px] font-bold text-mint-700 font-mono bg-mint-50 px-2 py-0.5 rounded border border-mint-100 uppercase">
                          {rev.carModel}
                        </span>
                        <div className="flex items-center space-x-0.5">
                          {[...Array(rev.rating)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 text-mint-500 fill-mint-505 bg-transparent stroke-mint-500 stroke-[2] fill-mint-500" />
                          ))}
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed pt-1">
                        "{rev.comment}"
                      </p>
                    </div>
                  </div>
                ))}
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* FAQ SECTION */}
      <section 
        id="faq" 
        className="py-24 relative bg-white"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
          
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-mint-600 font-black font-mono block">
              Quick Resources
            </span>
            <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-950">
              Frequently Asked Questions
            </p>
            <div className="w-16 h-1 bg-mint-500 mx-auto mt-2 rounded-full"></div>
          </div>

          <div className="space-y-4">
            {FAQS_DATA.map((faq) => {
              const isOpen = expandedFaqId === faq.id;
              return (
                <div 
                  key={faq.id} 
                  className={`bg-gray-50/50 border rounded-2xl transition-all duration-200 overflow-hidden ${
                    isOpen ? "border-mint-450 bg-white shadow-md shadow-mint-500/[0.01]" : "border-gray-150 hover:border-gray-200"
                  }`}
                >
                  <button 
                    onClick={() => setExpandedFaqId(isOpen ? null : faq.id)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-gray-950 pr-4">
                      {faq.question}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-mint-600 shrink-0 transform transition-transform duration-300 ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`} />
                  </button>

                  <div 
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      isOpen ? "max-h-[300px] border-t border-gray-100 py-5 px-6 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
                    }`}
                  >
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section 
        id="contact" 
        className="py-24 bg-gray-50/55 border-t border-gray-100 relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Left Hand: Business Particulars & Contact Details */}
            <div className="lg:col-span-5 space-y-8 text-left">
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-[0.3em] text-mint-600 font-black font-mono block">
                  Active Coverage Details
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-950">
                  Connect With Us
                </h2>
                <div className="w-16 h-1 bg-mint-500 mt-2 rounded-full"></div>
                <p className="text-gray-600 text-sm leading-relaxed pt-2">
                  Have questions about our Full Valet packages, 7-seater pricing, or mobile travel schedules? Contact our mobile care leads directly. We will diagnose your car's state and schedule the ideal slot.
                </p>
              </div>

              {/* CLEAN AND VISUALLY SEPARATED CONTACT BLOCK */}
              <div id="contact-info-block" className="space-y-5 border-t border-gray-150 pt-6 font-sans">
                
                {/* Phone Link block */}
                <a 
                  href="tel:+447422940842" 
                  className="flex items-center p-4 bg-white border border-gray-100 rounded-xl hover:border-mint-300 hover:shadow-md transition-all duration-150 group"
                >
                  <div className="p-3 bg-mint-50 rounded-lg text-mint-600 shrink-0 group-hover:bg-mint-500 group-hover:text-white transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="ml-4 text-left">
                    <span className="block text-[9px] uppercase tracking-widest text-gray-400 font-black font-mono">Mobile Call / WhatsApp</span>
                    <span className="text-base font-extrabold text-gray-950 font-mono tracking-tight group-hover:text-mint-600 transition-colors">
                      +44 7422940842
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 ml-auto text-gray-400 group-hover:text-mint-500 transform group-hover:translate-x-0.5 transition-all" />
                </a>

                {/* Email block */}
                <a 
                  href="mailto:contact@wecleancars.uk" 
                  className="flex items-center p-4 bg-white border border-gray-100 rounded-xl hover:border-mint-300 hover:shadow-md transition-all duration-150 group"
                >
                  <div className="p-3 bg-mint-50 rounded-lg text-mint-600 shrink-0 group-hover:bg-mint-500 group-hover:text-white transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="ml-4 text-left">
                    <span className="block text-[9px] uppercase tracking-widest text-gray-400 font-black font-mono">Direct Email</span>
                    <span className="text-base font-extrabold text-gray-955 transition-colors group-hover:text-mint-600 block break-all">
                      contact@wecleancars.uk
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 ml-auto text-gray-400 group-hover:text-mint-500 transform group-hover:translate-x-0.5 transition-all" />
                </a>

                {/* Instagram block */}
                <a 
                  href="https://instagram.com/WeCleanCars.Uk" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center p-4 bg-white border border-gray-100 rounded-xl hover:border-mint-300 hover:shadow-md transition-all duration-150 group"
                >
                  <div className="p-3 bg-mint-50 rounded-lg text-mint-600 shrink-0 group-hover:bg-mint-500 group-hover:text-white transition-colors">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div className="ml-4 text-left">
                    <span className="block text-[9px] uppercase tracking-widest text-gray-400 font-black font-mono">Instagram DM</span>
                    <span className="text-base font-extrabold text-gray-955 transition-colors group-hover:text-mint-600 block">
                      @WeCleanCars.Uk
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 ml-auto text-gray-400 group-hover:text-mint-500 transform group-hover:translate-x-0.5 transition-all" />
                </a>

              </div>

              {/* Trust disclaimer */}
              <div className="p-4 bg-white border border-gray-200/60 rounded-xl flex items-center space-x-3 shadow-xs">
                <Shield className="w-6 h-6 text-mint-500 shrink-0" />
                <p className="text-[10px] text-gray-500 leading-normal text-left font-sans">
                  <strong>Travel Notice:</strong> As a mobile service, we travel directly to you. A minor travel/fuel surcharge may occasionally apply depending on specific rural postal zones.
                </p>
              </div>

            </div>

            {/* In-house map visualization screen */}
            <div className="lg:col-span-7 flex flex-col justify-stretch">
              <div className="relative rounded-2xl overflow-hidden border border-gray-150 bg-white h-full min-h-[360px] flex flex-col shadow-sm">
                
                <div className="flex-1 bg-gradient-to-br from-mint-50/40 via-white to-gray-50 relative p-8 flex flex-col justify-between overflow-hidden">
                  
                  {/* Styled minimalist roads matrix */}
                  <div className="absolute inset-0 opacity-20 pointer-events-none">
                    <div className="absolute top-1/4 left-0 right-0 h-0.5 bg-mint-300 transform rotate-12"></div>
                    <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-mint-300 transform -rotate-12"></div>
                    <div className="absolute left-1/3 top-0 bottom-0 w-0.5 bg-mint-300 transform rotate-45"></div>
                    <div className="absolute left-2/3 top-0 bottom-0 w-0.5 bg-mint-300 transform -rotate-45"></div>
                  </div>

                  <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                    <div>
                      <span className="text-[9px] bg-mint-500 text-white font-extrabold px-2.5 py-1 rounded font-mono uppercase tracking-wider shadow-sm">
                        UK Coverage Quadrants
                      </span>
                      <h3 className="text-xl font-black text-gray-900 mt-2">Sussex & The West Midlands</h3>
                    </div>
                  </div>

                  {/* Bubble visual marker inside map placeholder */}
                  <div className="my-auto py-8 relative flex justify-center items-center">
                    <div className="absolute w-20 h-20 bg-mint-500/10 rounded-full animate-ping pointer-events-none"></div>
                    
                    <div className="relative bg-white rounded-xl p-4.5 border border-mint-200 text-left w-60 shadow-xl">
                      <div className="flex items-center space-x-2 text-mint-600 mb-1">
                        <MapPin className="w-5 h-5 fill-mint-50" />
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider">WECLANCARS COVERAGE</span>
                      </div>
                      <p className="text-[11px] text-gray-600 font-medium">Fully certified on-site mobile valeting and steam detailing.</p>
                      <p className="text-[9px] text-mint-700 font-mono mt-1.5 font-bold">✓ Daily Home & Office Detailing</p>
                    </div>
                  </div>

                  <div className="relative z-10 p-4.5 rounded-xl bg-white border border-gray-150 text-left shadow-xs">
                    <div className="flex items-center space-x-2 text-xs font-bold text-gray-900 mb-1">
                      <Info className="w-4 h-4 text-mint-500" />
                      <span>Driveway Requirement Checklist:</span>
                    </div>
                    <p className="text-[11px] text-gray-500 leading-relaxed pl-5 list-disc">
                      Our customized detail van carries fully integrated water tanks and power. We only require a flat parking bay or standard driveway clear space to park and carry out the valet.
                    </p>
                  </div>

                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* FINAL CALL-TO-ACTION SECTION */}
      <section className="bg-gradient-to-r from-mint-500 to-mint-600 py-20 text-white relative overflow-hidden">
        {/* Abstract glowing bubble */}
        <div className="absolute -right-32 -bottom-32 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -left-32 -top-32 w-96 h-96 bg-[#04402e]/20 rounded-full blur-2xl pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <span className="inline-flex items-center space-x-1.5 bg-white/15 px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-widest font-extrabold">
            <Heart className="w-3 h-3 fill-white" />
            <span>Restore Your vehicle's Shine and Value</span>
          </span>

          <h3 className="text-3xl sm:text-5xl font-black tracking-tight">
            Ready to give your car a premium shine?
          </h3>

          <p className="text-mint-50 max-w-xl mx-auto text-xs sm:text-sm md:text-base font-medium leading-relaxed opacity-95">
            Book WeClanCars.UK today. We visit your driveway or office spot in Sussex and the West Midlands, restoring that pristine, deep-reflection showroom luster.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => startBooking("essential-package")}
              className="px-8 py-4 rounded-xl text-xs sm:text-sm font-black uppercase tracking-widest bg-white hover:bg-mint-50 text-mint-700 transition-all shadow-xl shadow-mint-700/10 cursor-pointer w-full sm:w-auto"
            >
              Book Your Detailing Now
            </button>
            <a 
              href="tel:+447422940842"
              className="px-8 py-4 rounded-xl text-xs sm:text-sm font-black uppercase tracking-widest border border-white/30 bg-mint-600/30 hover:bg-white/10 text-white transition-all cursor-pointer w-full sm:w-auto inline-flex items-center justify-center space-x-2"
            >
              <Phone className="w-4 h-4" />
              <span>Call Us Direct</span>
            </a>
          </div>
          
          <p className="text-[10px] font-mono opacity-85 text-mint-100">
            ★ Fully insured & compliant mobile valet system. Zero-contact booking available.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-950 text-gray-400 py-16 border-t border-gray-900 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Logo and tag column */}
          <div className="md:col-span-4 space-y-4 text-left">
            <div className="flex items-center space-x-2">
              <div className="w-9 h-9 rounded-lg bg-mint-500 flex items-center justify-center">
                <Car className="w-4.5 h-4.5 text-white stroke-[2.5]" />
              </div>
              <span className="text-lg font-black text-white">
                WeClanCars<span className="text-mint-500">.UK</span>
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed font-medium">
              A high-end mobile card restoration service focused on premium valet practices, high-integrity steam sanitisations, and ultimate driveway show shines.
            </p>
            <div className="flex items-center space-x-3.5 pt-2">
              <a href="https://instagram.com/WeCleanCars.Uk" target="_blank" rel="noopener noreferrer" className="p-2 rounded bg-gray-900 text-gray-400 hover:text-mint-400 border border-gray-800 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="mailto:contact@wecleancars.uk" className="p-2 rounded bg-gray-900 text-gray-400 hover:text-mint-400 border border-gray-800 transition-colors">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 text-left">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest font-mono mb-4 pb-1 border-b border-gray-900">Coverage Zones</h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center space-x-1.5 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-mint-500"></span>
                <span>Sussex Mobile District</span>
              </li>
              <li className="flex items-center space-x-1.5 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-mint-500"></span>
                <span>West Midlands District</span>
              </li>
              <li className="flex items-center space-x-1.5 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-mint-500"></span>
                <span>Brighton & Hove Area</span>
              </li>
              <li className="flex items-center space-x-1.5 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-mint-500"></span>
                <span>Coventry & Birmingham Area</span>
              </li>
            </ul>
          </div>

          {/* Services mapping shortcut */}
          <div className="md:col-span-3 text-left">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest font-mono mb-4 pb-1 border-b border-gray-900">Valet Packages</h4>
            <ul className="space-y-2 text-xs font-medium">
              <li><button onClick={() => scrollToSection("packages")} className="hover:text-[#FDFEFE] text-left transition-colors">Essential Valet Package</button></li>
              <li><button onClick={() => scrollToSection("packages")} className="hover:text-[#FDFEFE] text-left transition-colors">Premium Steam Valet Package</button></li>
              <li><button onClick={() => scrollToSection("packages")} className="hover:text-[#FDFEFE] text-left transition-colors">Upholstery Deep Clean Package</button></li>
              <li><button onClick={() => scrollToSection("packages")} className="hover:text-[#FDFEFE] text-left transition-colors">Full Steam Ahead Package</button></li>
            </ul>
          </div>

          {/* Contact help shortcut */}
          <div className="md:col-span-2 text-left space-y-3 text-xs">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest font-mono mb-4 pb-1 border-b border-gray-900">Enquiries</h4>
            <p className="text-gray-400 font-mono font-bold">+44 7422940842</p>
            <p className="text-gray-500 leading-normal">Feel free to book or DM us anytime. We response in a few minutes.</p>
          </div>

        </div>

        {/* Legal copyright bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-gray-900 text-center text-xs font-medium text-gray-600 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} WeClanCars.UK. All rights reserved. Professional Mobile Detailing & Restorations.</p>
          <div className="flex space-x-6">
            <a href="#packages" className="hover:text-white transition-colors">Packages</a>
            <a href="#about" className="hover:text-white transition-colors">Insured Guarantees</a>
            <a href="#contact" className="hover:text-white transition-colors">Instagram Live</a>
          </div>
        </div>
      </footer>

      {/* APPOINTMENT BOOKING MODAL */}
      {bookingModalOpen && (
        <div id="booking-modal-overlay" className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-gray-150 p-6 md:p-8 max-w-lg w-full relative max-h-[90vh] overflow-y-auto text-left shadow-2xl">
            
            <button 
              onClick={() => setBookingModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg focus:outline-none"
            >
              <X className="w-5 h-5" />
            </button>

            {bookingSubmitted ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-16 h-16 rounded-full bg-mint-100 text-mint-600 flex items-center justify-center mx-auto shadow-md">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>
                <h3 className="text-xl font-black text-gray-950">Valet Booking Requested!</h3>
                <p className="text-xs sm:text-sm text-gray-650 max-w-xs mx-auto leading-relaxed">
                  Excellent! We've received your booking request for <strong>{SERVICES_DATA.find(s => s.id === bookingForm.serviceId)?.title}</strong>. 
                </p>
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 text-[11px] text-left space-y-1 font-mono text-gray-500 max-w-sm mx-auto">
                  <p><strong>Name:</strong> {bookingForm.name}</p>
                  <p><strong>Vehicle:</strong> {bookingForm.carMakeModel}</p>
                  <p><strong>Phone:</strong> {bookingForm.phone}</p>
                  <p><strong>Requested Date:</strong> {bookingForm.preferredDate || "TBD during callback"}</p>
                </div>
                <p className="text-xs text-[#0fa274] font-bold">
                  Our dispatch coordinator will phone you in 15-30 minutes to confirm your specific hour and travel directions.
                </p>
                <p className="text-[10px] text-gray-400 italic">This window closes automatically...</p>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-4 font-sans">
                <div>
                  <h3 className="text-xl font-black text-gray-950">Book Premium Valet</h3>
                  <p className="text-xs text-gray-500">Fill in details for on-site vehicle care in Sussex & Midlands.</p>
                </div>

                <div className="space-y-3">
                  
                  {/* Service selector */}
                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 font-mono mb-1">Select Valet Package *</label>
                    <select 
                      value={bookingForm.serviceId}
                      onChange={(e) => setBookingForm({ ...bookingForm, serviceId: e.target.value })}
                      className="w-full rounded-lg border border-gray-200 p-2.5 text-xs bg-white text-gray-800 font-medium focus:border-mint-500 focus:outline-none"
                    >
                      {SERVICES_DATA.map(s => (
                        <option key={s.id} value={s.id}>{s.title} (From {s.price})</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {/* Customer details */}
                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 font-mono mb-1">Your Full Name *</label>
                      <input 
                        type="text" 
                        required
                        value={bookingForm.name}
                        onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                        placeholder="e.g. Liam Evans" 
                        className="w-full rounded-lg border border-gray-200 p-2.5 text-xs focus:border-mint-500 focus:outline-none text-gray-900 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 font-mono mb-1">Phone Number *</label>
                      <input 
                        type="tel" 
                        required
                        value={bookingForm.phone}
                        onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                        placeholder="e.g. +44 7422 940842" 
                        className="w-full rounded-lg border border-gray-200 p-2.5 text-xs focus:border-mint-500 focus:outline-none text-gray-900 font-mono font-medium"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 font-mono mb-1">Email Address *</label>
                      <input 
                        type="email" 
                        required
                        value={bookingForm.email}
                        onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                        placeholder="e.g. liam@example.co.uk" 
                        className="w-full rounded-lg border border-gray-200 p-2.5 text-xs focus:border-mint-500 focus:outline-none text-gray-900 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 font-mono mb-1">Vehicle Make & Model *</label>
                      <input 
                        type="text" 
                        required
                        value={bookingForm.carMakeModel}
                        onChange={(e) => setBookingForm({ ...bookingForm, carMakeModel: e.target.value })}
                        placeholder="e.g. Tesla Model Y, Van, Mercedes" 
                        className="w-full rounded-lg border border-gray-200 p-2.5 text-xs focus:border-mint-500 focus:outline-none text-gray-900 font-medium"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 font-mono mb-1">Preferred Date</label>
                      <input 
                        type="date" 
                        value={bookingForm.preferredDate}
                        onChange={(e) => setBookingForm({ ...bookingForm, preferredDate: e.target.value })}
                        className="w-full rounded-lg border border-gray-200 p-2.5 text-xs focus:border-mint-500 focus:outline-none text-gray-800 font-mono font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 font-mono mb-1">Preferred Time of Day</label>
                      <select 
                        value={bookingForm.preferredTime}
                        onChange={(e) => setBookingForm({ ...bookingForm, preferredTime: e.target.value })}
                        className="w-full rounded-lg border border-gray-200 p-2.5 text-xs focus:border-mint-500 focus:outline-none text-gray-800 font-medium bg-white"
                      >
                        <option value="morning">Morning (08:00 - 12:00)</option>
                        <option value="afternoon">Afternoon (12:00 - 17:00)</option>
                        <option value="evening">Evening (17:00 - 19:00)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 font-mono mb-1">Specific concerns, dog hair, heavy mud stains?</label>
                    <textarea 
                      value={bookingForm.notes}
                      onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })}
                      placeholder="Please note persistent stains, pet hairs, child seats we need to remove, or location guidelines."
                      rows={2}
                      className="w-full rounded-lg border border-gray-200 p-2.5 text-xs focus:border-mint-500 focus:outline-none text-gray-900 font-medium"
                    />
                  </div>

                </div>

                <div className="pt-2">
                  <button 
                    type="submit"
                    className="w-full py-3 rounded-lg bg-mint-500 hover:bg-mint-600 text-white font-extrabold text-xs uppercase tracking-widest shadow-md transition-all duration-150 cursor-pointer"
                  >
                    Confirm Booking Request
                  </button>
                  <p className="text-[10px] text-gray-400 font-mono mt-2 text-center">
                    🔒 Insured and certified secure service. We never share customer logs.
                  </p>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

      {/* COMPREHENSIVE QUOTE / INFO REQUEST MODAL */}
      {quoteModalOpen && (
        <div id="quote-modal-overlay" className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-gray-150 p-6 md:p-8 max-w-lg w-full relative max-h-[90vh] overflow-y-auto text-left shadow-2xl">
            
            <button 
              onClick={() => setQuoteModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg focus:outline-none"
            >
              <X className="w-5 h-5" />
            </button>

            {quoteSubmitted ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-16 h-16 rounded-full bg-mint-100 text-mint-600 flex items-center justify-center mx-auto shadow-md">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>
                <h3 className="text-xl font-black text-gray-950">Detailed Quote Estimator Request Sent!</h3>
                <p className="text-xs sm:text-sm text-gray-650 max-w-xs mx-auto leading-relaxed">
                  Splendid! We've registered your parameters for the <strong>{SERVICES_DATA.find(s => s.id === quoteForm.serviceId)?.title}</strong> package.
                </p>
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 text-[11px] text-left space-y-1 font-mono text-gray-500 max-w-sm mx-auto">
                  <p><strong>Car Make:</strong> {quoteForm.carMakeModel}</p>
                  <p><strong>Current Coating Condition:</strong> {quoteForm.condition}</p>
                  <p><strong>Phone:</strong> {quoteForm.phone}</p>
                </div>
                <p className="text-xs text-[#0fa274] font-bold">
                  We are calculating your precise pricing with location distance. A technician will contact you by phone/email in a few moments.
                </p>
                <p className="text-[10px] text-gray-400 italic">Closing shortly...</p>
              </div>
            ) : (
              <form onSubmit={handleQuoteSubmit} className="space-y-4 font-sans">
                <div>
                  <h3 className="text-xl font-black text-gray-950">Bespoke Price Estimator</h3>
                  <p className="text-xs text-gray-500">Provide variables for an exact price including local travel fees.</p>
                </div>

                <div className="space-y-3">
                  
                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 font-mono mb-1">Target Valet Class</label>
                    <select 
                      value={quoteForm.serviceId}
                      onChange={(e) => setQuoteForm({ ...quoteForm, serviceId: e.target.value })}
                      className="w-full rounded-lg border border-gray-200 p-2.5 text-xs bg-white text-gray-800 font-medium focus:border-mint-500 focus:outline-none"
                    >
                      {SERVICES_DATA.map(s => (
                        <option key={s.id} value={s.id}>{s.title}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 font-mono mb-1">Your Name *</label>
                      <input 
                        type="text" 
                        required
                        value={quoteForm.name}
                        onChange={(e) => setQuoteForm({ ...quoteForm, name: e.target.value })}
                        placeholder="John Doe" 
                        className="w-full rounded-lg border border-gray-200 p-2.5 text-xs focus:border-mint-500 focus:outline-none text-gray-900 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 font-mono mb-1">Mobile Phone *</label>
                      <input 
                        type="tel" 
                        required
                        value={quoteForm.phone}
                        onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })}
                        placeholder="+44 7422 940842" 
                        className="w-full rounded-lg border border-gray-200 p-2.5 text-xs focus:border-mint-500 focus:outline-none text-gray-900 font-mono font-medium"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 font-mono mb-1">Email Address *</label>
                      <input 
                        type="email" 
                        required
                        value={quoteForm.email}
                        onChange={(e) => setQuoteForm({ ...quoteForm, email: e.target.value })}
                        placeholder="john@example.co.uk" 
                        className="w-full rounded-lg border border-gray-200 p-2.5 text-xs focus:border-mint-500 focus:outline-none text-gray-900 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 font-mono mb-1">Vehicle Details *</label>
                      <input 
                        type="text" 
                        required
                        value={quoteForm.carMakeModel}
                        onChange={(e) => setQuoteForm({ ...quoteForm, carMakeModel: e.target.value })}
                        placeholder="Year, Make e.g. 2021 BMW 5 Series" 
                        className="w-full rounded-lg border border-gray-200 p-2.5 text-xs focus:border-mint-500 focus:outline-none text-gray-900 font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 font-mono mb-1">Current Paint / Upholstery Condition</label>
                    <select 
                      value={quoteForm.condition}
                      onChange={(e) => setQuoteForm({ ...quoteForm, condition: e.target.value })}
                      className="w-full rounded-lg border border-gray-200 p-2.5 text-xs bg-white text-gray-800 font-medium focus:border-mint-500 focus:outline-none"
                    >
                      <option value="Average (Daily dust, normal dirt)">Average (Daily dust, normal dirt)</option>
                      <option value="Fair (Light stains, minor dog hair)">Fair (Light stains, minor dog hair)</option>
                      <option value="Heavily Muddy / High Pet Hair">Heavily Muddy / High Pet Hair</option>
                      <option value="Spills / Stained upholstery">Spills / Stained upholstery</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 font-mono mb-1">Postal Code or Coverage Area</label>
                    <textarea 
                      value={quoteForm.notes}
                      onChange={(e) => setQuoteForm({ ...quoteForm, notes: e.target.value })}
                      placeholder="Let us know your area or post code to calculate exact travel variables."
                      rows={2}
                      className="w-full rounded-lg border border-gray-200 p-2.5 text-xs focus:border-mint-500 focus:outline-none text-gray-900 font-medium"
                    />
                  </div>

                </div>

                <div className="pt-2">
                  <button 
                    type="submit"
                    className="w-full py-3 rounded-lg bg-mint-500 hover:bg-mint-600 text-white font-extrabold text-xs uppercase tracking-widest shadow-md transition-all duration-150 cursor-pointer"
                  >
                    Send Estimator Request
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
