import React from 'react';
import { Scale, Users, Gavel, FileText, Shield, ScrollText } from 'lucide-react';

function Services() {
  const services = [
    { 
      icon: <Scale size={48} />, 
      title: "Banking and Finance",
      details: "Expert guidance on financial regulations, lending, and investment compliance. Our team has extensive experience in complex banking transactions and regulatory compliance."
    },
    { 
      icon: <Users size={48} />, 
      title: "Family Law",
      details: "Compassionate legal support for divorce, custody, adoption, and more. We understand family matters require both legal expertise and emotional understanding."
    },
    { 
      icon: <Gavel size={48} />, 
      title: "Business Law",
      details: "Full legal coverage for contracts, disputes, and regulatory compliance. We help businesses navigate complex legal challenges and opportunities."
    },
    { 
      icon: <FileText size={48} />, 
      title: "Real Estate",
      details: "Professional assistance with property transactions, leases, and litigation. Our expertise ensures smooth and secure real estate dealings."
    },
    { 
      icon: <Shield size={48} />, 
      title: "Civil Law",
      details: "Strong representation for civil litigation, damages, and rights protection. We advocate fiercely for our clients' rights and interests."
    },
    { 
      icon: <ScrollText size={48} />, 
      title: "Corporate Law",
      details: "Corporate structuring, governance, mergers, and long-term legal strategy. We support business growth through sound legal frameworks."
    },
  ];

  return (
    <div className="min-h-screen bg-[#faf9f6] pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-[#594a3c] text-5xl font-serif mb-4">Our Services</h1>
          <p className="text-gray-500">
            Comprehensive legal solutions tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white p-8 shadow-lg hover:shadow-xl transition-shadow rounded-lg"
            >
              <div className="mb-6 text-[#594a3c]">
                {service.icon}
              </div>
              <h3 className="text-[#594a3c] text-2xl font-serif mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.details}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Services;
