import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, Check, ChevronDown, FileText, Layout, Moon, Palette, Sparkles, Star, Zap, Download, Shield, Mouse } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { MeshBackground } from '../components/MeshBackground';
import { ThemeToggle } from '../components/ThemeToggle';
import { TEMPLATE_LIST } from '../types';
import { Footer } from '../components/Footer';

const features = [
  { icon: <Layout size={22} />, title: 'Live Preview', desc: 'See changes in real-time on a pixel-perfect A4 canvas.' },
  { icon: <Palette size={22} />, title: 'Full Customization', desc: 'Colors, fonts, spacing, templates — make it yours.' },
  { icon: <Download size={22} />, title: 'PDF Export', desc: 'Crisp, print-ready PDFs with no cut-off pages.' },
  { icon: <Zap size={22} />, title: '12 Templates', desc: 'From ATS-friendly to designer-grade layouts.' },
  { icon: <Shield size={22} />, title: 'Private by Design', desc: 'Your data lives in your browser. No account needed.' },
  { icon: <Sparkles size={22} />, title: 'Resume Score', desc: 'ATS score, completion meter, and smart tips.' },
];

const testimonials = [
  { name: 'Maya Chen', role: 'Software Engineer @ Vercel', quote: 'I rebuilt my resume in 15 minutes and landed three interviews the same week. The templates are gorgeous.', avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=120' },
  { name: 'James Park', role: 'Product Manager @ Notion', quote: 'The live preview is magic. It feels like Figma but for resumes — buttery smooth and beautifully designed.', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=120' },
  { name: 'Sofia Rivera', role: 'Designer @ Framer', quote: 'Finally a resume builder that doesn\'t look like it was built in 2010. The designer template is stunning.', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=120' },
];

const faqs = [
  { q: 'Is my data stored online?', a: 'No. Everything is saved locally in your browser. Your resumes never leave your device.' },
  { q: 'Do I need an account?', a: 'No account required. Open the app and start building immediately.' },
  { q: 'Can I export to PDF?', a: 'Yes — export pixel-perfect, print-ready PDFs in one click with no watermarks.' },
  { q: 'Is it free?', a: 'Yes, fully free with all templates and features unlocked.' },
];

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen relative">
      <MeshBackground />
      {/* Nav */}
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-40 px-4 sm:px-8 py-3"
      >
        <div className="max-w-7xl mx-auto glass rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center text-white shadow-glow">
              <FileText size={18} />
            </div>
            <span className="font-display font-bold text-lg text-slate-900 dark:text-white">Resumé</span>
          </Link>
          <nav className="hidden md:flex items-center gap-7 text-sm text-slate-600 dark:text-slate-300">
            <a href="#features" className="hover:text-accent transition-colors">Features</a>
            <a href="#templates" className="hover:text-accent transition-colors">Templates</a>
            <a href="#testimonials" className="hover:text-accent transition-colors">Testimonials</a>
            <a href="#faq" className="hover:text-accent transition-colors">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link to="/dashboard"><Button size="sm">Open App <ArrowRight size={15} /></Button></Link>
          </div>
        </div>
      </motion.header>

      {/* Hero */}
      <section className="relative px-4 sm:px-8 pt-16 sm:pt-24 pb-20 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass text-xs font-medium text-slate-600 dark:text-slate-300 mb-6"
            >
              <Sparkles size={13} className="text-accent" />
              Premium resume builder · No account needed
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.7 }}
              className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-slate-900 dark:text-white"
            >
              Build a resume
              <br />
              worth <span className="gradient-text animate-gradient">getting hired</span> for.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="mt-6 text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed"
            >
              A premium resume builder with live preview, 12 gorgeous templates, and one-click PDF export. Private, fast, and delightful.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.7 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link to="/dashboard"><Button size="lg">Start building <ArrowRight size={18} /></Button></Link>
              <a href="#templates"><Button size="lg" variant="secondary">View templates</Button></a>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-8 flex items-center gap-5 text-sm text-slate-500 dark:text-slate-400"
            >
              <div className="flex items-center gap-1.5"><Check size={15} className="text-emerald-500" /> Free forever</div>
              <div className="flex items-center gap-1.5"><Check size={15} className="text-emerald-500" /> No sign-up</div>
              <div className="flex items-center gap-1.5"><Check size={15} className="text-emerald-500" /> Private</div>
            </motion.div>
          </div>

          {/* Floating resume preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.3, duration: 0.8, type: 'spring' }}
            className="relative hidden lg:block"
          >
            <div className="animate-float">
              <div className="glass-strong rounded-3xl p-5 shadow-premium gradient-border">
                <div className="bg-white rounded-2xl p-6 shadow-card" style={{ aspectRatio: '1/1.414' }}>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="h-14 w-14 rounded-full bg-gradient-to-br from-accent to-accent-2" />
                      <div className="space-y-1.5">
                        <div className="h-3 w-28 rounded bg-slate-800" />
                        <div className="h-2 w-20 rounded bg-accent" />
                      </div>
                    </div>
                    <div className="h-px bg-slate-200 my-3" />
                    {[0.95, 0.7, 0.85, 0.6, 0.9, 0.5].map((w, i) => (
                      <motion.div
                        key={i}
                        className="h-2 rounded bg-slate-200"
                        initial={{ opacity: 0, scaleX: 0 }}
                        animate={{ opacity: 1, scaleX: 1 }}
                        transition={{ delay: 0.6 + i * 0.12, duration: 0.5 }}
                        style={{ width: `${w * 100}%`, transformOrigin: 'left' }}
                      />
                    ))}
                    <div className="pt-2 flex flex-wrap gap-1.5">
                      {['Design', 'Figma', 'Research', 'SwiftUI'].map((s, i) => (
                        <motion.span
                          key={s}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 1 + i * 0.08 }}
                          className="px-2 py-0.5 rounded-md text-[10px] font-medium text-accent"
                          style={{ background: 'rgb(var(--accent) / 0.12)' }}
                        >
                          {s}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Floating badges */}
            <motion.div
              className="absolute -left-6 top-10 glass-strong rounded-2xl px-3.5 py-2.5 shadow-card flex items-center gap-2"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Zap size={16} className="text-accent" />
              <span className="text-xs font-medium text-slate-700 dark:text-slate-200">Live preview</span>
            </motion.div>
            <motion.div
              className="absolute -right-4 bottom-16 glass-strong rounded-2xl px-3.5 py-2.5 shadow-card flex items-center gap-2"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              <Download size={16} className="text-emerald-500" />
              <span className="text-xs font-medium text-slate-700 dark:text-slate-200">PDF ready</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-4 sm:px-8 py-20 max-w-7xl mx-auto">
        <Reveal className="text-center mb-14">
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-slate-900 dark:text-white">Everything you need</h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-lg">A complete toolkit for a standout resume.</p>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -6 }}
                className="glass rounded-3xl p-6 h-full gradient-border"
              >
                <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-accent/20 to-accent-2/20 flex items-center justify-center text-accent mb-4">
                  {f.icon}
                </div>
                <h3 className="font-semibold text-lg text-slate-900 dark:text-white mb-1.5">{f.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{f.desc}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Templates */}
      <section id="templates" className="px-4 sm:px-8 py-20 max-w-7xl mx-auto">
        <Reveal className="text-center mb-14">
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-slate-900 dark:text-white">12 premium templates</h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-lg">Pick a starting point, then make it yours.</p>
        </Reveal>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {TEMPLATE_LIST.map((t, i) => (
            <Reveal key={t.id} delay={(i % 4) * 0.05}>
              <motion.div
                whileHover={{ y: -6, scale: 1.02 }}
                className="glass rounded-3xl p-5 gradient-border cursor-pointer group"
              >
                <div className="rounded-2xl bg-white dark:bg-slate-800 p-4 mb-4 h-44 overflow-hidden relative">
                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <div className="h-8 w-8 rounded-full bg-gradient-to-br from-accent to-accent-2" />
                      <div className="space-y-1 flex-1 pt-1">
                        <div className="h-2 w-20 rounded bg-slate-300 dark:bg-slate-600" />
                        <div className="h-1.5 w-14 rounded bg-accent/60" />
                      </div>
                    </div>
                    <div className="h-px bg-slate-200 dark:bg-slate-700 my-2" />
                    {[0.9, 0.6, 0.8, 0.5, 0.7].map((w, j) => (
                      <div key={j} className="h-1.5 rounded bg-slate-200 dark:bg-slate-600" style={{ width: `${w * 100}%` }} />
                    ))}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white">{t.name}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{t.desc}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="px-4 sm:px-8 py-20 max-w-7xl mx-auto">
        <Reveal className="text-center mb-14">
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-slate-900 dark:text-white">Loved by builders</h2>
          <div className="mt-3 flex items-center justify-center gap-1.5">
            {[...Array(5)].map((_, i) => <Star key={i} size={18} className="fill-amber-400 text-amber-400" />)}
            <span className="ml-2 text-sm text-slate-500 dark:text-slate-400">4.9/5 from 2,000+ users</span>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <div className="glass rounded-3xl p-6 h-full gradient-border">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, j) => <Star key={j} size={14} className="fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-slate-700 dark:text-slate-200 leading-relaxed">"{t.quote}"</p>
                <div className="mt-5 flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="h-10 w-10 rounded-full object-cover" />
                  <div>
                    <div className="font-medium text-sm text-slate-900 dark:text-white">{t.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{t.role}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="px-4 sm:px-8 py-20 max-w-3xl mx-auto">
        <Reveal className="text-center mb-12">
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-slate-900 dark:text-white">FAQ</h2>
        </Reveal>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <div className="glass rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left"
                >
                  <span className="font-medium text-slate-900 dark:text-white">{f.q}</span>
                  <motion.span animate={{ rotate: openFaq === i ? 180 : 0 }} className="text-slate-400">
                    <ChevronDown size={18} />
                  </motion.span>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p className="px-5 pb-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-8 py-20 max-w-5xl mx-auto">
        <Reveal>
          <div className="relative rounded-4xl p-10 sm:p-16 text-center overflow-hidden gradient-border" style={{ background: 'linear-gradient(135deg, rgb(var(--accent) / 0.12), rgb(var(--accent-2) / 0.12))' }}>
            <div className="absolute -top-20 -left-20 h-60 w-60 rounded-full blur-3xl animate-blob" style={{ background: 'radial-gradient(circle, rgb(var(--accent) / 0.4), transparent)' }} />
            <div className="absolute -bottom-20 -right-20 h-60 w-60 rounded-full blur-3xl animate-blob animation-delay-2000" style={{ background: 'radial-gradient(circle, rgb(var(--accent-2) / 0.4), transparent)' }} />
            <h2 className="relative font-display font-bold text-4xl sm:text-5xl text-slate-900 dark:text-white">Ready to build yours?</h2>
            <p className="relative mt-3 text-slate-600 dark:text-slate-300 text-lg">It's free, private, and takes minutes.</p>
            <Link to="/dashboard" className="relative inline-block mt-7">
              <Button size="lg">Open the builder <ArrowRight size={18} /></Button>
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
