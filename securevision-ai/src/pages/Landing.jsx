import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Shield, ShieldCheck, Eye, Brain, Lock, Activity, Zap,
  ChevronDown, ArrowRight, Check, Star,
} from 'lucide-react';
import CyberBackground from '../components/CyberBackground';
import { landingFeatures, landingStats, testimonials, pricingPlans, faqs } from '../data/landingData';
import { fadeIn, staggerContainer } from '../animations/variants';

const iconMap = { Shield, Eye, Brain, Lock, Activity, Zap };

const Landing = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <CyberBackground />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-cyan">
              <ShieldCheck size={22} className="text-white" />
            </div>
            <span className="text-xl font-bold text-text-white">SecureVision AI</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-text-gray hover:text-text-white transition-colors">Features</a>
            <a href="#pricing" className="text-sm text-text-gray hover:text-text-white transition-colors">Pricing</a>
            <a href="#faq" className="text-sm text-text-gray hover:text-text-white transition-colors">FAQ</a>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm font-medium text-text-gray hover:text-text-white transition-colors hidden sm:block">Sign In</Link>
            <Link to="/register" className="btn-primary !py-2 !px-4 text-sm">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6">
              <Shield size={14} /> AI-Powered Security Platform
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-white leading-tight mb-6 max-w-4xl mx-auto">
              AI-Powered Secure Cloud Monitoring &{' '}
              <span className="bg-gradient-to-r from-primary to-cyan bg-clip-text text-transparent">Threat Detection</span> Platform
            </h1>
            <p className="text-lg text-text-gray max-w-2xl mx-auto mb-8">
              Monitor threats, detect anomalies, and secure cloud infrastructure using artificial intelligence and real-time analytics.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/register" className="btn-primary flex items-center gap-2">
                Get Started <ArrowRight size={18} />
              </Link>
              <Link to="/login" className="btn-secondary flex items-center gap-2">
                View Demo
              </Link>
            </div>
          </motion.div>

          {/* Dashboard Preview */}
          <motion.div
            className="mt-16 relative"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="glass-card !p-2 max-w-5xl mx-auto">
              <div className="bg-background-secondary rounded-xl p-6 border border-white/5">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-danger" />
                  <div className="w-3 h-3 rounded-full bg-warning" />
                  <div className="w-3 h-3 rounded-full bg-success" />
                  <span className="text-xs text-text-gray ml-2">SecureVision Dashboard</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                  {['Active Users: 2,847', 'Threat Score: 72', 'Failed Logins: 156', 'Alerts: 38'].map((stat) => (
                    <div key={stat} className="bg-white/5 rounded-lg p-3 text-xs text-text-gray">{stat}</div>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-3 h-32">
                  <div className="col-span-2 bg-gradient-to-br from-primary/10 to-cyan/10 rounded-lg flex items-center justify-center text-text-gray text-xs">Threat Trends Chart</div>
                  <div className="bg-gradient-to-br from-success/10 to-primary/10 rounded-lg flex items-center justify-center text-text-gray text-xs">Security Score</div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-primary/20 blur-2xl rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 border-y border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {landingStats.map((stat, i) => (
            <motion.div key={stat.label} className="text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-cyan bg-clip-text text-transparent">{stat.value}</div>
              <div className="text-sm text-text-gray mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-text-white mb-4">Enterprise-Grade Security Features</h2>
            <p className="text-text-gray max-w-2xl mx-auto">Comprehensive AI-powered tools to protect your cloud infrastructure from evolving cyber threats.</p>
          </div>
          <motion.div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" variants={staggerContainer} initial="initial" whileInView="animate" viewport={{ once: true }}>
            {landingFeatures.map((feature, i) => {
              const Icon = iconMap[feature.icon];
              return (
                <motion.div key={feature.title} variants={fadeIn} className="glass-card group" whileHover={{ y: -4 }}>
                  <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-cyan/10 w-fit mb-4 group-hover:from-primary/30 transition-colors">
                    <Icon size={24} className="text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-text-gray">{feature.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* AI Security Overview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background-secondary/50">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl sm:text-4xl font-bold text-text-white mb-4">AI-Driven Threat Intelligence</h2>
            <p className="text-text-gray mb-6">Our advanced AI engine analyzes millions of security events per second, identifying patterns and anomalies that traditional tools miss.</p>
            <ul className="space-y-3">
              {['Real-time anomaly detection with 94% accuracy', 'Automated threat classification and response', 'Behavioral analysis for insider threat detection', 'Predictive analytics for proactive defense'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-text-gray">
                  <Check size={16} className="text-success flex-shrink-0" /> {item}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div className="glass-card" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="space-y-4">
              {[{ label: 'Threat Detection', value: 96 }, { label: 'Anomaly Analysis', value: 94 }, { label: 'Pattern Recognition', value: 91 }, { label: 'Auto Response', value: 98 }].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-text-gray">{item.label}</span>
                    <span className="text-primary font-medium">{item.value}%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div className="h-full bg-gradient-to-r from-primary to-cyan rounded-full" initial={{ width: 0 }} whileInView={{ width: `${item.value}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.2 }} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-white text-center mb-12">Trusted by Security Leaders</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} className="glass-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className="flex gap-1 mb-4">{Array.from({ length: 5 }).map((_, j) => <Star key={j} size={14} className="text-warning fill-warning" />)}</div>
                <p className="text-sm text-text-gray mb-4 italic">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-cyan flex items-center justify-center text-xs font-bold text-white">{t.avatar}</div>
                  <div>
                    <p className="text-sm font-semibold text-text-white">{t.name}</p>
                    <p className="text-xs text-text-gray">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-background-secondary/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-white text-center mb-4">Simple, Transparent Pricing</h2>
          <p className="text-text-gray text-center mb-12">Choose the plan that fits your security needs</p>
          <div className="grid md:grid-cols-3 gap-6">
            {pricingPlans.map((plan, i) => (
              <motion.div key={plan.name} className={`glass-card relative ${plan.popular ? 'border-primary/50 ring-1 ring-primary/30' : ''}`} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                {plan.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-white text-xs font-bold rounded-full">Most Popular</span>}
                <h3 className="text-xl font-bold text-text-white mb-1">{plan.name}</h3>
                <p className="text-sm text-text-gray mb-4">{plan.description}</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-text-white">${plan.price}</span>
                  <span className="text-text-gray text-sm">/month</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-text-gray"><Check size={14} className="text-success" /> {f}</li>
                  ))}
                </ul>
                <Link to="/register" className={`block text-center py-3 rounded-xl font-semibold transition-colors ${plan.popular ? 'btn-primary !block' : 'btn-secondary !block'}`}>
                  Get Started
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-white text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.details key={i} className="glass-card group" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                <summary className="flex items-center justify-between cursor-pointer text-text-white font-medium">
                  {faq.question}
                  <ChevronDown size={18} className="text-text-gray group-open:rotate-180 transition-transform" />
                </summary>
                <p className="text-sm text-text-gray mt-3">{faq.answer}</p>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck size={24} className="text-primary" />
              <span className="font-bold text-text-white">SecureVision AI</span>
            </div>
            <p className="text-sm text-text-gray">AI-powered cloud security monitoring and threat detection platform.</p>
          </div>
          {[{ title: 'Product', links: ['Features', 'Pricing', 'Integrations', 'API'] }, { title: 'Company', links: ['About', 'Blog', 'Careers', 'Contact'] }, { title: 'Legal', links: ['Privacy', 'Terms', 'Security', 'Compliance'] }].map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold text-text-white mb-3">{col.title}</h4>
              <ul className="space-y-2">{col.links.map((l) => <li key={l}><a href="#" className="text-sm text-text-gray hover:text-text-white transition-colors">{l}</a></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-white/10 text-center text-sm text-text-gray">
          &copy; 2026 SecureVision AI. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Landing;
