import { Badge } from '@/components/ui/badge.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Toaster } from "@/components/ui/sonner";
import { useToast } from "@/hooks/use-toast";
import emailjs from '@emailjs/browser';
import ProjectCard from '@/components/ProjectCard.jsx';
import { AnimatePresence, MotionConfig, animate, motion, useInView, useScroll, useSpring } from 'framer-motion';
import {
  ChevronDown,
  Code,
  Database,
  ExternalLink,
  Linkedin,
  Loader2,
  Mail,
  Menu,
  Moon,
  Phone,
  Smartphone,
  Sun,
  X
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { FaWhatsapp } from "react-icons/fa";
import './App.css';

import a3tnImage from './assets/a3tn.svg';
import alhakimImage from './assets/alhakim.jpg';
import apmImage from './assets/apm.jpg';
import dealinImage from './assets/dealin.jpg';
import dosyImage from './assets/dosy.jpg';
import lendHandsExpertImage from './assets/expert.svg';
import fanyPlusImage from './assets/fany.svg';
import herrSalahImage from './assets/herr_salah.jpg';
import alKitabImage from './assets/ketab.svg';
import khedmaImage from './assets/khedma.jpg';
import lendHandsImage from './assets/lendhands.svg';
import maghsoolImage from './assets/maghsol.svg';
import masakibImage from './assets/masakib.svg';
import masakibCaptaionImage from './assets/masakib_cap.svg';
import mpsPlusImage from './assets/mps_plus.jpg';
import mrAbdelrahmanImage from './assets/mr_abdelrahman.jpg';
import noqtaImage from './assets/noqta.jpg';
import resumePdf from './assets/mohamed-ezzat-cv.pdf';
import royaaImage from './assets/royaa.svg';
import sajilImage from './assets/sajil.png';
import sulalatImage from './assets/sulalat.jpg';
import sulalatCaptainImage from './assets/sulalat_captain.jpg';
import wathbahImage from './assets/wathba.svg';
import youtopImage from './assets/youtop.jpg';

const SECTIONS = ['home', 'about', 'projects', 'skills', 'contact']

function CountUp({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: v => setValue(Math.round(v)) })
    return () => controls.stop()
  }, [inView, to])
  return <span ref={ref}>{value}{suffix}</span>
}

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      className="text-center mb-16"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="eyebrow mb-5">{eyebrow}</span>
      <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">{title}</h2>
      {subtitle && <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">{subtitle}</p>}
    </motion.div>
  )
}

function App() {
  const [darkMode, setDarkMode] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [filter, setFilter] = useState('all')
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && setActiveSection(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    SECTIONS.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    message: ''
  })
  const [sending, setSending] = useState(false)

  const { toast } = useToast()

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const toggleDarkMode = () => setDarkMode(p => !p)
  const toggleMobileMenu = () => setMobileMenuOpen(p => !p)

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setMobileMenuOpen(false)
  }

  const strategicSkills = [
    { category: 'Architecture', items: 'Clean Architecture, S.O.L.I.D, Design Patterns, Modularization' },
    { category: 'Logic & State', items: 'BLoC, Cubit, Provider, Reactive Programming (RxDart)' },
    { category: 'Platform Tech', items: 'Flutter (60fps UI), Google Maps Platform, Firebase Core' },
    { category: 'DevOps & R&D', items: 'CI/CD Pipelines, App Store / Play Console, Performance Benchmarking' },
    { category: 'Enterprise Logic', items: 'Payment Pipelines, Deep Linking, Local Persistence (Hive/SQLite)' }
  ]

  const projects = [
    {
      title: "Lend Hands: Home Services Ecosystem",
      description: "**Problem:** Market fragmentation causing late service delivery. **Solution:** Architected a reactive tracking system using Cubit for real-time provider-customer sync. **Impact:** Successfully scaled to 10k+ users with zero state-concurrency errors.",
      technologies: ["Flutter", "Real-time Tracking", "Cubit", "Scalable UI"],
      googlePlay: "https://play.google.com/store/apps/details?id=com.skylimitstech.lendhands.customer",
      appStore: "https://apps.apple.com/us/app/lend-hands/id6739315883",
      image: lendHandsImage,
      isFeatured: true
    },
    {
      title: "Lend Hands Expert: Provider App",
      description: "Service provider app to receive and manage service requests with REST APIs, Bloc architecture, and Firebase notifications.",
      technologies: ["Flutter", "REST APIs", "Bloc architecture", "Firebase"],
      status: "Published",
      googlePlay: "https://play.google.com/store/apps/details?id=com.skylimitstech.lendhands.expert",
      appStore: "https://apps.apple.com/us/app/lend-hands-expert/id6739271222",
      image: lendHandsExpertImage,
      isFeatured: false
    },
    {
      title: "Masakeb: Charity Donation Platform",
      description: "**Problem:** Low donor trust due to opaque delivery tracking. **Technical Solution:** Optimized Google Maps marker clustering for smooth navigation and integrated secure multi-provider payments. **Impact:** Enhanced user retention by providing real-time delivery transparency.",
      technologies: ["Google Maps Platform", "Online Payments", "Performance Optimization"],
      googlePlay: "https://play.google.com/store/apps/details?id=com.digitalart.masakeb",
      appStore: "https://apps.apple.com/eg/app/masakib-%D9%85%D8%B3%D8%A7%D9%83%D8%A8/id6478117082?l=ar",
      image: masakibImage,
      isFeatured: true
    },
    {
      title: "Masakeb Captain: Charity Delivery",
      description: "Delivery app for handling charity orders with Google Maps navigation, mosque location, and delivery status updates.",
      technologies: ["Flutter", "Google Maps", "Real-time tracking"],
      status: "Published",
      googlePlay: "https://play.google.com/store/apps/details?id=com.digitalart.masakeb_captain",
      appStore: "https://apps.apple.com/eg/app/masakib-captain-%D9%85%D8%B3%D8%A7%D9%83%D8%A8-%D9%83%D8%A7%D8%A8%D8%AA%D9%86/id6478289846?l=ar",
      image: masakibCaptaionImage,
      isFeatured: false
    },
    {
      title: "A3tn: Heavy Logistics SaaS",
      description: "**Problem:** Manual paperwork for heavy machinery rentals. **Solution:** Built a multi-tenant architecture with live pricing engines and secure workflow monitoring. **Impact:** Digitalized the entire rental cycle for Saudi corporate fleets.",
      technologies: ["SaaS Architecture", "Live Pricing Engines", "Role-Based Access"],
      googlePlay: "https://play.google.com/store/apps/details?id=com.sharaftech.e3tn",
      appStore: "https://apps.apple.com/us/app/a3tn-%D8%A5%D8%B9%D8%AA%D9%86/id6740632715",
      image: a3tnImage,
      isFeatured: true
    },
    {
      title: "Khedma EG – Marketplace & Services",
      description: "All-in-one marketplace for browsing products and services, placing orders, and tracking fulfillment with a simple bilingual UX.",
      technologies: ["Flutter", "Marketplace", "Order tracking"],
      status: "Published",
      googlePlay: "https://play.google.com/store/apps/details?id=com.sharafTech.khedma",
      appStore: "https://apps.apple.com/app/id6758918758",
      image: khedmaImage,
      imageFit: 'logo',
      isFeatured: true
    },
    {
      title: "Herr Salah Samy – Learning Platform",
      description: "Education platform for discovering courses, previews, payments (including Fawry), packages, and media delivery.",
      technologies: ["Flutter", "Education", "Payments", "Media"],
      status: "Published",
      googlePlay: "https://play.google.com/store/apps/details?id=com.sharafTech.mps_platform.salahsamy",
      appStore: "https://apps.apple.com/app/herr-salah-samy/id6759536887",
      image: herrSalahImage,
      imageFit: 'logo',
      isFeatured: true
    },
    {
      title: "Deal in – B2B Trading Platform",
      description: "Saudi B2B marketplace connecting companies, suppliers, and traders with product listings and business networking.",
      technologies: ["Flutter", "B2B Marketplace", "Saudi market"],
      status: "Published",
      googlePlay: "https://play.google.com/store/apps/details?id=com.sharafTech.dealin",
      appStore: "https://apps.apple.com/app/id6760565226",
      image: dealinImage,
      imageFit: 'logo',
      isFeatured: true
    },
    {
      title: "Sulalat Al-Luhum – Meat Delivery",
      description: "Fresh meat ordering app with curated breeds, secure packaging, and home delivery workflows.",
      technologies: ["Flutter", "E-commerce", "Delivery"],
      status: "Published",
      googlePlay: "https://play.google.com/store/apps/details?id=com.tech.sulalat_allohom",
      appStore: "https://apps.apple.com/app/id6756939160",
      image: sulalatImage,
      imageFit: 'logo',
      isFeatured: false
    },
    {
      title: "Sulalat Captain – Delivery Operations",
      description: "Captain/driver app for meat delivery operations with route handling and order status updates.",
      technologies: ["Flutter", "Logistics", "Real-time status"],
      status: "Published",
      googlePlay: "https://play.google.com/store/apps/details?id=com.tech.sulalat_captain",
      appStore: "https://apps.apple.com/app/id6764789125",
      image: sulalatCaptainImage,
      imageFit: 'logo',
      isFeatured: false
    },
    {
      title: "Noqta – Bookstore Marketplace",
      description: "Multi-publisher bookstore experience with unified cart, shipping, order tracking, and discovery of new releases.",
      technologies: ["Flutter", "E-commerce", "Books"],
      status: "Published",
      googlePlay: "https://play.google.com/store/apps/details?id=com.sharaftech.noqta",
      appStore: "https://apps.apple.com/ae/app/noqta-%D9%86%D9%82%D8%B7%D8%A9/id6772608834",
      image: noqtaImage,
      imageFit: 'logo',
      isFeatured: false
    },
    {
      title: "YouTop Academy",
      description: "Student-facing education app for YouTop Academy courses, media, and academy services.",
      technologies: ["Flutter", "Education", "Video"],
      status: "Published",
      googlePlay: "https://play.google.com/store/apps/details?id=com.sharaftech.youtopacademy",
      appStore: "https://apps.apple.com/app/youtop-academy/id6786475547",
      image: youtopImage,
      imageFit: 'logo',
      isFeatured: false
    },
    {
      title: "Alhakim – Doctor Booking",
      description: "Medical platform to search doctors by specialty, review profiles, and book appointments instantly.",
      technologies: ["Flutter", "Healthcare", "Booking"],
      status: "Published",
      googlePlay: "https://play.google.com/store/apps/details?id=com.sharaftech.alhakim",
      appStore: "https://apps.apple.com/app/id6804850664",
      image: alhakimImage,
      imageFit: 'logo',
      isFeatured: false
    },
    {
      title: "Mr Abdelrahman – English Learning",
      description: "Teacher-branded learning app for English courses, lessons, and student engagement.",
      technologies: ["Flutter", "Education", "Content delivery"],
      status: "Published",
      googlePlay: "https://play.google.com/store/apps/details?id=com.sharaftech.mrabdelrahman",
      appStore: null,
      image: mrAbdelrahmanImage,
      imageFit: 'logo',
      isFeatured: false
    },
    {
      title: "MPS+ – Academy Management",
      description: "Center/academy admin system for groups, attendance, exams, marks, payments, and teacher workflows.",
      technologies: ["Flutter", "EdTech SaaS", "Admin tools"],
      status: "Published",
      googlePlay: "https://play.google.com/store/apps/details?id=com.sharaftech.mps_plus",
      appStore: "https://apps.apple.com/app/mps/id6755615284",
      image: mpsPlusImage,
      imageFit: 'logo',
      isFeatured: true
    },
    {
      title: "Dosy – Women Mobility Platform",
      description: "Scooter and bicycle riding platform focused on safer mobility for women in Egypt and the Middle East.",
      technologies: ["Flutter", "Mobility", "Maps"],
      status: "Published",
      googlePlay: "https://play.google.com/store/apps/details?id=com.sharafTech.dosy",
      appStore: "https://apps.apple.com/us/app/dosy/id6752204159",
      image: dosyImage,
      imageFit: 'logo',
      isFeatured: false
    },
    {
      title: "APM – Animal Production Market",
      description: "Marketplace for animal production products and services, connecting buyers and sellers across livestock categories.",
      technologies: ["Flutter", "Marketplace", "Agriculture"],
      status: "Published",
      googlePlay: "https://play.google.com/store/apps/details?id=com.softforte.apm",
      appStore: "https://apps.apple.com/app/apm-animal-production-market/id6760126654",
      image: apmImage,
      imageFit: 'logo',
      isFeatured: false
    },
    {
      title: "Royat Wattan – Discount Coupons App",
      description: "App for discount coupons with provider/customer modes, package management, and featured discounts.",
      technologies: ["Flutter", "Package management", "Featured discounts"],
      status: "Published",
      googlePlay: "https://play.google.com/store/apps/details?id=com.tsh.roya.roya",
      appStore: null,
      image: royaaImage,
      isFeatured: false
    },
    {
      title: "Fany Plus – Home Services App",
      description: "Home services booking app with provider/customer modes, task management, and real-time dashboards.",
      technologies: ["Flutter", "Task management", "Real-time dashboards"],
      status: "Published",
      googlePlay: "https://play.google.com/store/apps/details?id=com.sharafTech.fany_plus",
      appStore: "https://apps.apple.com/us/app/fany-plus-%D9%81%D9%86%D9%8I-%D8%A8%D9%84%D8%B3/id6743993192",
      image: fanyPlusImage,
      isFeatured: false
    },
    {
      title: "Al-Kitab: Holy Quran Application",
      description: "Offline Quran app with 3 recitation styles, 174 reciters, prayer times, Ramadan schedule, tafsir, Hadith, and Quran radio.",
      technologies: ["Flutter", "Offline storage", "Audio streaming"],
      status: "Published",
      googlePlay: "https://play.google.com/store/apps/details?id=com.dexef.qetaby&pcampaignid=web_share",
      appStore: "https://apps.apple.com/eg/app/%D8%A7%D9%84%D9%83%D8%AA%D8%A7%D8%A8-%D8%A7%D9%84%D9%82%D8%B1%D8%A2%D9%86-%D8%A7%D9%84%D9%83%D8%B1%D9%8A%D9%85/id1635131408",
      image: alKitabImage,
      isFeatured: false
    },
    {
      title: "Wathba: Property Management App",
      description: "SaaS platform for property and community management, enabling leasing, service requests, and tenant interaction.",
      technologies: ["Flutter", "Property management", "SaaS solution"],
      status: "Published",
      googlePlay: "https://play.google.com/store/apps/details?id=com.bim.wathba",
      appStore: null,
      image: wathbahImage,
      isFeatured: false
    },
    {
      title: "Sajil: Car Rental Application",
      description: "Car rental app with payments, real-time availability, and optimized state management for booking.",
      technologies: ["Flutter", "Payment integration", "Real-time availability"],
      status: "Published",
      googlePlay: "https://play.google.com/store/apps/details?id=amp.sajil_app",
      appStore: "https://apps.apple.com/eg/app/%D8%B3%D8%A7%D8%AC%D9%84/id1566122348?l=ar",
      image: sajilImage,
      isFeatured: false
    },
    {
      title: "Maghsool: Laundry & Ironing Services App",
      description: "Laundry services app with customer, driver, and provider workflows plus Google Maps route tracking.",
      technologies: ["Flutter", "Google Maps API", "Route tracking"],
      status: "Published",
      googlePlay: "https://play.google.com/store/apps/details?id=com.aait.maghsool",
      appStore: "https://apps.apple.com/eg/app/maghsool-%D9%85%D8%BA%D8%B3%D9%88%D9%84/id6670730000?l=ar",
      image: maghsoolImage,
      isFeatured: false
    },
    // {
    //   title: "Wajed: Multi-Vendor Marketplace",
    //   description: "**Architectural Challenge:** Orchestrating a 4-app supply chain. **Strategy:** Established a shared UI design system and unified state management using BLoC. **Impact:** Reduced front-end development time for internal tools by 30%.",
    //   technologies: ["Shared Design System", "Unified BLoC Store", "Supply Chain Logic"],
    //   status: "In Development",
    //   googlePlay: null,
    //   appStore: null,
    //   image: null,
    //   isFeatured: false
    // },
    // {
    //   title: "TSH E-Commerce App",
    //   description: "E-commerce app with categories, browsing, cart, payments, order tracking, and complete shopping cycle.",
    //   technologies: ["Flutter", "E-commerce", "Payment integration", "Order tracking"],
    //   status: "In Development",
    //   googlePlay: null,
    //   appStore: null,
    //   image: null,
    //   isFeatured: false
    // }
  ]

  const fadeInUp = { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.55 } }
  const fadeInLeft = { initial: { opacity: 0, x: -24 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.55 } }
  const fadeInRight = { initial: { opacity: 0, x: 24 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.55 } }
  const staggerContainer = { animate: { transition: { staggerChildren: 0.1 } } }
  const scaleOnHover = { whileHover: { scale: 1.05 }, whileTap: { scale: 0.95 } }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const validate = () => {
    if (!formData.name.trim() || !formData.email.trim() || !formData.phoneNumber.trim() || !formData.message.trim()) {
      toast.error('Missing fields', {
        description: 'Please fill in name, email, phone number, and message.',
        className: 'bg-red-500 text-white'
      })
      return false
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    if (!emailOk) {
      toast.error('Invalid email', {
        description: 'Please enter a valid email address.',
        className: 'bg-red-500 text-white'
      })
      return false
    }
    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setSending(true)

    try {
      const templateParams = {
        name: formData.name,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        message: formData.message,
        title: 'Portfolio Contact',
        time: new Date().toLocaleString(),
        reply_to: formData.email
      }

      await emailjs.send(
        'service_atbux5r',
        'template_4v5yani',
        templateParams,
        { publicKey: 'AfDkeAEA6f1Z9Q1sL' }
      )

      toast.success('Message sent!', {
        description: 'Thanks for reaching out. I will get back to you shortly.',
        className: 'bg-green-500 text-white',
      })
      setFormData({ name: '', email: '', phoneNumber: '', message: '' })
    } catch {
      toast.error('Failed to send', {
        description: 'Something went wrong while sending your message. Please try again later.',
        className: 'bg-red-500 text-white',
      })
    } finally {
      setSending(false)
    }
  }

  const waNumber = '201026692536'
  const waText = encodeURIComponent('Hi Mohamed! I came from your portfolio.')
  const waLink = `https://wa.me/${waNumber}?text=${waText}`

  const ease = [0.22, 1, 0.36, 1]
  const heroItem = {
    initial: { opacity: 0, y: 28, filter: 'blur(8px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease } }
  }
  const featuredCount = projects.filter(p => p.isFeatured).length
  const visibleProjects = filter === 'featured' ? projects.filter(p => p.isFeatured) : projects
  const marqueeLogos = projects.filter(p => p.image)

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-background text-foreground">
      <motion.div className="fixed top-0 left-0 right-0 h-[3px] z-[60] origin-left bg-gradient-to-r from-primary via-sky-400 to-indigo-400" style={{ scaleX: progress }} />

      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease }}
        className="fixed top-0 w-full bg-background/70 backdrop-blur-xl border-b border-border/60 z-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.button onClick={() => scrollToSection('home')} className="flex items-center gap-2" whileHover={{ scale: 1.03 }}>
              <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground text-sm font-bold shadow-lg shadow-primary/30">ME</span>
              <span className="text-lg font-bold">Mohamed Ezzat</span>
            </motion.button>

            <div className="hidden md:flex items-center gap-1 rounded-full border border-border/60 bg-card/50 p-1">
              {SECTIONS.map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`relative rounded-full px-4 py-1.5 text-sm font-medium capitalize transition-colors ${activeSection === section ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  {activeSection === section && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                  )}
                  <span className="relative">{section}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-2">
              <motion.div whileHover={{ rotate: 180 }} transition={{ duration: 0.4 }}>
                <Button variant="ghost" size="icon" onClick={toggleDarkMode} className="rounded-full" aria-label="Toggle theme">
                  {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                </Button>
              </motion.div>

              <div className="md:hidden">
                <Button variant="ghost" size="icon" onClick={toggleMobileMenu} className="rounded-full" aria-label="Menu">
                  {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </Button>
              </div>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease }}
              className="md:hidden overflow-hidden"
            >
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-background border-b border-border">
                {SECTIONS.map((section, index) => (
                  <motion.button
                    key={section}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.06 }}
                    onClick={() => scrollToSection(section)}
                    className={`block px-3 py-2 rounded-lg text-base font-medium capitalize w-full text-left transition-colors ${activeSection === section ? 'bg-primary/10 text-primary' : 'hover:text-primary'}`}
                  >
                    {section}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <section id="home" className="relative pt-16 min-h-screen flex flex-col justify-center hero-background scroll-mt-16 overflow-hidden">
        <div className="aurora" aria-hidden><span /><span /><span /></div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-16">
          <motion.div className="space-y-8" initial="initial" animate="animate" variants={{ animate: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } } }}>
            <motion.div variants={heroItem}>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm font-medium text-emerald-500">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                Available for new projects
              </span>
            </motion.div>

            <motion.h1 variants={heroItem} className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-gradient pb-2">
              Mohamed Ezzat
            </motion.h1>

            <motion.div variants={heroItem} className="space-y-3">
              <p className="text-2xl md:text-3xl font-bold text-primary">Flutter Developer</p>
              <p className="text-base md:text-lg font-medium text-muted-foreground">
                Clean Architecture <span className="text-primary/60 mx-2">•</span> Bloc/Cubit <span className="text-primary/60 mx-2">•</span> Firebase & REST APIs
              </p>
            </motion.div>

            <motion.p variants={heroItem} className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              I build high-performance, cross-platform apps with Dart and Flutter — shipped to the App Store and Google Play for clients in logistics, education, healthcare and commerce.
            </motion.p>

            <motion.div className="flex flex-wrap justify-center gap-4" variants={heroItem}>
              <Button size="lg" className="rounded-full px-8 btn-hover shadow-lg shadow-primary/25" onClick={() => scrollToSection('projects')}>
                View Projects
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 backdrop-blur-sm bg-background/40" onClick={() => scrollToSection('contact')}>
                Get In Touch
              </Button>
              <Button size="lg" variant="secondary" className="rounded-full px-8 backdrop-blur-sm" asChild>
                <a href={resumePdf} download="Mohamed Ezzat CV.pdf">Download CV</a>
              </Button>
            </motion.div>

            <motion.div variants={heroItem} className="grid grid-cols-3 max-w-xl mx-auto pt-4 divide-x divide-border/60">
              {[
                { to: 20, suffix: '+', label: 'Published apps' },
                { to: 10, suffix: 'k+', label: 'Users on one app' },
                { to: 2, suffix: '', label: 'Stores: iOS & Android' }
              ].map(s => (
                <div key={s.label} className="px-2">
                  <div className="text-3xl md:text-4xl font-bold"><CountUp to={s.to} suffix={s.suffix} /></div>
                  <div className="text-xs md:text-sm text-muted-foreground mt-1">{s.label}</div>
                </div>
              ))}
            </motion.div>

            <motion.div className="flex justify-center gap-3" variants={heroItem}>
              {[
                { href: 'https://www.linkedin.com/in/mohamed-e-6a99a0224/', label: 'LinkedIn', icon: <Linkedin className="h-5 w-5" />, external: true },
                { href: 'mailto:mohammed.ezzatt00@gmail.com', label: 'Email', icon: <Mail className="h-5 w-5" /> },
                { href: waLink, label: 'WhatsApp', icon: <FaWhatsapp className="h-5 w-5" />, external: true }
              ].map(s => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  {...(s.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  aria-label={s.label}
                  className="grid size-11 place-items-center rounded-full border border-border/60 bg-card/50 text-muted-foreground backdrop-blur hover:text-primary hover:border-primary/50 transition-colors"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.92 }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="mt-16 pb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
        >
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-5">Apps I've shipped</p>
          <div className="marquee overflow-hidden">
            <div className="marquee-track gap-4">
              {[...marqueeLogos, ...marqueeLogos].map((p, i) => (
                <button
                  key={i}
                  onClick={() => scrollToSection('projects')}
                  title={p.title}
                  className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-border/60 bg-card shadow-sm grayscale-[40%] opacity-80 transition-all duration-300 hover:grayscale-0 hover:opacity-100 hover:-translate-y-1"
                >
                  <img src={p.image} alt={p.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.button
          onClick={() => scrollToSection('about')}
          aria-label="Scroll down"
          className="absolute bottom-3 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary hidden md:block"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-5 w-5" />
        </motion.button>
      </section>

      <section id="about" className="py-24 bg-background scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Who I am" title="About Me" subtitle="Experienced Flutter Developer skilled in building high-performance cross-platform apps using Dart, Clean Architecture, and Bloc/Cubit." />

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div className="space-y-6" initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInLeft}>
              <p className="text-lg leading-relaxed">
                With a track record of <span className="font-semibold text-foreground">20+ production apps</span>, I specialize in Flutter to build beautiful, performant applications that work seamlessly across iOS and Android — from logistics and education to healthcare, marketplaces, and consumer services.
              </p>
              <p className="text-lg leading-relaxed">
                I'm passionate about clean code, user experience design, and staying up-to-date with the latest mobile development trends. Focus areas: <span className="font-semibold text-foreground">Clean Architecture</span>, <span className="font-semibold text-foreground">Bloc/Cubit</span>, and <span className="font-semibold text-foreground">scalable delivery</span>.
              </p>
              <div className="grid md:grid-cols-2 gap-8 mt-12">
                {strategicSkills.map((skillGroup, idx) => (
                  <motion.div
                    key={idx}
                    className="p-6 bg-card border border-border rounded-xl shadow-sm hover:border-primary/50 transition-all"
                    whileHover={{ y: -5 }}
                  >
                    <h4 className="text-lg font-bold text-primary mb-2 flex items-center">
                      <Code className="mr-2 h-5 w-5" /> {skillGroup.category}
                    </h4>
                    <p className="text-muted-foreground">{skillGroup.items}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div className="grid grid-cols-2 gap-6" initial="initial" whileInView="animate" viewport={{ once: true }} variants={staggerContainer}>
              {[
                { icon: Smartphone, title: "Mobile Apps", desc: "Cross-platform development with Flutter" },
                { icon: Code, title: "Clean Code", desc: "Following best practices and architecture patterns" },
                { icon: Database, title: "Backend Integration", desc: "Firebase, REST APIs, and database management" },
                { icon: ExternalLink, title: "Deployment", desc: "App Store and Google Play Store publishing" }
              ].map((item) => (
                <motion.div key={item.title} variants={fadeInUp} whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }} className="card-hover">
                  <Card>
                    <CardHeader className="text-center">
                      <item.icon className="h-8 w-8 mx-auto text-primary mb-2" />
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-center text-muted-foreground">{item.desc}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section id="projects" className="relative py-24 bg-muted/30 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Portfolio"
            title="Featured Projects"
            subtitle="20+ delivered Flutter applications across logistics, education, healthcare, marketplaces, and consumer services."
          />

          <div className="flex justify-center mb-12">
            <div className="inline-flex gap-1 rounded-full border border-border/60 bg-card/60 p-1 backdrop-blur">
              {[
                { id: 'all', label: 'All apps', count: projects.length },
                { id: 'featured', label: 'Case studies', count: featuredCount }
              ].map(f => (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={`relative rounded-full px-5 py-2 text-sm font-medium transition-colors ${filter === f.id ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  {filter === f.id && (
                    <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-primary shadow-lg shadow-primary/25" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                  )}
                  <span className="relative">{f.label} <span className="opacity-70">({f.count})</span></span>
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, y: 40, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.25 } }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, ease, delay: (index % 3) * 0.08 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <section id="skills" className="py-24 bg-background scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Toolbox" title="Skills & Technologies" subtitle="Technologies and tools I use to bring ideas to life" />

          <motion.div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" variants={staggerContainer} initial="initial" whileInView="animate" viewport={{ once: true }}>
            {[
              { icon: Smartphone, title: "Mobile Development", skills: ["Flutter", "Dart", "Android", "iOS"] },
              { icon: Database, title: "Backend & Database", skills: ["Firebase", "SQLite", "REST APIs", "GraphQL"] },
              { icon: Code, title: "Development Tools", skills: ["Git", "Android Studio", "VS Code", "Figma"] }
            ].map((category) => (
              <motion.div key={category.title} variants={fadeInUp} whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }} className="card-hover">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <category.icon className="h-5 w-5 mr-2 text-primary" />
                      {category.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <Badge key={skill}>{skill}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="mt-12" initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp}>
            <h3 className="text-2xl font-bold text-center mb-8">Full Strategic Stack</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {strategicSkills.flatMap((group, i) =>
                (group.items || '').split(',').map((item, j) => (
                  <Badge key={`${i}-${j}`} variant="secondary" className="text-sm px-4 py-2">{item.trim()}</Badge>
                ))
              )}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="contact" className="py-24 bg-muted/30 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Contact" title="Get In Touch" subtitle="Ready to work together? I'd love to hear about your project and discuss how I can help bring your mobile app ideas to life." />

          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <motion.div className="space-y-8" initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInLeft}>
              <div>
                <h3 className="text-2xl font-bold mb-6">Let's Connect</h3>
                <p className="text-lg text-muted-foreground mb-8">
                  I'm always interested in new opportunities and exciting projects.
                </p>
              </div>

              <motion.div className="space-y-4" variants={staggerContainer}>
                {[
                  { icon: Mail, text: "mohammed.ezzatt00@gmail.com", href: "mailto:mohammed.ezzatt00@gmail.com" },
                  { icon: Phone, text: "+201026692536", href: "tel:+201026692536" },
                  { icon: FaWhatsapp, text: "WhatsApp", href: waLink },
                  { icon: Linkedin, text: "LinkedIn", href: "https://www.linkedin.com/in/mohamed-e-6a99a0224/" }
                ].map((contact) => (
                  <motion.div key={contact.text} className="flex items-center space-x-4" variants={fadeInUp} whileHover={{ scale: 1.05, x: 10 }}>
                    <contact.icon className="h-5 w-5 text-primary" />
                    <a href={contact.href} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                      {contact.text}
                    </a>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInRight} className="card-hover">
              <Card>
                <CardHeader>
                  <CardTitle>Send a Message</CardTitle>
                  <CardDescription>Fill out the form below and I'll get back to you as soon as possible.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium" htmlFor="name">Name</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        disabled={sending}
                        className="w-full px-3 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                        placeholder="Your name"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium" htmlFor="email">Email</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        disabled={sending}
                        className="w-full px-3 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium" htmlFor="phoneNumber">Phone Number</label>
                      <input
                        id="phoneNumber"
                        name="phoneNumber"
                        type="tel"
                        value={formData.phoneNumber}
                        onChange={handleChange}
                        required
                        disabled={sending}
                        className="w-full px-3 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                        placeholder="+201026692536"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium" htmlFor="message">Message</label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        required
                        disabled={sending}
                        className="w-full px-3 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring resize-none transition-all"
                        placeholder="Tell me about your project..."
                      />
                    </div>

                    <motion.div {...scaleOnHover}>
                      <Button className="w-full btn-hover" type="submit" disabled={sending}>
                        {sending ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          'Send Message'
                        )}
                      </Button>
                    </motion.div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <motion.footer className="bg-background border-t border-border py-12" initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.h3 className="text-xl font-bold mb-4" whileHover={{ scale: 1.05 }}>
              Mohamed Ezzat
            </motion.h3>
            <p className="text-muted-foreground mb-6">Building the future of mobile applications, one Flutter app at a time.</p>
            <div className="flex justify-center space-x-6">
              <a href="https://www.linkedin.com/in/mohamed-e-6a99a0224/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="mailto:mohammed.ezzatt00@gmail.com" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Email">
                <Mail className="h-5 w-5" />
              </a>
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="WhatsApp">
                <FaWhatsapp className="h-5 w-5" />
              </a>
            </div>
            <div className="mt-8 pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground">© 2026 Mohamed Ezzat Portfolio. All rights reserved.</p>
            </div>
          </div>
        </div>
      </motion.footer>

      <Toaster />
    </div>
    </MotionConfig>
  )
}

export default App
