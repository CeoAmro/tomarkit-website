import { Toaster } from "sonner";
import { useState, useEffect } from "react";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-black tracking-tight">TOMARKIT</div>
          <a 
            href="https://calendly.com/ceo-tomarkit/30min" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-6 py-2.5 bg-black text-white font-semibold rounded-lg hover:bg-gray-800 transition-all hover:scale-105"
          >
            Get Started
          </a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-gradient-to-b from-gray-50 to-white">
        {/* Hero Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <div className="animate-fade-in-up">
            <h1 className="text-7xl md:text-8xl font-black mb-6 tracking-tight leading-none">
              GROW YOUR<br />
              <span className="bg-gradient-to-r from-black via-gray-700 to-black bg-clip-text text-transparent">
                BRAND
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto font-light">
              Multi-channel social media marketing that makes brands shine across every platform
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://calendly.com/ceo-tomarkit/30min" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-8 py-4 bg-black text-white font-bold rounded-xl hover:bg-gray-800 transition-all hover:scale-105 shadow-xl hover:shadow-2xl"
              >
                Start Growing Today
              </a>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-black text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black mb-6">WHAT WE DO</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Specialized multi-channel marketing strategies that deliver results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="group bg-white text-black p-8 rounded-2xl hover:scale-105 transition-all duration-300 cursor-pointer">
              <div className="w-16 h-16 bg-black rounded-xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Social Media Strategy</h3>
              <p className="text-gray-600 leading-relaxed">
                Comprehensive multi-platform strategies tailored to your brand's unique voice and goals
              </p>
            </div>

            {/* Service 2 */}
            <div className="group bg-white text-black p-8 rounded-2xl hover:scale-105 transition-all duration-300 cursor-pointer">
              <div className="w-16 h-16 bg-black rounded-xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Content Creation</h3>
              <p className="text-gray-600 leading-relaxed">
                Engaging content that resonates with your audience and drives meaningful interactions
              </p>
            </div>

            {/* Service 3 */}
            <div className="group bg-white text-black p-8 rounded-2xl hover:scale-105 transition-all duration-300 cursor-pointer">
              <div className="w-16 h-16 bg-black rounded-xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Brand Growth</h3>
              <p className="text-gray-600 leading-relaxed">
                Data-driven campaigns that expand your reach and build lasting brand recognition
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured With Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black mb-6">FEATURED WITH</h2>
            <p className="text-xl text-gray-600">
              Trusted by leading brands across industries
            </p>
          </div>

          <div className="bg-white rounded-3xl p-12 shadow-xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center justify-items-center">
              {/* Client logos */}
              <div className="w-full h-24 flex items-center justify-center">
                <img 
                  src="https://polished-pony-114.convex.cloud/api/storage/3ae5699d-45f6-4c5a-a695-d40110fe50ec" 
                  alt="Taro Hut" 
                  className="max-h-20 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <div className="w-full h-24 flex items-center justify-center">
                <img 
                  src="https://polished-pony-114.convex.cloud/api/storage/a9eb6ba1-a51b-4f92-946d-d71011161cb3" 
                  alt="Rooster Bookings" 
                  className="max-h-20 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <div className="w-full h-24 flex items-center justify-center">
                <img 
                  src="https://polished-pony-114.convex.cloud/api/storage/3e1c9383-3c85-48d1-8c47-fe1ad791fa84" 
                  alt="Best Activities" 
                  className="max-h-20 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <div className="w-full h-24 flex items-center justify-center">
                <img 
                  src="https://polished-pony-114.convex.cloud/api/storage/0694b08d-2082-45a0-bf57-2b6957f30645" 
                  alt="Toa Luau" 
                  className="max-h-20 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Channel Excellence Section with Social Media Icons */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-5xl md:text-6xl font-black mb-8 leading-tight">
                MULTI-CHANNEL<br />EXCELLENCE
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                We don't just post content—we create comprehensive marketing strategies that work seamlessly across all major social media platforms.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Strategic Planning</h3>
                    <p className="text-gray-600">Customized strategies aligned with your business goals</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Platform Expertise</h3>
                    <p className="text-gray-600">Deep knowledge of every major social media channel</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Proven Results</h3>
                    <p className="text-gray-600">Track record of growing brands and driving engagement</p>
                  </div>
                </div>
              </div>
            </div>
            <SocialMediaIcons />
          </div>
        </div>
      </section>

      {/* Scheduling Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-6xl font-black mb-6">SCHEDULE A CALL</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Let's discuss how we can help your brand grow across all social media channels
          </p>
          <a 
            href="https://calendly.com/ceo-tomarkit/30min" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block px-12 py-5 bg-black text-white font-bold text-lg rounded-xl hover:bg-gray-800 transition-all hover:scale-105 shadow-xl hover:shadow-2xl"
          >
            Book Your Free Consultation
          </a>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-24 bg-black text-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black mb-4">FOUNDED BY</h2>
          </div>
          
          <div className="bg-white text-black rounded-3xl p-12 shadow-2xl">
            <div className="flex flex-col md:flex-row items-center gap-12">
              {/* Founder photo */}
              <div className="w-48 h-48 rounded-full flex items-center justify-center flex-shrink-0 border-4 border-black overflow-hidden">
                <img 
                  src="https://polished-pony-114.convex.cloud/api/storage/02cfbcd3-ca57-4b20-bae1-14cf97cffcdc" 
                  alt="Amr Ismail" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-4xl font-black mb-4">AMR ISMAIL</h3>
                <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                  Founder & Marketing Strategist
                </p>
                <p className="text-gray-700 leading-relaxed mb-6">
                  With years of experience in multi-channel social media marketing, Amr founded Tomarkit to help brands achieve their full potential across all digital platforms. His strategic approach and deep understanding of social media dynamics have helped numerous brands grow their presence and engage meaningfully with their audiences.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            READY TO GROW?
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Let's create a multi-channel strategy that makes your brand shine
          </p>
          <a 
            href="https://calendly.com/ceo-tomarkit/30min" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block px-12 py-5 bg-black text-white font-bold text-lg rounded-xl hover:bg-gray-800 transition-all hover:scale-105 shadow-xl hover:shadow-2xl"
          >
            Get In Touch
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="text-3xl font-black mb-4">TOMARKIT</div>
              <p className="text-gray-400 mb-6 max-w-md">
                Multi-channel social media marketing that helps brands grow and shine across every platform.
              </p>
              <div className="text-gray-400 text-sm">
                <p>1908 Thomes Ave STE 12702</p>
                <p>Cheyenne, WY 82001</p>
              </div>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Social Media Strategy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Content Creation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Brand Growth</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Analytics</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="mailto:hello@tomarkit.net" className="hover:text-white transition-colors">hello@tomarkit.net</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Tomarkit. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <Toaster />
    </div>
  );
}

// Interactive Social Media Icons Component
function SocialMediaIcons() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isHovering) {
        setMousePosition({ x: e.clientX, y: e.clientY });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isHovering]);

  const socialIcons = [
    { name: 'Facebook', color: '#1877F2', icon: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z', position: { x: 20, y: 15 } },
    { name: 'Instagram', color: '#E4405F', icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z', position: { x: 50, y: 25 } },
    { name: 'Twitter', color: '#1DA1F2', icon: 'M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z', position: { x: 80, y: 40 } },
    { name: 'LinkedIn', color: '#0A66C2', icon: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z', position: { x: 30, y: 70 } },
    { name: 'TikTok', color: '#000000', icon: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z', position: { x: 65, y: 60 } },
    { name: 'YouTube', color: '#FF0000', icon: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z', position: { x: 45, y: 50 } },
  ];

  const calculatePosition = (baseX: number, baseY: number) => {
    if (!isHovering) return { x: baseX, y: baseY };
    
    const container = document.getElementById('social-icons-container');
    if (!container) return { x: baseX, y: baseY };
    
    const rect = container.getBoundingClientRect();
    const centerX = rect.left + (baseX / 100) * rect.width;
    const centerY = rect.top + (baseY / 100) * rect.height;
    
    const distance = Math.sqrt(
      Math.pow(mousePosition.x - centerX, 2) + 
      Math.pow(mousePosition.y - centerY, 2)
    );
    
    const maxDistance = 150;
    const magnetStrength = Math.max(0, 1 - distance / maxDistance);
    
    const dx = (mousePosition.x - centerX) * magnetStrength * 0.3;
    const dy = (mousePosition.y - centerY) * magnetStrength * 0.3;
    
    return {
      x: baseX + (dx / rect.width) * 100,
      y: baseY + (dy / rect.height) * 100
    };
  };

  return (
    <div 
      id="social-icons-container"
      className="relative h-[500px] bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl shadow-2xl overflow-hidden"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {socialIcons.map((social, index) => {
        const pos = calculatePosition(social.position.x, social.position.y);
        return (
          <div
            key={social.name}
            className="absolute transition-all duration-300 ease-out"
            style={{
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <div 
              className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 cursor-pointer"
              style={{ backgroundColor: social.color }}
            >
              <svg 
                className="w-8 h-8 text-white" 
                fill="currentColor" 
                viewBox="0 0 24 24"
              >
                <path d={social.icon} />
              </svg>
            </div>
          </div>
        );
      })}
      
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-center">
        <p className="text-sm text-gray-500 font-medium">Hover to interact with platforms</p>
      </div>
    </div>
  );
}
