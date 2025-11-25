import React from 'react';
import { Scale, ArrowRight, Users, Gavel, FileText, Shield, ScrollText, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative w-full h-[85vh] bg-[#1a1410] flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        {/* BACKGROUND IMAGE - LAYER 1 (Low Opacity / Behind) */}
        <img 
          src="/bg.jpg" 
          alt="Background Texture" 
          className="absolute inset-0 w-full h-full object-cover opacity-10 scale-110 blur-sm"
        />

        {/* BACKGROUND IMAGE - LAYER 2 (Main Image) */}
        <img 
          src="/bg.jpg" 
          alt="Law Library Background" 
          className="absolute inset-0 w-full h-full object-fit opacity-35"
        />
        {/* Gradient Overlay for text readability */}
        <div className="absolute inset-0 bg-linear-to-b from-[#110e0c]/90 via-[#110e0c]/60 to-[#110e0c]/90"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <h1 className="text-3xl md:text-4xl lg:text-5xl text-white font-medium leading-tight mb-3 tracking-wide">
          SVN LAW ASSOCIATION
        </h1>
        <p className="text-base md:text-lg text-[#b89e72] mb-6 font-light tracking-widest">
          LEGAL SOLUTIONS FOR BUSINESS & INDIVIDUAL NEEDS
        </p>
        <p className="mb-8 text-gray-300 italic text-sm md:text-base">"Justice delayed is justice denied."</p>
     
        <button className="bg-[#b89e7249] hover:bg-[#d4ae7a] text-white px-8 py-3 rounded-sm text-xs md:text-sm uppercase tracking-widest transition-all duration-300 font-semibold shadow-lg hover:shadow-xl">
          Make Enquiry
        </button>
      </div>
    </div>
  );
};

const IntroSection = () => {
  return (
    <div className="relative w-full px-4 z-20">
      <div className="max-w-6xl mx-auto bg-white shadow-2xl -mt-16 md:-mt-20 relative flex flex-col md:flex-row rounded-lg overflow-hidden">
        
        {/* Left Text Content */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <h2 className="text-[#594a3c] text-2xl md:text-3xl mb-6 font-serif font-bold">
            SVN Law Association
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6 font-light text-sm md:text-base">
            Established with a commitment to excellence, SVN Law Association provides expert legal guidance tailored to your unique needs. Our experienced team of attorneys specializes in diverse practice areas to serve both businesses and individuals.
          </p>
          <p className="text-gray-500 leading-relaxed mb-8 font-light text-sm md:text-base">
            We believe in building lasting partnerships with our clients through integrity, professionalism, and dedication to achieving the best possible outcomes.
          </p>
          <div className="mt-4">
            <div className="text-left md:text-left">
              <div className="text-xs font-bold text-[#9f8a64] uppercase tracking-widest">Founder</div>
              <h3 className="mt-2 text-xl md:text-2xl font-serif font-bold text-[#40382a] leading-tight">S VALMEKANATHAN B.SC,B.L</h3>
              <p className="text-sm md:text-base text-[#413a2d] font-medium">Advocate and Notary Public</p>
            </div>
          </div>
        </div>

        {/* Right Image/Video Placeholder */}
        <div className="w-full md:w-1/2 bg-gray-900 h-[300px] md:h-auto relative group overflow-hidden">
           <img 
            src="/banner.jpeg"
            alt="Legal expertise"
            className="w-full h-full object-cover group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
           />
           <div className="absolute bottom-6 left-6 text-white text-xs md:text-sm uppercase tracking-widest font-semibold">
             Legal Excellence
           </div>
        </div>

      </div>
    </div>
  );
};

const ServicesSection = () => {
  const services = [
    { 
      icon: <Scale size={32} />, 
      title: "Banking and Finance",
      details: "Expert guidance on financial regulations, lending, and investment compliance."
    },
    { 
      icon: <Users size={32} />, 
      title: "Family Law",
      details: "Compassionate legal support for divorce, custody, adoption, and more."
    },
    { 
      icon: <Gavel size={32} />, 
      title: "Business Law",
      details: "Full legal coverage for contracts, disputes, and regulatory compliance."
    },
    { 
      icon: <FileText size={32} />, 
      title: "Real Estate",
      details: "Professional assistance with property transactions, leases, and litigation."
    },
    { 
      icon: <Shield size={32} />, 
      title: "Civil Law",
      details: "Strong representation for civil litigation, damages, and rights protection."
    },
    { 
      icon: <ScrollText size={32} />, 
      title: "Corporate Law",
      details: "Corporate structuring, governance, mergers, and long-term legal strategy."
    },
  ];

  return (
    <div className="bg-[#faf9f6] pt-24 pb-24">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center group cursor-pointer"
            >
              <div className="mb-4 text-[#4a4a4a] group-hover:text-[#b89e72] transition-colors duration-300">
                {service.icon}
              </div>

              <h3 className="text-[#594a3c] text-lg font-bold mb-3 serif">
                {service.title}
              </h3>

              <p className="text-gray-500 text-xs leading-relaxed max-w-xs mx-auto">
                {service.details}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const TeamSection = () => {
  const attorneys = [
    { name: "Epin Nithish", role: "Finance Lawyer", image: '/m1.jpeg' },
    { name: "Praveen Pandiyan", role: "Criminal Defense Lawyer", image: '/m2.jpeg' },
    { name: "Mukunthan", role: " Pocso and Family Court Lawyer", image: '/m3.jpg' }
  ];

  return (
    <section className="w-full bg-[#faf9f6]">
      {/* Top CTA Banner */}
      <div className="bg-[#2a221d] py-12 md:py-16 text-center px-4">
        <h2 className="text-white text-xl md:text-2xl font-serif mb-4 md:mb-6 tracking-wide">
          Have Legal Questions? Ask Our SVN Experts!
        </h2>
        <p className="text-gray-400 text-xs md:text-sm mb-6 tracking-widest">Get professional legal guidance from our experienced team</p>
        <button className="bg-[#b89e72] hover:bg-[#d4ae7a] text-white px-8 py-3 text-xs md:text-sm uppercase tracking-widest font-semibold transition-all duration-300 shadow-lg hover:shadow-xl">
          Ask an expert
        </button>
      </div>

      {/* Attorneys Grid */}
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-20">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-[#594a3c] text-3xl md:text-4xl font-serif mb-3 font-bold">Our Attorneys</h2>
          <p className="text-gray-400 text-xs uppercase tracking-widest">Expertise & Excellence</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {attorneys.map((person, index) => (
            <div key={index} className="flex flex-col items-center group">
              {/* Image Placeholder with Hover Effect */}
              <div className="bg-gray-300 w-full h-[300px] md:h-[350px] mb-6 relative overflow-hidden rounded-lg shadow-lg group-hover:shadow-2xl transition-shadow duration-300">
                 <img 
                   src={person.image}
                   alt={person.name}
                   className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                 />
                 <div className="absolute inset-0 bg-linear-to-t from-[#0c0a09]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <h3 className="text-[#2a221d] text-lg md:text-xl font-serif font-bold mb-1">{person.name}</h3>
              <p className="text-[#b89e72] text-xs md:text-sm italic mb-4 font-medium">{person.role}</p>
              
              {/* Social Icons */}
              <div className="flex gap-3 md:gap-4 text-gray-400">
                <a href="#" className="hover:text-[#b89e72] transition-colors duration-300"><Facebook size={16} /></a>
                <a href="#" className="hover:text-[#b89e72] transition-colors duration-300"><Twitter size={16} /></a>
                <a href="#" className="hover:text-[#b89e72] transition-colors duration-300"><Linkedin size={16} /></a>
                <a href="#" className="hover:text-[#b89e72] transition-colors duration-300"><Instagram size={16} /></a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContentSection = () => {
  return (
    <section className="w-full bg-[#faf9f6] pb-16 md:pb-24">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        
        {/* Feature Row (Image Left, Text Right) */}
        <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center mb-20 md:mb-32">
          {/* Left Dark Image */}
          <div className="w-full md:w-1/2">
            <div className="w-full h-[300px] md:h-[400px] bg-linear-to-br from-[#3d2e24] to-[#1a1410] shadow-xl rounded-lg overflow-hidden">
              <img 
                src="/Banck.jpeg"
                alt="Legal expertise"
                className="w-full h-full object-cover hover:opacity-100 transition-opacity duration-300"
              />
            </div>
          </div>
          
          {/* Right Content */}
          <div className="w-full md:w-1/2 md:pl-8 text-center md:text-left">
            <h2 className="text-[#594a3c] text-2xl md:text-3xl font-serif mb-4 md:mb-6 leading-tight font-bold">
              Legal Excellence, <br /> Personalized Care
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-md mx-auto md:mx-0">
              At SVN Law Association, we understand that every case is unique. Our team of dedicated attorneys provides personalized legal strategies tailored to your specific needs and goals.
            </p>
            <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-md mx-auto md:mx-0">
              With years of experience across multiple practice areas, we're committed to achieving the best possible outcomes for our clients.
            </p>
            <button className="bg-[#b89e72] hover:bg-[#d4ae7a] text-white px-8 py-3 text-xs md:text-sm uppercase tracking-widest font-semibold transition-all duration-300 shadow-lg hover:shadow-xl">
              Learn more
            </button>
          </div>
        </div>

        {/* Testimonials Row */}
        <div>
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-[#594a3c] text-2xl md:text-3xl font-serif mb-2 font-bold">What Our Clients Say</h2>
            <p className="text-gray-400 text-xs uppercase tracking-widest">Client Testimonials</p>
          </div>

          <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center">
             {/* Left Quote */}
             <div className="w-full md:w-1/2">
               <div className="border-l-4 border-[#b89e72] pl-6 md:pl-8 py-4 bg-white p-6 md:p-8 rounded-r-lg shadow-lg">
                  <span className="text-[#b89e72] text-5xl leading-none block mb-4">"</span>
                  <p className="text-gray-600 italic text-sm md:text-base leading-relaxed mb-6">
                    SVN Law Association provided exceptional legal guidance that helped resolve my complex business matter. Their professionalism and attention to detail were outstanding.
                  </p>
                  <div>
                    <h4 className="text-[#2a221d] font-bold font-serif text-sm md:text-base">Kirsten Gutierrez</h4>
                    <p className="text-[#b89e72] text-xs uppercase tracking-wider">Founder Web Company</p>
                  </div>
               </div>
             </div>

             {/* Right Image Placeholder */}
             <div className="w-full md:w-1/2 flex justify-end">
                <div className="w-full md:w-[80%] h-[200px] md:h-[250px] bg-linear-to-br from-[#2a221d] to-[#110e0c] shadow-lg rounded-lg overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop"
                    alt="Client testimonial"
                    className="w-full h-full object-cover opacity-70"
                  />
                </div>
             </div>
          </div>
        </div>

      </div>
    </section>
  );
};

const ConsultationSection = () => {
  return (
    <section className="w-full bg-linear-to-r from-[#231f1e] to-[#2a221d] py-16 md:py-20 px-4">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12 md:gap-16">
        
        {/* Left Side: Text Content */}
        <div className="w-full lg:w-1/2 text-center lg:text-left text-white">
          <div className="flex flex-col items-center lg:items-start mb-6">
            <span className="text-xs uppercase tracking-widest mb-4 text-[#b89e72] font-semibold">Legal Consultation</span>
            <Shield className="w-12 h-12 text-[#b89e72] mb-6" strokeWidth={1.5} />
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-6 leading-tight font-bold">
            Request A Free <br className="hidden lg:block" /> Consultation
          </h2>
          
          <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-md mx-auto lg:mx-0 mb-6">
            Let SVN Law Association help you with your legal concerns. Our experienced team is ready to provide personalized guidance and support for your case.
          </p>
          
          <div className="text-left text-sm space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-[#b89e72] rounded-full"></div>
              <span className="text-gray-300">Expert Legal Guidance</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-[#b89e72] rounded-full"></div>
              <span className="text-gray-300">Confidential & Professional</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-[#b89e72] rounded-full"></div>
              <span className="text-gray-300">Affordable Solutions</span>
            </div>
          </div>
        </div>

        {/* Right Side: The Form */}
        <div className="w-full lg:w-1/2">
          <div className="bg-white p-8 md:p-10 shadow-2xl rounded-lg">
            <form className="space-y-4">
              {/* Row 1 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-2 uppercase tracking-widest">Name</label>
                  <input type="text" placeholder="Your Name" className="w-full bg-gray-50 border-2 border-gray-200 p-3 text-sm focus:outline-none focus:border-[#b89e72] rounded transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-2 uppercase tracking-widest">Phone</label>
                  <input type="text" placeholder="Your Phone" className="w-full bg-gray-50 border-2 border-gray-200 p-3 text-sm focus:outline-none focus:border-[#b89e72] rounded transition-colors" />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-2 uppercase tracking-widest">Email</label>
                  <input type="email" placeholder="Your Email" className="w-full bg-gray-50 border-2 border-gray-200 p-3 text-sm focus:outline-none focus:border-[#b89e72] rounded transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-2 uppercase tracking-widest">Service</label>
                  <select className="w-full bg-gray-50 border-2 border-gray-200 p-3 text-sm text-gray-600 focus:outline-none focus:border-[#b89e72] rounded transition-colors">
                    <option>Select a service</option>
                    <option>Banking & Finance</option>
                    <option>Family Law</option>
                    <option>Business Law</option>
                    <option>Real Estate</option>
                    <option>Civil Law</option>
                    <option>Corporate Law</option>
                  </select>
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-2 uppercase tracking-widest">Subject</label>
                <input type="text" placeholder="Your subject" className="w-full bg-gray-50 border-2 border-gray-200 p-3 text-sm focus:outline-none focus:border-[#b89e72] rounded transition-colors" />
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-2 uppercase tracking-widest">Message</label>
                <textarea rows="4" placeholder="Your message" className="w-full bg-gray-50 border-2 border-gray-200 p-3 text-sm focus:outline-none focus:border-[#b89e72] rounded transition-colors resize-none"></textarea>
              </div>

              {/* Submit Button */}
              <button type="button" className="w-full bg-[#b89e72] hover:bg-[#d4ae7a] text-white py-4 text-sm uppercase tracking-widest font-bold transition-all duration-300 rounded shadow-lg hover:shadow-xl mt-6">
                Request consultation
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
};

const BlogSection = () => {
  const blogs = [
    {
      date: "November 15, 2024",
      title: "Legal Consultation and Advice",
      image: "https://images.unsplash.com/photo-1453928582365-b6ad33cbcf64?q=80&w=800&auto=format&fit=crop"
    },
    {
      date: "November 12, 2024",
      title: "Business Law Essentials",
      image: "https://images.unsplash.com/photo-1589391886645-d51941baf7fb?q=80&w=800&auto=format&fit=crop"
    },
    {
      date: "November 10, 2024",
      title: "Understanding Your Legal Rights",
      image: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=800&auto=format&fit=crop"
    }
  ];

  return (
    <section className="w-full bg-[#faf9f6] py-16 md:py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-[#594a3c] text-2xl md:text-4xl font-serif mb-3 font-bold">SVN Law Blog</h2>
          <p className="text-gray-600 text-sm md:text-base">
            Stay informed with our latest articles on legal matters and industry insights
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((post, index) => (
            <div key={index} className="group cursor-pointer">
              {/* Image Container */}
              <div className="overflow-hidden h-48 md:h-64 w-full mb-6 rounded-lg shadow-lg">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              
              <div className="pr-4">
                <p className="text-xs font-bold text-[#b89e72] mb-2 uppercase tracking-widest">{post.date}</p>
                <h3 className="text-[#2a221d] text-lg md:text-xl font-serif mb-4 group-hover:text-[#b89e72] transition-colors duration-300 font-bold">
                  {post.title}
                </h3>
                <a href="#" className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#b89e72] group-hover:text-[#2a221d] transition-colors duration-300">
                  Read More <ArrowRight size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

function HomePage() {
  return (
    <div className="bg-[#faf9f6]">
      <Hero />
      <IntroSection />
      <ServicesSection />
      <TeamSection />
      <ContentSection />
      <ConsultationSection />
      <BlogSection />
    </div>
  );
}

export default HomePage;
