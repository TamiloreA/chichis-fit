"use client"
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Menu, X, Quote, Mail, Instagram } from 'lucide-react'

export default function Page() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const containerRef = useRef(null)

  // 1. Register GSAP Plugin immediately
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
  }, [])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  // 2. Handle Mobile Menu Animation
  useEffect(() => {
    if (isMobileMenuOpen) {
      gsap.fromTo('#mobile-menu a', 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.2 }
      )
    }
  }, [isMobileMenuOpen])

  // 3. Main Page Animations
  useLayoutEffect(() => {
    // Create a context to easily clean up all animations on unmount
    let ctx = gsap.context(() => {
      
      // Hero Timeline
      const heroTl = gsap.timeline()
      heroTl
        .from('.anim-hero-title', { y: 100, duration: 1.5, ease: 'power4.out', stagger: 0.15 })
        .from('.anim-text-reveal', { opacity: 0, y: 20, duration: 1 }, '-=1')
        .from('.anim-fade-in', { opacity: 0, y: 20, duration: 1, stagger: 0.2 }, '-=0.8')
        // REMOVED manual opacity-0 class in HTML, handling it here
        .fromTo('.anim-img-reveal', 
          { opacity: 0, rotate: (i) => i === 0 ? 3 : -2 }, 
          { opacity: 1, rotate: (i) => i === 0 ? 3 : -2, duration: 1.5, stagger: 0.3 }, '-=1'
        )

      // Scroll Reveals
      gsap.from('.scroll-reveal-left', { 
        scrollTrigger: { trigger: '#story', start: 'top 75%' }, 
        x: -50, opacity: 0, duration: 1.2, ease: 'power3.out' 
      })
      
      gsap.from('.scroll-reveal-right', { 
        scrollTrigger: { trigger: '#story', start: 'top 75%' }, 
        x: 50, opacity: 0, duration: 1.2, ease: 'power3.out', delay: 0.2 
      })

      gsap.utils.toArray('.product-card').forEach((card) => {
        gsap.from(card, { 
          scrollTrigger: { trigger: card, start: 'top 90%' }, 
          y: 50, opacity: 0, duration: 1, ease: 'power3.out' 
        })
      })

      // Custom Cursor
      if (window.matchMedia('(min-width: 768px)').matches) {
        const cursor = document.getElementById('cursor-dot')
        const onMouseMove = (e) => {
          if (!cursor) return
          gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1, ease: 'power2.out' })
        }
        window.addEventListener('mousemove', onMouseMove)
      }

    }, containerRef) // Scope selector to this component

    return () => ctx.revert() // Cleanup
  }, [])

  // Cursor hover effects outside of GSAP context to keep it simple
  useEffect(() => {
    const cursor = document.getElementById('cursor-dot')
    if (!cursor) return

    const handleEnter = () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(3)'
      cursor.style.opacity = '0.5'
    }
    const handleLeave = () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)'
      cursor.style.opacity = '1'
    }

    const elements = document.querySelectorAll('a, button, .product-card, input')
    elements.forEach((el) => {
      el.addEventListener('mouseenter', handleEnter)
      el.addEventListener('mouseleave', handleLeave)
    })

    return () => {
      elements.forEach((el) => {
        el.removeEventListener('mouseenter', handleEnter)
        el.removeEventListener('mouseleave', handleLeave)
      })
    }
  }, [])

  // Navbar Scroll Effect
  useEffect(() => {
    const nav = document.getElementById('navbar')
    const onScroll = () => {
      if (!nav) return
      if (window.scrollY > 50) {
        nav.classList.add('bg-[#FFF0F5]/90', 'backdrop-blur-md', 'shadow-sm')
      } else {
        nav.classList.remove('bg-[#FFF0F5]/90', 'backdrop-blur-md', 'shadow-sm')
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div ref={containerRef}>
      {/* Cursor - Fixed positioning logic */}
      <div id="cursor-dot" className="hidden md:block fixed top-0 left-0 w-4 h-4 bg-[#2A2426] rounded-full pointer-events-none z-[60] -translate-x-1/2 -translate-y-1/2 transition-transform duration-300"></div>

      <nav className="fixed top-0 w-full z-50 px-6 md:px-12 py-6 flex justify-between items-center transition-all duration-500" id="navbar">
        <a href="#" className="text-2xl md:text-3xl serif italic font-bold tracking-wider z-50 relative text-[#2A2426]">Chi's Fit.</a>
        <div className="hidden md:flex gap-12 text-xs font-medium tracking-[0.2em] uppercase">
          <a href="#story" className="hover:text-[#B78B83] transition-colors">Our Story</a>
          <a href="#collections" className="hover:text-[#B78B83] transition-colors">Collections</a>
          <a href="#contact" className="hover:text-[#B78B83] transition-colors">Contact Us</a>
        </div>
        <div className="flex items-center gap-6 z-50 relative">
          <span className="hidden md:block text-xs tracking-widest cursor-pointer hover:text-[#B78B83]">CART (0)</span>
          <button className="md:hidden text-[#2A2426] focus:outline-none" onClick={toggleMobileMenu}>
            <Menu className="w-8 h-8" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu with clip-path reveal */}
      <div id="mobile-menu" className={`fixed inset-0 bg-[#fff5f8] z-40 flex flex-col justify-center items-center text-center md:hidden ${isMobileMenuOpen ? 'active' : ''}`}>
        <div className="flex flex-col gap-8">
          <a href="#story" onClick={toggleMobileMenu} className="serif text-5xl italic text-[#2A2426] hover:text-[#B78B83] transition-colors">Our Story</a>
          <a href="#collections" onClick={toggleMobileMenu} className="serif text-5xl italic text-[#2A2426] hover:text-[#B78B83] transition-colors">Collections</a>
          <a href="#contact" onClick={toggleMobileMenu} className="serif text-5xl italic text-[#2A2426] hover:text-[#B78B83] transition-colors">Contact</a>
        </div>
        <div className="mt-12 text-xs tracking-[0.2em] uppercase text-gray-400">Follow Us @ChisFit</div>
        <button className="absolute top-6 right-6" onClick={toggleMobileMenu}>
          <X className="w-8 h-8 text-[#2A2426]" />
        </button>
      </div>

      <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-[-1] pointer-events-none flex items-center justify-center" aria-hidden="true">
          <img src="/ethereal-core.jpg" alt="" className="w-full h-full object-cover opacity-40 animate-slow-spin filter contrast-125 saturate-50" />
        </div>
        <div className="relative z-10 text-center px-6">
          <div className="overflow-hidden mb-4">
            <p className="anim-text-reveal text-xs tracking-[0.3em] uppercase text-gray-500">Est. 2025 • Lagos, Nigeria</p>
          </div>
          <h1 className="serif text-6xl md:text-9xl text-[#2A2426] leading-[0.95] mb-8">
            <div className="overflow-hidden"><span className="anim-hero-title block">Sculpt Your</span></div>
            <div className="overflow-hidden"><span className="anim-hero-title block italic text-[#B78B83]">Confidence.</span></div>
          </h1>
          <p className="anim-fade-in text-sm md:text-base text-gray-600 font-light leading-relaxed max-w-md mx-auto mb-10 bg-white/30 backdrop-blur-sm p-4 rounded-xl shadow-sm">
            High-performance activewear engineered for the woman who does it all. Where aesthetic luxury meets functional strength.
          </p>
          <a href="#collections" className="anim-fade-in inline-block px-8 py-4 bg-[#2A2426] text-white text-xs font-medium tracking-widest uppercase rounded-full hover:bg-[#B78B83] transition-all transform hover:scale-105 shadow-lg hover:shadow-xl">Shop The Drop</a>
        </div>
        
        {/* REMOVED opacity-0 here, GSAP handles it, ensuring visibility if JS fails partially */}
        <div className="anim-img-reveal absolute bottom-20 right-10 w-32 md:w-56 aspect-[3/4] hidden sm:block glass-card p-2 rounded">
          <img src="https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover rounded" alt="Yoga" />
        </div>
        <div className="anim-img-reveal absolute top-32 left-10 w-24 md:w-48 aspect-[3/4] hidden sm:block glass-card p-2 rounded">
          <img src="https://images.unsplash.com/photo-1571769267292-e24dfadebbdc?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover rounded" alt="Stretch" />
        </div>
      </section>

      <div className="py-4 bg-[#2A2426] text-[#FFF0F5] border-y border-white/10 marquee-container">
        <div className="marquee-content text-xs md:text-sm tracking-[0.5em] uppercase font-medium">CONFIDENCE • STRENGTH • GRACE • PERFORMANCE • LUXURY • CHI'S FIT • CONFIDENCE • STRENGTH • GRACE • PERFORMANCE • LUXURY • CHI'S FIT •</div>
      </div>

      <section id="story" className="py-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative scroll-reveal-left">
            <div className="w-full h-[500px] md:h-[600px] overflow-hidden rounded-t-[10rem] rounded-b-lg">
              <img src="/Gemini_Generated_Image_5g5qmv5g5qmv5g5q.png" className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" alt="Our Story" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#B78B83] rounded-full flex items-center justify-center text-white text-xs text-center p-4 leading-tight font-medium hidden md:flex">Built by Women <br /> for Women</div>
          </div>
          <div className="space-y-8 scroll-reveal-right">
            <span className="text-xs tracking-[0.3em] text-[#B78B83] uppercase">The Philosophy</span>
            <h2 className="serif text-4xl md:text-6xl leading-none text-[#2A2426]">More Than Just <br /> <span className="italic text-gray-400">Fabric.</span></h2>
            <p className="text-gray-600 font-light leading-relaxed text-lg">Chi's Fit was born from a simple realization: activewear shouldn't force you to choose between looking good and training hard.</p>
            <p className="text-gray-600 font-light leading-relaxed text-lg">We design "Aesthetic Armor"—pieces that hold you in, lift you up, and move with your body's natural rhythm. Whether you're running a marathon or running a business, we want you to feel unstoppable.</p>
            <div className="pt-4">
              <a href="#collections" className="text-xs tracking-widest border-b border-[#2A2426] pb-1 hover:text-[#B78B83] hover:border-[#B78B83] transition-colors uppercase">Read The Full Manifesto</a>
            </div>
          </div>
        </div>
      </section>

      <section id="collections" className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 scroll-fade-up">
            <span className="text-xs tracking-[0.3em] text-gray-400 uppercase">The Armory</span>
            <h2 className="serif text-4xl md:text-5xl mt-4 mb-4 text-[#2A2426]">Current Favorites</h2>
            <div className="w-12 h-px bg-[#B78B83] mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-12">
            <div className="group cursor-pointer product-card">
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-[#f7f7f7] rounded-sm mb-4">
                <span className="absolute top-3 left-3 bg-[#2A2426] text-white text-[10px] px-3 py-1 uppercase tracking-widest z-10">Best Seller</span>
                <img src="https://images.unsplash.com/photo-1506619216599-9d16d0903dfd?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Leggings" />
                <div className="absolute bottom-0 left-0 w-full bg-white/90 py-3 text-center translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-xs uppercase tracking-widest font-bold hover:text-[#B78B83]">Quick Add</span>
                </div>
              </div>
              <div className="flex justify-between items-start px-1">
                <div>
                  <h3 className="serif text-xl italic">The Sculpt Legging</h3>
                  <p className="text-xs text-gray-500 mt-1">Rose Dust / High Waist</p>
                </div>
                <span className="serif text-lg">$88</span>
              </div>
            </div>

            <div className="group cursor-pointer product-card">
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-[#f7f7f7] rounded-sm mb-4">
                <span className="absolute top-3 left-3 bg-[#B78B83] text-white text-[10px] px-3 py-1 uppercase tracking-widest z-10">New</span>
                <img src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Bra" />
                <div className="absolute bottom-0 left-0 w-full bg-white/90 py-3 text-center translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-xs uppercase tracking-widest font-bold hover:text-[#B78B83]">Quick Add</span>
                </div>
              </div>
              <div className="flex justify-between items-start px-1">
                <div>
                  <h3 className="serif text-xl italic">Halo Sports Bra</h3>
                  <p className="text-xs text-gray-500 mt-1">Pearl White / Low Impact</p>
                </div>
                <span className="serif text-lg">$54</span>
              </div>
            </div>

            <div className="group cursor-pointer product-card">
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-[#f7f7f7] rounded-sm mb-4">
                <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Jacket" />
                <div className="absolute bottom-0 left-0 w-full bg-white/90 py-3 text-center translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-xs uppercase tracking-widest font-bold hover:text-[#B78B83]">Quick Add</span>
                </div>
              </div>
              <div className="flex justify-between items-start px-1">
                <div>
                  <h3 className="serif text-xl italic">Warm-Up Jacket</h3>
                  <p className="text-xs text-gray-500 mt-1">Midnight / Thermal</p>
                </div>
                <span className="serif text-lg">$110</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-[#F9F5F2]">
        <div className="max-w-4xl mx-auto text-center">
          <Quote className="w-8 h-8 text-[#B78B83] mx-auto mb-6 opacity-50" />
          <div className="relative overflow-hidden h-48">
            <div className="absolute w-full transition-opacity duration-500 opacity-100 testimonial-slide">
              <h3 className="serif text-2xl md:text-4xl italic text-[#2A2426] leading-relaxed mb-6">"Finally, leggings that don't roll down when I squat. The fabric feels like second skin. I've never felt more confident at the gym."</h3>
              <p className="text-xs tracking-widest uppercase font-bold">— Sarah A., Lagos</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 px-6 md:px-12 bg-[#2A2426] text-[#FFF0F5]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
          <div className="space-y-8">
            <span className="text-xs tracking-[0.3em] text-[#B78B83] uppercase">Get In Touch</span>
            <h2 className="serif text-5xl md:text-6xl leading-none">Let's Build <br /> <span className="italic text-gray-400">Together.</span></h2>
            <p className="text-gray-400 font-light leading-relaxed">Have a question about sizing, shipping, or just want to say hi? We're always here for our community.</p>
            <div className="space-y-4 pt-8">
              <div className="flex items-center gap-4 text-sm tracking-wider">
                <Mail className="w-4 h-4 text-[#B78B83]" />
                hello@chisfit.com
              </div>
              <div className="flex items-center gap-4 text-sm tracking-wider">
                <Instagram className="w-4 h-4 text-[#B78B83]" />
                @chisfit
              </div>
            </div>
          </div>
          <form className="space-y-8 p-8 border border-white/10 rounded-lg bg-white/5 backdrop-blur-sm">
            <div>
              <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">Name</label>
              <input type="text" className="w-full bg-transparent border-b border-gray-600 py-2 text-white outline-none focus:border-[#B78B83] transition-colors" />
            </div>
            <div>
              <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">Email</label>
              <input type="email" className="w-full bg-transparent border-b border-gray-600 py-2 text-white outline-none focus:border-[#B78B83] transition-colors" />
            </div>
            <div>
              <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">Message</label>
              <textarea rows={3} className="w-full bg-transparent border-b border-gray-600 py-2 text-white outline-none focus:border-[#B78B83] transition-colors"></textarea>
            </div>
            <button className="w-full py-4 bg-[#FFF0F5] text-[#2A2426] text-xs font-bold uppercase tracking-widest hover:bg-[#B78B83] hover:text-white transition-colors">Send Message</button>
          </form>
        </div>
      </section>

      <section className="py-20 px-6 text-center bg-white">
        <h2 className="serif text-3xl md:text-4xl italic text-[#2A2426] mb-4">Join The Inner Circle</h2>
        <p className="text-gray-500 text-sm mb-8">Early access to drops, wellness tips, and exclusive events.</p>
        <div className="max-w-md mx-auto flex border-b border-gray-300 pb-2">
          <input type="email" placeholder="Your Email Address" className="flex-grow outline-none text-sm bg-transparent" />
          <button className="text-xs tracking-widest font-bold text-[#B78B83] uppercase">Subscribe</button>
        </div>
      </section>

      <footer className="py-12 bg-[#FFF0F5] text-center border-t border-gray-200">
        <h2 className="serif text-6xl md:text-9xl opacity-10 italic select-none text-[#2A2426]">CHI'S FIT</h2>
        <div className="flex flex-col md:flex-row justify-center gap-4 md:gap-8 mt-[-10px] relative z-10 text-[10px] tracking-widest text-gray-500 uppercase">
          <p>© 2025 Chi's Fit. All Rights Reserved.</p>
          <div className="flex justify-center gap-4">
            <a href="#" className="hover:text-[#B78B83]">Privacy</a>
            <a href="#" className="hover:text-[#B78B83]">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  )
}