import React from 'react';
import { MapPin, Phone, Mail, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

function ContactUs() {
  return (
    <div className="min-h-screen bg-[#faf9f6] pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-[#594a3c] text-5xl font-serif mb-4">Contact Us</h1>
          <p className="text-gray-500 text-lg">
            Get in Touch With Our Legal Team
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          {/* Contact Information */}
          <div className="bg-white p-12 shadow-xl rounded-lg">
            <h2 className="text-[#594a3c] text-2xl font-serif mb-8">Contact Information</h2>
            
            <div className="space-y-8">
              <div className="flex gap-4">
                <MapPin size={24} className="text-[#b89e72] shrink-0" />
                <div>
                  <h3 className="text-[#594a3c] font-bold mb-1">Address</h3>
                  <p className="text-gray-600">42 W. Wellington Road<br/>Fairhope, AL 36532</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone size={24} className="text-[#b89e72] shrink-0" />
                <div>
                  <h3 className="text-[#594a3c] font-bold mb-1">Phone</h3>
                  <p className="text-gray-600">(251) 555-0205</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail size={24} className="text-[#b89e72] shrink-0" />
                <div>
                  <h3 className="text-[#594a3c] font-bold mb-1">Email</h3>
                  <p className="text-gray-600">lawfirm@outlook.com</p>
                </div>
              </div>

              <div>
                <h3 className="text-[#594a3c] font-bold mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  <Facebook size={20} className="text-[#594a3c] hover:text-[#b89e72] cursor-pointer transition-colors" />
                  <Twitter size={20} className="text-[#594a3c] hover:text-[#b89e72] cursor-pointer transition-colors" />
                  <Linkedin size={20} className="text-[#594a3c] hover:text-[#b89e72] cursor-pointer transition-colors" />
                  <Instagram size={20} className="text-[#594a3c] hover:text-[#b89e72] cursor-pointer transition-colors" />
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-12 shadow-xl rounded-lg">
            <h2 className="text-[#594a3c] text-2xl font-serif mb-8">Send us a Message</h2>
            
            <form className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-2">Name</label>
                <input type="text" placeholder="Your Name" className="w-full bg-white border border-gray-200 p-3 text-sm focus:outline-none focus:border-[#b89e72]" />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-2">Email</label>
                <input type="email" placeholder="Your Email" className="w-full bg-white border border-gray-200 p-3 text-sm focus:outline-none focus:border-[#b89e72]" />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-2">Phone</label>
                <input type="text" placeholder="Your Phone" className="w-full bg-white border border-gray-200 p-3 text-sm focus:outline-none focus:border-[#b89e72]" />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-2">Subject</label>
                <input type="text" placeholder="Subject" className="w-full bg-white border border-gray-200 p-3 text-sm focus:outline-none focus:border-[#b89e72]" />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-2">Message</label>
                <textarea rows="5" placeholder="Your Message" className="w-full bg-white border border-gray-200 p-3 text-sm focus:outline-none focus:border-[#b89e72]"></textarea>
              </div>

              <button type="submit" className="w-full bg-[#594a3c] hover:bg-[#6f5c46] text-white py-3 text-sm uppercase tracking-widest font-bold transition-colors mt-6">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactUs;
