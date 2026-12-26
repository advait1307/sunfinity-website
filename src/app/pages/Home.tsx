import SiteImage from '../components/SiteImage'
import { serviceLinks } from '../data/serviceLinks'
import { motion } from 'framer-motion'
import { Database, Cloud, ChevronRight, ArrowRight, BarChart2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import Navigation from '../components/Navigation'
import Footer from '../components/Footer'

const partnerLogos = [
  { name: 'EDB Postgres', src: '/images/edb-postgres.png' },
  { name: 'Yugabyte DB', src: '/images/yugabyte-logo.png' },
  { name: 'Salesforce', src: '/images/salesforce-logo.webp' },
  { name: 'Elastic', src: '/images/elastic-logo.png' },
  { name: 'Cloudera', src: '/images/cloudera-logo.png' },
  { name: 'EDB Postgres', src: '/images/edb-postgres.png' },
  { name: 'Yugabyte DB', src: '/images/yugabyte-logo.png' },
  { name: 'Salesforce', src: '/images/salesforce-logo.webp' },
  { name: 'Elastic', src: '/images/elastic-logo.png' },
  { name: 'Cloudera', src: '/images/cloudera-logo.png' },
]

type Service = {
  icon: typeof Database | typeof BarChart2 | typeof Cloud
  title: string
  shortName: string
  tagline: string
  description: string
  to: string
  color: string
  image: string
  imageClass?: string
  isLogo?: boolean
}

const services: Service[] = [
  {
    icon: Database,
    title: 'Advanced Data Services',
    shortName: 'database services',
    tagline: 'Complex Data, Simplified',
    description:
      'We help teams choose, implement and migrate databases, including PostgreSQL, MongoDB and Elastic. Our managed services include 24x7 database support.',
    to: '/advanced-data-services',
    color: 'from-orange-500 to-amber-600',
    image: '/images/advanced-data-services.jpg',
  },
  {
    icon: BarChart2,
    title: 'Business Intelligence & Analytics',
    shortName: 'BI and analytics',
    tagline: 'Business Analytics, Simplified',
    description:
      'Transforming raw numbers into actionable stories with industry-leading BI and Analytics services. Powered by Tableau, enabling businesses to become AI- and data-driven organizations.',
    to: '/business-intelligence-and-analytics',
    color: 'from-orange-600 to-red-600',
    image: '/images/business-intelligence.jpg',
  },
  {
    icon: Cloud,
    title: 'Salesforce Consulting & Implementation',
    shortName: 'Salesforce consulting',
    tagline: 'Complex CRM, Simplified',
    description:
  'End-to-end Salesforce services — consulting, implementation, data migration, and integrations. Core expertise in Sales Cloud and Service Cloud, with training and ongoing support to drive adoption.',
    to: '/salesforce-consulting',
    color: 'from-amber-500 to-orange-600',
    image: '/images/salesforce-logo.png',
    imageClass: 'object-contain p-12',
    isLogo: true,
  },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#ed8416] via-[#c96d12] to-[#9d5710]" />
        <div className="absolute inset-0 opacity-15">
          <SiteImage priority
            src="/images/hero-bg.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-28 text-center">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Logo */}
            <div className="flex justify-center mb-2">
              <div className="h-36 overflow-hidden">
                <SiteImage priority
                  src="/images/sunfinity-logo-main-header.png"
                  alt="Sunfinity Technology Solutions"
                  className="w-auto object-cover object-center"
                  style={{ height: '280px', marginTop: '-30px' }}
                />
              </div>
            </div>
        
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight mb-6 tracking-tight">
              Simplifying<br />The Complex
            </h1>
            {/* <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-12">
              Sunfinity Technology Solutions — powering data, sales, and talent for India's most ambitious organisations.
            </p> */}

            {/* Three pillars */}
            <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto mb-12">
              {[
                { label: 'Sales and Service CRM'},
                { label: 'Database Consulting'},
                { label: 'Business Analytics'},
              ].map((p) => (
                <motion.div
                  key={p.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="bg-white/15 backdrop-blur-sm rounded-xl px-5 py-4 border border-white/20"
                >
                  <p className="text-white font-semibold text-sm">{p.label}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#B05600] px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-colors shadow-lg"
              >
                Explore Services <ChevronRight className="w-5 h-5" />
              </a>
              {/* <a
                href="mailto:sales@sunfinity.tech"
                className="inline-flex items-center gap-2 border-2 border-white/60 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transition-colors"
              >
                Get in Touch <ArrowRight className="w-5 h-5" />
              </a> */}
            </motion.div>
          </motion.div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 80L1440 80L1440 20C1200 80 800 0 480 40C240 70 80 10 0 30L0 80Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ── Services Section ── */}
      <section id="services" aria-labelledby="services-heading" className="scroll-mt-20 pt-16 pb-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <span className="text-[#B05600] font-semibold text-sm uppercase tracking-widest">What We Do</span>
            <h2 id="services-heading" className="text-4xl md:text-5xl font-bold text-gray-900 mt-3">Three pillars. One mission.</h2>
            <nav aria-label="Explore services" className="mt-7 flex flex-wrap justify-center gap-3">
              {serviceLinks.map(({ to, label, shortLabel }) => (
                <Link key={to} to={to} className="rounded-full border border-orange-200 bg-orange-50 px-4 py-2.5 text-sm font-semibold text-[#994900] hover:bg-orange-100">
                  {shortLabel ?? label}
                </Link>
              ))}
            </nav>
          </motion.div>

          <div className="space-y-20">
            {services.map((service, idx) => {
              const Icon = service.icon
              const isEven = idx % 2 === 0
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6 }}
                  className={`grid md:grid-cols-2 gap-12 items-center ${!isEven ? 'md:grid-flow-dense' : ''}`}
                >
                  {/* Text side */}
                  <div className={!isEven ? 'md:col-start-2' : ''}>
                    <div className="inline-flex items-center gap-3 mb-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-md`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-[#B05600] font-semibold text-sm uppercase tracking-widest">{service.tagline}</span>
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-5">{service.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed mb-8">{service.description}</p>
                    <Link
                      to={service.to}
                      className="inline-flex items-center gap-2 text-[#B05600] font-semibold hover:gap-3 transition-all group"
                    >
                      Explore {service.shortName} <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>

                  {/* Visual side */}
                  <div className={`${!isEven ? 'md:col-start-1 md:row-start-1' : ''}`}>
                    <div className={`relative overflow-hidden rounded-3xl shadow-2xl ${service.isLogo ? 'bg-white' : ''}`}>
                      <SiteImage
                        src={service.image}
                        alt={`${service.title} visual`}
                        className={`w-full h-[350px] ${service.imageClass ?? 'object-cover'}`}
                      />
                      {!service.isLogo && (
                        <div className="absolute inset-0 bg-[#ed8416]/20 mix-blend-multiply pointer-events-none" />
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>


      {/* ── Partner Ticker ── */}
      <section className="py-12 bg-white border-b border-gray-100">
        <p className="text-center text-sm font-semibold text-gray-500 uppercase tracking-widest mb-8">
          Technology Partners
        </p>
        <div className="overflow-hidden">
          <div className="flex gap-16 animate-ticker" style={{ width: 'max-content' }}>
            {partnerLogos.map((logo, i) => (
              <div key={i} className="flex items-center justify-center h-12 w-40 shrink-0 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
                <SiteImage
                  src={logo.src}
                  alt={logo.name}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="bg-gradient-to-br from-[#ed8416] to-[#9d5710] py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to simplify the complex?
            </h2>
            <p className="text-white/80 text-xl mb-10">
              Let's talk about how Sunfinity can accelerate your data, team, or business goals.
            </p>
            <a
              href="mailto:sales@sunfinity.tech"
              className="inline-flex items-center justify-center gap-2 bg-white text-[#B05600] px-10 py-5 rounded-xl font-bold text-lg hover:bg-gray-50 transition-colors shadow-xl"
            >
              <span>sales@sunfinity.tech</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

