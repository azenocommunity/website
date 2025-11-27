import React, { useState, useEffect } from 'react';
import { 
  Code, 
  Users, 
  Rocket, 
  Trophy, 
  Calendar, 
  MapPin, 
  ChevronRight, 
  Menu, 
  X, 
  Github, 
  Linkedin, 
  Instagram,
  Zap,
  Cpu,
  Globe
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'BuildFest\'25', href: '#buildfest', highlight: true },
    { name: 'Mission', href: '#mission' },
    { name: 'Team', href: '#team' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/80 backdrop-blur-md border-b border-slate-800' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
              AZENO
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    link.highlight 
                      ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/30' 
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-950 border-b border-slate-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                    link.highlight 
                      ? 'bg-blue-600 text-white' 
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-slate-950">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-900/30 border border-blue-500/30 text-blue-400 text-sm font-medium mb-8">
          <span className="flex h-2 w-2 relative mr-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          Join the revolution in student innovation
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
          Build the Future with <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
            Azeno
          </span>
        </h1>

        <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-400">
          Empowering young developers through hands-on learning and real-world project building.
          Founded by Ashraf and Swapnil to bridge the gap between learning and doing.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <a href="#buildfest" className="px-8 py-4 rounded-lg bg-white text-slate-950 font-bold hover:bg-slate-200 transition-colors flex items-center gap-2">
            Register for BuildFest <ChevronRight size={20} />
          </a>
          <a href="#about" className="px-8 py-4 rounded-lg bg-slate-800 text-white font-semibold hover:bg-slate-700 transition-colors border border-slate-700">
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
};

const BuildFest = () => {
  const features = [
    { icon: <Users size={24} />, text: "100+ Students & Developers" },
    { icon: <Code size={24} />, text: "2-Day Hack + Pitch" },
    { icon: <Cpu size={24} />, text: "Industry Problem Statements" },
    { icon: <Zap size={24} />, text: "Mentorship Sessions" },
    { icon: <Trophy size={24} />, text: "Certificates + Goodies" },
    { icon: <Rocket size={24} />, text: "Internship Opportunities" },
  ];

  return (
    <section id="buildfest" className="py-20 bg-slate-900 relative border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div>
            <span className="text-blue-500 font-bold tracking-wider uppercase">Upcoming Event</span>
            <h2 className="mt-2 text-4xl md:text-5xl font-bold text-white mb-6">
              BuildFest<span className="text-blue-500">'25</span>
            </h2>
            <p className="text-lg text-slate-400 mb-8">
              The ultimate showdown for student developers. Solve real industry problems,
              connect with mentors, and pitch your ideas to win big.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {features.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-slate-300 p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                  <div className="text-blue-400">{item.icon}</div>
                  <span className="font-medium">{item.text}</span>
                </div>
              ))}
            </div>

            {/* UPDATED BUTTON LINK HERE */}
            <a 
              href="https://tally.so/r/kddpxM" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold rounded-xl shadow-lg shadow-blue-900/20 transition-all transform hover:scale-105 inline-flex justify-center items-center"
            >
              Secure Your Spot Now
            </a>
          </div>

          {/* Right Card / Visual */}
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-30"></div>
            <div className="relative bg-slate-950 p-8 rounded-2xl border border-slate-800">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-white">Event Details</h3>
                  <p className="text-slate-400">Don't miss the timeline</p>
                </div>
                <div className="bg-blue-500/10 p-3 rounded-lg">
                  <Calendar className="text-blue-400" size={32} />
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    <div className="w-0.5 h-full bg-slate-800 my-1"></div>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Registration Opens</h4>
                    <p className="text-sm text-slate-400">Join the waitlist today</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                    <div className="w-0.5 h-full bg-slate-800 my-1"></div>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Hackathon Begins</h4>
                    <p className="text-sm text-slate-400">Day 1: Ideation & Coding</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-pink-500"></div>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Final Pitching</h4>
                    <p className="text-sm text-slate-400">Day 2: Demo & Awards</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

const Pillars = () => {
  const pillars = [
    {
      title: "Innovation",
      desc: "Pushing boundaries with creative solutions.",
      color: "from-blue-400 to-cyan-400"
    },
    {
      title: "Community",
      desc: "A vibrant space where students collaborate.",
      color: "from-purple-400 to-pink-400"
    },
    {
      title: "Opportunity",
      desc: "Networking, internships, and industry exposure.",
      color: "from-amber-400 to-orange-400"
    },
    {
      title: "Impact",
      desc: "Building projects that solve real problems.",
      color: "from-emerald-400 to-green-400"
    }
  ];

  return (
    <section id="mission" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Core Pillars</h2>
        <p className="text-slate-400 max-w-2xl mx-auto mb-16">
          Azeno stands for more than just code. We are building a mindset.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => (
            <div key={idx} className="group p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-600 transition-all hover:-translate-y-2">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${pillar.color} mb-6 mx-auto opacity-80 group-hover:opacity-100 transition-opacity`}></div>
              <h3 className="text-xl font-bold text-white mb-2">{pillar.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">About Azeno</h2>
          <p className="text-lg text-slate-300 leading-relaxed">
            Azeno is a student-led tech community co-founded by <span className="text-blue-400 font-bold">Ashraf</span> and <span className="text-purple-400 font-bold">Swapnil</span>. 
            Started with a simple vision, Azeno has grown into a vibrant space where students collaborate, 
            build impactful projects, attend hackathons, and connect with industry professionals.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-8 rounded-2xl bg-slate-800/50 border border-slate-700">
            <Code className="text-blue-400 mb-4" size={32} />
            <h3 className="text-xl font-bold text-white mb-2">Practical Skills</h3>
            <p className="text-slate-400">We move beyond theory. Our workshops focus on practical skill-building that makes you job-ready.</p>
          </div>
          <div className="p-8 rounded-2xl bg-slate-800/50 border border-slate-700">
            <Globe className="text-purple-400 mb-4" size={32} />
            <h3 className="text-xl font-bold text-white mb-2">Real Collaboration</h3>
            <p className="text-slate-400">Work on real-world projects with peers. Learn version control, teamwork, and deployment.</p>
          </div>
          <div className="p-8 rounded-2xl bg-slate-800/50 border border-slate-700">
            <Users className="text-pink-400 mb-4" size={32} />
            <h3 className="text-xl font-bold text-white mb-2">Industry Network</h3>
            <p className="text-slate-400">Gain early industry exposure through our expert talks, mentorship programs, and internships.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-950 pt-16 pb-8 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <span className="text-2xl font-bold text-white mb-4 block">AZENO</span>
            <p className="text-slate-400 max-w-sm">
              Empowering the next generation of innovators. Join us to learn, build, and grow together.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Community</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#about" className="hover:text-blue-400 transition-colors">About Us</a></li>
              <li><a href="#team" className="hover:text-blue-400 transition-colors">Founders</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Events</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Projects</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors bg-slate-900 p-2 rounded-lg">
                <Github size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors bg-slate-900 p-2 rounded-lg">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors bg-slate-900 p-2 rounded-lg">
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-900 pt-8 text-center text-slate-500 text-sm">
          <p>© 2025 Azeno Community. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  
  // This effect updates the website title when the site loads
  useEffect(() => {
    document.title = "Azeno Community | Premiers BuildFest";
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-blue-500/30 font-sans">
      <Navbar />
      <main>
        <Hero />
        <About />
        <BuildFest />
        <Pillars />
      </main>
      <Footer />
    </div>
  );
}