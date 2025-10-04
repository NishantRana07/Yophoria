"use client"
import React, { useState, useEffect } from 'react';

export default function HomePage() {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');
        
        * {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        
        h1, h2, h3, h4, h5, h6 {
          font-family: 'Space Grotesk', sans-serif;
        }
      `}</style>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center h-20">
            <div className="text-xl tracking-tight font-medium">
              AI Companion
            </div>
            
            <div className="hidden md:flex items-center space-x-12">
              <a href="#features" className="text-sm text-white/60 hover:text-white transition-colors">Features</a>
              <a href="#technology" className="text-sm text-white/60 hover:text-white transition-colors">Technology</a>
              <a href="#about" className="text-sm text-white/60 hover:text-white transition-colors">About</a>
              <button className="text-sm bg-white text-black px-6 py-2.5 hover:bg-white/90 transition-all">
                Get Started
              </button>
            </div>

            <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-black border-t border-white/10">
            <div className="px-6 py-4 space-y-4">
              <a href="#features" className="block text-sm text-white/60">Features</a>
              <a href="#technology" className="block text-sm text-white/60">Technology</a>
              <a href="#about" className="block text-sm text-white/60">About</a>
              <button className="w-full text-sm bg-white text-black px-6 py-2.5">Get Started</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-32 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl">
            <div className="mb-8 text-sm text-white/40 tracking-wider uppercase">
              Next Generation Communication
            </div>
            
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-none mb-8 tracking-tight">
              Real-time video conversations with AI companions
            </h1>
            
            <p className="text-xl md:text-2xl text-white/60 mb-12 max-w-2xl font-light leading-relaxed">
              A platform for human-like interactions through peer-to-peer video calls, intelligent chat, and personalized AI tutoring experiences.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-20">
              <button className="text-sm bg-white text-black px-8 py-4 hover:bg-white/90 transition-all font-medium">
                Start Free Trial
              </button>
              <button className="text-sm border border-white/20 px-8 py-4 hover:bg-white/5 transition-all font-medium">
                View Documentation
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-white/10">
              <div>
                <div className="text-3xl font-bold mb-2">99.9%</div>
                <div className="text-sm text-white/40">Uptime SLA</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">&lt;50ms</div>
                <div className="text-sm text-white/40">Latency</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">P2P</div>
                <div className="text-sm text-white/40">WebRTC</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">E2E</div>
                <div className="text-sm text-white/40">Encrypted</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 px-6 lg:px-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <div className="text-sm text-white/40 tracking-wider uppercase mb-4">Features</div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight max-w-3xl">
              Built for seamless real-time interaction
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10">
            {[
              {
                title: "WebRTC Video Streaming",
                description: "Peer-to-peer video calls with minimal latency. Direct browser-to-browser connections for optimal performance."
              },
              {
                title: "Multiple AI Personas",
                description: "Select from diverse AI companions, each with unique personalities, expertise, and voice characteristics."
              },
              {
                title: "Real-time Chat",
                description: "Integrated text messaging alongside video calls via WebSocket signaling for instant communication."
              },
              {
                title: "Advanced AI Integration",
                description: "Powered by Google Gemini and LangMem for context-aware, natural language conversations."
              },
              {
                title: "Call Controls",
                description: "Mute microphone, toggle camera, track call duration, and enable live captions during sessions."
              },
              {
                title: "Session Recording",
                description: "Optional recording capabilities for later review and analysis of your conversation sessions."
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-black p-8 hover:bg-white/5 transition-colors">
                <h3 className="text-xl font-semibold mb-3 tracking-tight">{feature.title}</h3>
                <p className="text-white/50 leading-relaxed text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section id="technology" className="py-32 px-6 lg:px-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            <div>
              <div className="text-sm text-white/40 tracking-wider uppercase mb-4">Technology</div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">
                Modern stack for high performance
              </h2>
              <p className="text-white/60 text-lg leading-relaxed mb-12">
                Built with enterprise-grade technologies to ensure reliability, scalability, and optimal user experience across all platforms.
              </p>
              
              <div className="space-y-6">
                <div className="border-l-2 border-white/20 pl-6">
                  <h4 className="font-semibold mb-2">Frontend Architecture</h4>
                  <p className="text-white/50 text-sm">Next.js with TypeScript for type-safe, performant React applications</p>
                </div>
                <div className="border-l-2 border-white/20 pl-6">
                  <h4 className="font-semibold mb-2">Backend Infrastructure</h4>
                  <p className="text-white/50 text-sm">FastAPI with Python, Redis for caching, real-time WebSocket signaling</p>
                </div>
                <div className="border-l-2 border-white/20 pl-6">
                  <h4 className="font-semibold mb-2">AI & Communication</h4>
                  <p className="text-white/50 text-sm">Google Gemini AI, ElevenLabs voice synthesis, WebRTC peer connections</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { name: "Next.js", category: "Frontend Framework" },
                { name: "TypeScript", category: "Type System" },
                { name: "FastAPI", category: "Backend API" },
                { name: "Python", category: "Server Language" },
                { name: "Google Gemini", category: "AI Model" },
                { name: "WebRTC", category: "Real-time Communication" },
                { name: "Socket.IO", category: "WebSocket Layer" },
                { name: "Redis", category: "Data Store" },
                { name: "LangMem", category: "Memory Management" },
                { name: "ElevenLabs", category: "Voice Synthesis" }
              ].map((tech, idx) => (
                <div key={idx} className="flex justify-between items-center border border-white/10 p-4 hover:border-white/20 transition-colors">
                  <span className="font-medium">{tech.name}</span>
                  <span className="text-sm text-white/40">{tech.category}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Implementation Section */}
      <section className="py-32 px-6 lg:px-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <div className="text-sm text-white/40 tracking-wider uppercase mb-4">Implementation</div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight max-w-3xl">
              How it works
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-16">
            {[
              {
                step: "01",
                title: "Select Companion",
                description: "Browse available AI personas fetched from the backend API. Each companion has unique voice characteristics and personality traits."
              },
              {
                step: "02",
                title: "Establish Connection",
                description: "WebRTC peer connection is negotiated through Socket.IO signaling. ICE servers handle NAT traversal for direct browser-to-browser streaming."
              },
              {
                step: "03",
                title: "Interact in Real-time",
                description: "Two-way video stream with integrated chat. AI companion responds using Google Gemini with voice synthesis from ElevenLabs."
              }
            ].map((item, idx) => (
              <div key={idx}>
                <div className="text-6xl font-bold text-white/10 mb-6">{item.step}</div>
                <h3 className="text-2xl font-semibold mb-4 tracking-tight">{item.title}</h3>
                <p className="text-white/50 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* API Overview Section */}
      <section className="py-32 px-6 lg:px-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <div className="text-sm text-white/40 tracking-wider uppercase mb-4">API Specification</div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight max-w-3xl">
              Complete backend interface
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="border border-white/10 p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs bg-white text-black px-3 py-1 font-medium">POST</span>
                  <code className="text-sm text-white/60">/api/video/rooms</code>
                </div>
                <p className="text-sm text-white/50">Create new video room with companion assignment</p>
              </div>

              <div className="border border-white/10 p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs bg-white/10 px-3 py-1 font-medium">GET</span>
                  <code className="text-sm text-white/60">/api/video/rooms/:roomId</code>
                </div>
                <p className="text-sm text-white/50">Fetch or validate room information and status</p>
              </div>

              <div className="border border-white/10 p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs bg-white/10 px-3 py-1 font-medium">GET</span>
                  <code className="text-sm text-white/60">/api/webrtc/config</code>
                </div>
                <p className="text-sm text-white/50">Provide ICE server configuration for WebRTC</p>
              </div>

              <div className="border border-white/10 p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs bg-white/10 px-3 py-1 font-medium">GET</span>
                  <code className="text-sm text-white/60">/api/companions</code>
                </div>
                <p className="text-sm text-white/50">List available companions with metadata and voice IDs</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="border border-white/10 p-6">
                <h4 className="font-semibold mb-4">WebSocket Events</h4>
                <div className="space-y-3">
                  {['join', 'offer', 'answer', 'candidate', 'leave', 'end'].map((event, idx) => (
                    <div key={idx} className="flex items-center justify-between text-sm">
                      <code className="text-white/60">{event}</code>
                      <span className="text-white/40">Signal event</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-white/10 p-6">
                <h4 className="font-semibold mb-4">Frontend Contracts</h4>
                <div className="space-y-3 text-sm">
                  <div>
                    <code className="text-white/60">VideoCallModal.tsx</code>
                    <p className="text-white/40 mt-1">Main call interface component</p>
                  </div>
                  <div>
                    <code className="text-white/60">useWebRTC.ts</code>
                    <p className="text-white/40 mt-1">WebRTC connection management hook</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 lg:px-12 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-sm text-white/40 tracking-wider uppercase mb-4">About</div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">
            Building the future of AI interaction
          </h2>
          <p className="text-xl text-white/60 mb-12 leading-relaxed">
            This platform represents a foundational step towards creating sophisticated, multi-agent conversational AI systems with real-time video capabilities and context-aware intelligence.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div className="border border-white/10 p-6">
              <h4 className="font-semibold mb-3">Education</h4>
              <p className="text-sm text-white/50">AI tutors for personalized learning experiences</p>
            </div>
            <div className="border border-white/10 p-6">
              <h4 className="font-semibold mb-3">Professional</h4>
              <p className="text-sm text-white/50">Coaching and skill development assistance</p>
            </div>
            <div className="border border-white/10 p-6">
              <h4 className="font-semibold mb-3">Accessibility</h4>
              <p className="text-sm text-white/50">Making AI interaction natural and inclusive</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 lg:px-12 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8">
            Ready to get started?
          </h2>
          <p className="text-xl text-white/60 mb-12">
            Start building with AI companions today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="text-sm bg-white text-black px-8 py-4 hover:bg-white/90 transition-all font-medium">
              Start Free Trial
            </button>
            <button className="text-sm border border-white/20 px-8 py-4 hover:bg-white/5 transition-all font-medium">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 lg:px-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="font-medium mb-4">AI Companion</div>
              <p className="text-sm text-white/40 leading-relaxed">
                Real-time video communication platform for AI interactions
              </p>
            </div>
            
            <div>
              <div className="text-sm font-medium mb-4 text-white/60">Product</div>
              <div className="space-y-2">
                <a href="#" className="block text-sm text-white/40 hover:text-white transition-colors">Features</a>
                <a href="#" className="block text-sm text-white/40 hover:text-white transition-colors">Documentation</a>
                <a href="#" className="block text-sm text-white/40 hover:text-white transition-colors">API Reference</a>
              </div>
            </div>
            
            <div>
              <div className="text-sm font-medium mb-4 text-white/60">Company</div>
              <div className="space-y-2">
                <a href="#" className="block text-sm text-white/40 hover:text-white transition-colors">About</a>
                <a href="#" className="block text-sm text-white/40 hover:text-white transition-colors">Contact</a>
                <a href="#" className="block text-sm text-white/40 hover:text-white transition-colors">Support</a>
              </div>
            </div>
            
            <div>
              <div className="text-sm font-medium mb-4 text-white/60">Legal</div>
              <div className="space-y-2">
                <a href="#" className="block text-sm text-white/40 hover:text-white transition-colors">Privacy</a>
                <a href="#" className="block text-sm text-white/40 hover:text-white transition-colors">Terms</a>
                <a href="#" className="block text-sm text-white/40 hover:text-white transition-colors">Security</a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-white/40">
              © 2025 AI Companion. All rights reserved.
            </div>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-white/40 hover:text-white transition-colors">GitHub</a>
              <a href="#" className="text-sm text-white/40 hover:text-white transition-colors">Twitter</a>
              <a href="#" className="text-sm text-white/40 hover:text-white transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}