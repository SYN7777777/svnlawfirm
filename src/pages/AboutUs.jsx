import React, { useEffect, useRef, useState } from 'react';

// Small CountUp component that animates from 0 to `end` when it enters viewport
function CountUp({ end = 0, duration = 1500, suffix = '' }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            const start = performance.now();

            const step = (now) => {
              const progress = Math.min((now - start) / duration, 1);
              // easeOutCubic
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = Math.floor(eased * end);
              setValue(current);
              if (progress < 1) requestAnimationFrame(step);
              else setValue(end);
            };

            requestAnimationFrame(step);
            io.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [end, duration]);

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-serif font-bold">
      {value.toLocaleString()} {suffix}
    </span>
  );
}

function AboutUs() {
  return (
    <div className="min-h-screen bg-[#faf9f6] pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-[#594a3c] text-5xl font-serif mb-4">About Us</h1>
          <p className="text-gray-500 text-lg">Dedicated to Excellence in Legal Practice</p>
        </div>

        <div className="bg-white p-12 shadow-xl rounded-lg mb-12">
          <h2 className="text-[#594a3c] text-3xl font-serif mb-6">Our Story</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Founded in 1995, SVN Law Association has been a beacon of legal excellence for nearly three decades. We started with a simple mission: to provide comprehensive legal services with integrity, professionalism, and personal attention to every client.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            Over the years, we have grown from a small practice to a full-service law firm with expertise across multiple practice areas. Our attorneys have successfully represented thousands of clients, earning a reputation for excellence and dedication.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Today, we continue to uphold the values that define us: integrity, excellence, and client-centered service. We are committed to staying at the forefront of legal practice and delivering exceptional results for our clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-[#594a3c] text-white p-8 rounded-lg text-center">
            <div className="mb-2">
              <CountUp end={1000} duration={1800} suffix="+" />
            </div>
            <p className="text-sm md:text-base">Cases Successfully Handled</p>
          </div>
          <div className="bg-[#594a3c] text-white p-8 rounded-lg text-center">
            <div className="mb-2">
              <CountUp end={50} duration={1500} suffix="+" />
            </div>
            <p className="text-sm md:text-base">Experienced Attorneys</p>
          </div>
          <div className="bg-[#594a3c] text-white p-8 rounded-lg text-center">
            <div className="mb-2">
              <CountUp end={30} duration={1500} suffix="+" />
            </div>
            <p className="text-sm md:text-base">Years of Excellence</p>
          </div>
        </div>

        <div className="bg-white p-12 shadow-xl rounded-lg">
          <h2 className="text-[#594a3c] text-3xl font-serif mb-6">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-[#594a3c] text-xl font-bold mb-3">Integrity</h3>
              <p className="text-gray-600">
                We conduct our practice with unwavering honesty and ethical principles in every matter.
              </p>
            </div>
            <div>
              <h3 className="text-[#594a3c] text-xl font-bold mb-3">Excellence</h3>
              <p className="text-gray-600">
                We strive for the highest standards in legal practice and client service.
              </p>
            </div>
            <div>
              <h3 className="text-[#594a3c] text-xl font-bold mb-3">Client Focus</h3>
              <p className="text-gray-600">
                We put our clients' needs first and work tirelessly to achieve their goals.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
