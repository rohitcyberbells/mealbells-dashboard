import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

const NAV_LINKS = ['Features', 'Solutions', 'Pricing', 'Success Stories']

const FEATURES = [
  {
    icon: 'calendar_today',
    bg: 'bg-[#ffdbc8]',
    iconColor: 'text-[#984800]',
    title: 'Daily Menu Updates',
    desc: 'Real-time menu notifications and selection reminders for every employee.',
  },
  {
    icon: 'person_check',
    bg: 'bg-[#d9e3f9]',
    iconColor: 'text-[#555f71]',
    title: 'Smart Attendance',
    desc: 'Sync meal plans automatically with office attendance and remote status.',
  },
  {
    icon: 'auto_awesome',
    bg: 'bg-[#ebe1d8]',
    iconColor: 'text-[#645d56]',
    title: 'Tiffin Automation',
    desc: 'Eliminate manual counting with automatic tallying and vendor reporting.',
  },
  {
    icon: 'star',
    bg: 'bg-[#ffdbc8]',
    iconColor: 'text-[#984800]',
    title: 'Ratings & Reviews',
    desc: 'Gather immediate feedback on food quality to maintain high catering standards.',
  },
]

const WALKTHROUGH_STEPS = [
  {
    id: 1,
    tag: 'Product Walkthrough',
    title: 'Real-Time Admin Dashboard',
    desc: 'Monitor meal distribution, vendor performance, and employee preferences from a powerful centralized hub. Get predictive insights on food waste and optimize your lunch budget effectively.',
    bullets: ['Live meal tally and tracking', 'Automated billing and invoices'],
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBB8hebsT6iYelNYxxdShpg2j5GcR5ObadjDCHEsx1bCxnmGTCywsZXhG4Tqf8juZszWpinQ0VvFdKpMZKM35eNLe6dvhahbnUsSL2vy74-QFqgCmG6E-voDaJCfNuRmbescDE4ZY4jAsDY5KIlQkti0OjtN1-kQxdpc2pvsjmRD4ttJCgeNzLlM9HS-FKLoddjaIbtM6_ZUiJiuPswVYy3-QcUQVDq3Q1B1WYr9LySnIENRj84LY3K39KUlqq4q5zJxlfH82-3IG77',
    imgAlt: 'Admin Dashboard',
  },
  {
    id: 2,
    tag: 'Efficiency Hub',
    title: 'Seamless Vendor Integration',
    desc: 'Bridge the gap between your office and the kitchen. Vendors receive automated counts every morning, reducing miscommunication and ensuring every employee gets their preferred meal.',
    bullets: [],
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBs8Na40nAd4vC31zTUoeTpjzITKGifCv5yseD0jyJsGezujehfRgt4s2oUms9aK04ZQl4spXCMaePtbIX8ZGFJXE6kj8S35Wp1V3bqPiE9l-gAF43XCJXAYQUFEfhV4UwhHlpPfi77QuU1efR8RC1sdNTJ6olZjMmHy4p9U9HGI1AEYCrKtyjOI7Mw890CgKWYM7EB9Kfl4nCx3fey7RRUgKPJZm-Ze42kXFceA8KKwcoCmgx7aXUqge5KWmY4ll0Xw1NA1Cecrma4',
    imgAlt: 'Vendor Integration',
  },
  {
    id: 3,
    tag: 'Employee Delight',
    title: 'Employee-Centric Experience',
    desc: 'A mobile app employees actually love to use. Browse the menu, select meals for the week, and provide instant feedback with just a few taps. Never miss a meal or a menu change again.',
    bullets: [],
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDnzIWSgogo2M6aqrvSX4ECnUTpIavhlFQEzPieaTPewS3H_A4m_73L694FZtJQ5dDWk3QI0SxjcUABXQDJBn7GlgW9nnk3Ww9Z4KC-Rhb2ItyhjGCAXKrj--uALIZiHoWLJPR_4gQ4Ki8AjpLTmW5FlGsBjM7I3-ieCZBgAozj3qy3vdtKoCq0uufr28NSO3lSR5SfEZZoZTTB6obWANfvoPURJnOET9u6FeHF6IJ71KL509rP4Y0IYJrS58p3F3BNmGLRrGq--QNm',
    imgAlt: 'Employee Experience',
  },
]

const STATS = [
  { value: '15,000+', label: 'Meals Delivered' },
  { value: '98%', label: 'Waste Reduction' },
  { value: '120+', label: 'Happy Offices' },
  { value: '4.9/5', label: 'Satisfaction Score' },
]

const PRICING = [
  {
    name: 'Basic',
    sub: 'For small startups',
    price: '$49',
    period: '/month',
    features: ['Up to 25 employees', 'Weekly menu selection', 'Basic reporting'],
    cta: 'Start Free Trial',
    highlight: false,
  },
  {
    name: 'Standard',
    sub: 'For growing companies',
    price: '$129',
    period: '/month',
    features: ['Up to 100 employees', 'Real-time admin dashboard', 'Vendor portal integration', 'Employee feedback tools'],
    cta: 'Get Started',
    highlight: true,
  },
  {
    name: 'Enterprise',
    sub: 'Customized for large scale',
    price: 'Custom',
    period: '',
    features: ['Unlimited employees', 'Multi-vendor management', 'SSO & Advanced Security', '24/7 Priority Support'],
    cta: 'Contact Sales',
    highlight: false,
  },
]

const TESTIMONIALS = [
  {
    quote: '"MealBells has completely removed the morning stress of tallying lunch orders. The automated reports are a lifesaver for our admin team."',
    name: 'Sarah Jenkins',
    role: 'HR Manager, TechFlow',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlFmUtDFaMjBHyhLSGautpGxAH9GhZsk9OjcGwqiU8VXE00EZS02_-S6OjK4ewu_2TIc8D3uxQoENx9vEGl0_Bdmy3EdpwvhSqV2Y4Y_tbfzv7TCDiG4pR0nbjTRqdn9hp1kAiPbKvNGKTldMn-_vCZbqhl80ih-GIN4F4osSM9zaLteB6lnuo9QD8z__6IOo4vdCa9eJf-V3ePjvSf5i-KH1z-ZdtHigNjoJxve7J7dPXNvD9Ht7znfaMiFBdz0ZEu096B7x-K0Bs',
  },
  {
    quote: '"The mobile app is so intuitive. Being able to see what\'s for meal and providing feedback instantly has significantly boosted office morale."',
    name: 'Michael Chen',
    role: 'Engineer, Innovate Lab',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCKPAbLSJNW-QkwMY-pWY_GhTLx1Gp-vsEYoKvKLfFjL4Jtv89xtQ5-FEVGzVEhWUDaXMM5JQ7pF6G65rUWyNTMBj4W6mRkmlPrARQyuOw23D11syhBK-w4iViUSNzsmH_-UxnCODWrot5fk8XgXWhutCkxShH_ztV2TQ5fUjBj2UpqrrPuRI0KuudvDDjRubi8tl4eOg5HjGMRoGUtTAwxQr71_xaZ9nKMLbdd0dRSN-Xsrp9M8sKTy6PRYjvmyObMohTsxTGKagLK',
  },
  {
    quote: '"As a catering vendor, MealBells is a game-changer. We get precise counts daily, which has reduced our food waste by nearly 30%."',
    name: "Robert D'Angelo",
    role: 'Director, GreenBites Catering',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDf5eFxFhbpOfR1muoxuw7FhICirl07VBPmUhc42Agl8iQ2mnNa_9SvbyWJuQT154VOUOrQ1FsWqORxMAvxQPMkuaD484IojJBzCIgu08S2Zl5RffkkjD--BqjTb52J5V6tMNQaLWAx23hir4FkxVT6QLXQmzulc6i3ywFB1i3MK5auxPlmKa0l1NMMJ2AgkX20yKS4SmQmEevncCZCkC2m2tWZf4Bt0UfWKhfE1u1UetdVvMRv88IH_11imZ6gOqaNBWwGxSwX6Yfb',
  },
]

const FOOTER_LINKS = {
  Product: ['Features', 'Integrations', 'Mobile App', 'Enterprise'],
  Resources: ['Help Center', 'API Docs', 'Customer Stories', 'Pricing'],
  Contact: ['Support', 'Sales', 'Twitter', 'LinkedIn'],
}


function MaterialIcon({ name, filled = false, className = '' }) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      style={filled ? { fontVariationSettings: "'FILL' 1" } : {}}
    >
      {name}
    </span>
  )
}

function StarRow() {
  return (
    <div className="flex gap-1 mb-6">
      {[...Array(5)].map((_, i) => (
        <MaterialIcon key={i} name="star" filled className="text-[#f47d1f]" />
      ))}
    </div>
  )
}


function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -60, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }
    )
  }, [])

  return (
    <header
      ref={navRef}
      className="fixed top-0 left-0 w-full z-50 bg-[#f8f9ff]/90 backdrop-blur-md shadow-sm"
    >
      <nav className="flex justify-between items-center w-full px-5 md:px-16 py-4 max-w-[1280px] mx-auto">
        {/* Logo */}
        <span className="text-2xl font-bold text-[#0d1c2e] font-['Plus_Jakarta_Sans']">
          MealBells
        </span>

        {/* Desktop links */}
        <div className="hidden md:flex items-center space-x-8">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link}
              href="#"
              className={`font-medium transition-colors duration-200 ${
                i === 0
                  ? 'text-[#f47d1f] font-bold border-b-2 border-[#f47d1f]'
                  : 'text-[#574236] hover:text-[#f47d1f]'
              }`}
            >
              {link}
            </a>
          ))}
        </div>

        {/* Desktop CTA buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => navigate('/login')}
            className="text-[#574236] font-medium px-4 py-2 opacity-80 hover:opacity-100 transition-opacity"
          >
            Login
          </button>
          <button
            onClick={() => navigate('/login')}
            className="bg-[#f47d1f] text-white font-bold px-6 py-2 rounded-lg active:scale-95 transition-transform hover:bg-[#984800]"
          >
            Get Started
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-[#0d1c2e]"
          onClick={() => setMenuOpen((p) => !p)}
          aria-label="Toggle menu"
        >
          <MaterialIcon name={menuOpen ? 'close' : 'menu'} className="text-3xl" />
        </button>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-[#f8f9ff] border-t border-[#dec1b1]/40 px-5 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a key={link} href="#" className="text-[#574236] font-medium hover:text-[#f47d1f]">
              {link}
            </a>
          ))}
          <button
            onClick={() => navigate('/login')}
            className="text-[#574236] font-medium py-2 text-left"
          >
            Login
          </button>
          <button
            onClick={() => navigate('/login')}
            className="bg-[#f47d1f] text-white font-bold px-6 py-3 rounded-lg w-full"
          >
            Get Started
          </button>
        </div>
      )}
    </header>
  )
}


function HeroSection() {
  const headingRef = useRef(null)
  const subRef = useRef(null)
  const btnsRef = useRef(null)
  const imgRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.fromTo(headingRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 0.3)
      .fromTo(subRef.current,    { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.55)
      .fromTo(btnsRef.current,   { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.75)
      .fromTo(imgRef.current,    { scale: 0.95, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9 }, 0.4)
  }, [])

  return (
    <section className="max-w-[1280px] mx-auto px-5 md:px-16 pt-32 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div className="space-y-8">
        <h1
          ref={headingRef}
          className="text-4xl md:text-[56px] leading-[1.15] font-bold tracking-tight text-[#0d1c2e] font-['Plus_Jakarta_Sans']"
        >
          Smart Meal Management for{' '}
          <span className="text-[#f47d1f]">Smart Offices</span>
        </h1>
        <p ref={subRef} className="text-lg text-[#574236] max-w-xl leading-relaxed">
          Revolutionize your office catering with automated tiffin counts, real-time menu
          notifications, and seamless vendor coordination on one sleek platform.
        </p>
        <div ref={btnsRef} className="flex flex-wrap gap-4 pt-4">
          <button
            onClick={() => navigate('/login')}
            className="bg-[#f47d1f] text-white font-bold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl hover:bg-[#984800] transition-all"
          >
            Get Started Now
          </button>
          <button className="border-2 border-[#f47d1f] text-[#f47d1f] font-bold px-8 py-4 rounded-lg flex items-center gap-2 hover:bg-[#ffdbc8] transition-all">
            <MaterialIcon name="play_circle" /> Watch Demo
          </button>
        </div>
      </div>

      <div ref={imgRef} className="relative group">
        <div className="absolute -inset-4 bg-[#ffdbc8]/30 rounded-[32px] blur-3xl group-hover:bg-[#ffdbc8]/40 transition-all duration-500" />
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDm00h7jNwmsDP1ERYpWv3csPEGUBzvEEglLVimnhuVVjmmBs7RViMTjgyX6B7dNOxnCkRcL7S9hFwUmh4R0lso6episGDl92dDls7DUWj2nLl-aCKp-2vtLDoahTM5JdiQRTjMFbwlngLb93yV-NjThtpYjwnmAE6TQuYzE_gHwf5qF67w8duMH3ts4oYNXxS7xZf27pVWo2qRd5Vs56J-qOulz23JaDlpSihnx9hBFMJENtrkKsGeYRh2MyLxokQGtYwhaPhrH2x2"
          alt="Office Meal Dashboard"
          className="relative w-full rounded-2xl shadow-2xl border border-[#dec1b1]/30 transform group-hover:-translate-y-2 transition-transform duration-500"
        />
      </div>
    </section>
  )
}

function FeaturesSection() {
  const sectionRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    gsap.fromTo(
      cardsRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      }
    )
  }, [])

  return (
    <section ref={sectionRef} className="bg-[#eff4ff] py-24">
      <div className="max-w-[1280px] mx-auto px-5 md:px-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              ref={(el) => (cardsRef.current[i] = el)}
              className="bg-white p-8 rounded-2xl border border-[#dec1b1]/10 hover:border-[#f47d1f]/50 transition-all group"
              style={{ boxShadow: '0px 4px 20px rgba(45,55,72,0.05)' }}
            >
              <div className={`w-12 h-12 ${f.bg} rounded-xl flex items-center justify-center mb-6 ${f.iconColor} group-hover:scale-110 transition-transform`}>
                <MaterialIcon name={f.icon} />
              </div>
              <h3 className="text-xl font-semibold text-[#0d1c2e] mb-3 font-['Plus_Jakarta_Sans']">
                {f.title}
              </h3>
              <p className="text-[#574236] text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// The Phone Slide Down Section
function WalkthroughSection() {
  const [activeStep, setActiveStep] = useState(0)
  const sectionRef = useRef(null)
  const phoneRef = useRef(null)
  const stepRefs = useRef([])
  const imgRefs = useRef([])

  // Step triggers
  useEffect(() => {
    const triggers = []
    stepRefs.current.forEach((step, i) => {
      if (!step) return
      triggers.push(
        ScrollTrigger.create({
          trigger: step,
          start: 'top 45%',
          end: 'bottom 45%',
          onEnter: () => setActiveStep(i),
          onEnterBack: () => setActiveStep(i),
        })
      )
    })
    ScrollTrigger.refresh()
    return () => triggers.forEach((t) => t.kill())
  }, [])

  // Image transition
  useEffect(() => {
    imgRefs.current.forEach((img, i) => {
      if (!img) return
      gsap.to(img, {
        opacity: activeStep === i ? 1 : 0,
        scale: activeStep === i ? 1 : 0.96,
        duration: 0.45,
        ease: 'power2.out',
      })
    })
  }, [activeStep])

  return (
    <section ref={sectionRef} className="max-w-[1280px] mx-auto px-5 md:px-16 py-32 relative">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

        {/* LEFT PHONE */}
        <div className="hidden lg:flex justify-center items-start pt-10">
          <div ref={phoneRef}
            style={{position:'sticky' ,top:'15vh',alignSelf:'flex-start'}}>

            <div style={{
              width: 280, height: 580, background: '#1a1a1a',
              borderRadius: 40, padding: 12, position: 'relative',
              boxShadow: '0 50px 100px -20px rgba(50,50,93,0.25), 0 30px 60px -30px rgba(0,0,0,0.3)',
              border: '4px solid #333',
            }}>
              <div style={{
                position: 'absolute', top: 0, left: '50%',
                transform: 'translateX(-50%)', width: 120, height: 25,
                background: '#1a1a1a', borderBottomLeftRadius: 15,
                borderBottomRightRadius: 15, zIndex: 10,
              }} />
              <div style={{
                width: '100%', height: '100%', background: '#fff',
                borderRadius: 32, overflow: 'hidden', position: 'relative',
              }}>
                {WALKTHROUGH_STEPS.map((step, i) => (
                  <img
                    key={step.id}
                    ref={(el) => (imgRefs.current[i] = el)}
                    src={step.img}
                    alt={step.imgAlt}
                    style={{
                      position: 'absolute', inset: 0, width: '100%', height: '100%',
                      objectFit: 'cover', opacity: i === 0 ? 1 : 0,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="flex flex-col" style={{ gap: '40vh', paddingBottom: '20vh' }}>
          {WALKTHROUGH_STEPS.map((step, i) => (
            <div
              key={step.id}
              ref={(el) => (stepRefs.current[i] = el)}
              className="py-20"
              style={{
                opacity: activeStep === i ? 1 : 0.35,
                transform: activeStep === i ? 'translateY(0px)' : 'translateY(30px)',
                transition: 'opacity 0.5s ease, transform 0.5s ease',
              }}>
              <div className="space-y-6">
                <span className="text-sm font-semibold text-[#984800] bg-[#ffdbc8] px-4 py-1.5 rounded-full uppercase tracking-widest inline-block font-['Hanken_Grotesk']">
                  {step.tag}
                </span>
                <h2 className="text-3xl md:text-[32px] font-semibold text-[#0d1c2e] font-['Plus_Jakarta_Sans']">
                  {step.title}
                </h2>
                <p className="text-lg text-[#574236] leading-relaxed">{step.desc}</p>

                {/* Mobile image */}
                <div className="lg:hidden mt-8 rounded-3xl overflow-hidden shadow-xl border border-[#dec1b1]/30">
                  <img src={step.img} alt={step.imgAlt} className="w-full" />
                </div>

                {step.bullets.length > 0 && (
                  <ul className="space-y-4 pt-4">
                    {step.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-4">
                        <div className="mt-1 w-6 h-6 rounded-full bg-[#f47d1f] flex items-center justify-center flex-shrink-0">
                          <MaterialIcon name="check" filled className="text-white text-base" />
                        </div>
                        <p className="font-bold text-[#0d1c2e]">{b}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function StatsBanner() {
  const ref = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      ref.current.querySelectorAll('.stat-item'),
      { y: 30, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 80%' },
      }
    )
  }, [])

  return (
    <section ref={ref} className="bg-[#f47d1f] py-16 text-white">
      <div className="max-w-[1280px] mx-auto px-5 md:px-16 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
        {STATS.map((s) => (
          <div key={s.label} className="stat-item">
            <div className="text-4xl md:text-[32px] font-bold font-['Plus_Jakarta_Sans']">{s.value}</div>
            <div className="text-xs font-semibold uppercase tracking-widest opacity-80 mt-1 font-['Hanken_Grotesk']">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function PricingSection() {
  const ref = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    gsap.fromTo(
      ref.current.querySelectorAll('.pricing-card'),
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1, stagger: 0.15, duration: 0.6, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 80%' },
      }
    )
  }, [])

  return (
    <section ref={ref} className="py-32 bg-white">
      <div className="max-w-[1280px] mx-auto px-5 md:px-16">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-[32px] font-semibold text-[#0d1c2e] font-['Plus_Jakarta_Sans']">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-[#574236] max-w-2xl mx-auto">
            Choose the perfect plan for your office scale. No hidden fees, just great food management.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {PRICING.map((plan) => (
            <div
              key={plan.name}
              className={`pricing-card p-10 rounded-2xl flex flex-col ${
                plan.highlight
                  ? 'border-2 border-[#f47d1f] bg-white shadow-xl lg:scale-105 relative'
                  : 'border border-[#dec1b1]/30 hover:border-[#f47d1f]/20 transition-all'
              }`}
            >
              {plan.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#f47d1f] text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              <div className="mb-8">
                <h3 className="text-2xl font-semibold text-[#0d1c2e] font-['Plus_Jakarta_Sans']">{plan.name}</h3>
                <p className="text-[#574236]">{plan.sub}</p>
              </div>
              <div className="mb-8">
                <span className="text-4xl font-bold text-[#0d1c2e]">{plan.price}</span>
                {plan.period && <span className="text-[#574236]">{plan.period}</span>}
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-[#0d1c2e]">
                    <MaterialIcon name="done" className="text-[#f47d1f] text-base" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => navigate('/login')}
                className={`w-full py-3 rounded-lg font-bold transition-all ${
                  plan.highlight
                    ? 'bg-[#f47d1f] text-white hover:bg-[#984800] py-4'
                    : 'border-2 border-[#8a7264] text-[#0d1c2e] hover:bg-[#e5eeff]'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
function TestimonialsSection() {
  const ref = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      ref.current.querySelectorAll('.testimonial-card'),
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1, stagger: 0.15, duration: 0.6, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 80%' },
      }
    )
  }, [])

  return (
    <section ref={ref} className="py-32 bg-[#eff4ff] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 md:px-16">
        <div className="text-center mb-16">
          <h2 className="text-[32px] font-semibold text-[#0d1c2e] font-['Plus_Jakarta_Sans']">
            Loved by Teams
          </h2>
          <p className="text-lg text-[#574236] mt-2">
            See how MealBells is transforming the workplace experience across the globe.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="testimonial-card bg-white p-8 rounded-2xl flex flex-col"
              style={{ boxShadow: '0px 4px 20px rgba(45,55,72,0.05)' }}
            >
              <StarRow />
              <p className="italic text-[#0d1c2e] mb-8 flex-grow leading-relaxed">{t.quote}</p>
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <div className="font-bold text-[#0d1c2e]">{t.name}</div>
                  <div className="text-sm text-[#574236]">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
function CTASection() {
  const ref = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    gsap.fromTo(
      ref.current,
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 85%' },
      }
    )
  }, [])

  return (
    <section className="max-w-[1280px] mx-auto px-5 md:px-16 py-24">
      <div
        ref={ref}
        className="bg-[#f47d1f] rounded-[40px] p-12 md:p-20 text-center text-white relative overflow-hidden group"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#984800] via-[#f47d1f] to-[#984800] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        <div className="relative z-10 space-y-8">
          <h2 className="text-4xl md:text-[32px] font-bold max-w-2xl mx-auto font-['Plus_Jakarta_Sans']">
            Ready to upgrade your office lunch system?
          </h2>
          <p className="text-lg opacity-90 max-w-xl mx-auto">
            Join 120+ forward-thinking companies that have streamlined their office catering with MealBells.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => navigate('/login')}
              className="bg-white text-[#f47d1f] font-bold px-10 py-4 rounded-lg hover:bg-[#ffdbc8] transition-all scale-100 hover:scale-105 active:scale-95"
            >
              Get Started Now
            </button>
            <button className="border-2 border-white text-white font-bold px-10 py-4 rounded-lg hover:bg-white/10 transition-all">
              Schedule a Demo
            </button>
          </div>
          <p className="text-sm opacity-75">No credit card required. 14-day free trial.</p>
        </div>
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-white/10 rounded-full blur-3xl" />
      </div>
    </section>
  )
}
function Footer() {
  return (
    <footer className="bg-[#eff4ff] border-t border-[#dec1b1] mt-20">
      <div className="w-full px-5 md:px-16 py-12 max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between gap-10">
        <div className="max-w-xs space-y-6">
          <div className="text-2xl font-bold text-[#0d1c2e] font-['Plus_Jakarta_Sans']">MealBells</div>
          <p className="text-[#574236] text-base leading-relaxed">
            Empowering offices to eat better and waste less through intelligent meal management.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group}>
              <h4 className="font-bold text-[#0d1c2e] mb-6 uppercase text-xs tracking-widest">
                {group}
              </h4>
              <ul className="space-y-4 text-[#574236]">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-[#984800] transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="w-full px-5 md:px-16 py-6 max-w-[1280px] mx-auto border-t border-[#dec1b1] flex flex-col md:flex-row justify-between items-center text-sm text-[#574236] opacity-80 gap-4">
        <p>© 2026 MealBells Inc. All rights reserved.</p>
        <div className="flex gap-6">
          {['Privacy Policy', 'Terms of Service', 'Cookies'].map((l) => (
            <a key={l} href="#" className="hover:text-[#984800] transition-colors">{l}</a>
          ))}
        </div>
      </div>
    </footer>
  )
}
export default function Landing() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 2,
      easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.8,
      touchMultiplier: 1.5,
    })
   
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    ScrollTrigger.scrollerProxy(document.body, {
      scrollTop(value) {
        if (arguments.length) {
          lenis.scrollTo(value)
        }
        return lenis.scroll
      },
      getBoundingClientRect() {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight }
      },
    })
    ScrollTrigger.refresh()
    
    return () => {
      lenis.destroy()
      gsap.ticker.remove(tick)
    }
  }, [])

  return (
    <div className="bg-[#f8f9ff] text-[#0d1c2e] selection:bg-[#ffb68a]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Work+Sans:wght@400;500&family=Hanken+Grotesk:wght@600&family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap');
        body { font-family: 'Work Sans', sans-serif; }
        .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
      `}</style>

      <Navbar />
      <main className="pt-24">
        <HeroSection />
        <FeaturesSection />
        <WalkthroughSection />
        <StatsBanner />
        <PricingSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
