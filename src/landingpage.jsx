import React, { useState } from 'react';
import {
  MessageCircle, ShieldCheck, Star, CheckCircle2, Menu, X, Smile, AlertCircle,
  BadgeCheck, Truck, MapPin, Mail, ChevronDown,
} from 'lucide-react';

import Logo from './assets/ds.webp';
import heroImg from './assets/hero.webp';
import heroSmall from './assets/hero-small.webp';
import shop from './assets/new.webp';
import profile from './assets/profile.webp';
import intro from './assets/intro.webp';
import checkout from './assets/checkout.webp';

// ── Links: check the terms path and social URLs before deploying ────────────
const SIGNUP_URL = 'https://app.wireshops.com/signup';
const LOGIN_URL = 'https://app.wireshops.com/login';
const TERMS_URL = 'https://app.wireshops.com/privacy_safety_terms';
const SUPPORT_EMAIL = 'support@wireshops.com';
const SOCIALS = [
  { name: 'Facebook', href: 'https://www.facebook.com/wireshops', path: 'M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H6v4h3v7h4v-7h3l1-4h-4V9c0-.6.4-1 1-1z' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@wireshops', path: 'M14 3h3c.3 2.6 2 4.3 4.5 4.5v3.2c-1.700 0-3.200-.5-4.500-1.400V15.500a6.500 6.500 0 1 1-6.500-6.500h1v3.300h-1a3.200 3.200 0 1 0 3.500 3.200V3z' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/wireshops', path: 'M4 9h4v12H4zM6 3a2.3 2.3 0 1 1 0 4.6A2.3 2.3 0 0 1 6 3zm5 6h3.800v1.700c.6-1 2-2 3.900-2 3 0 4.3 1.900 4.3 5.200V21h-4v-6.300c0-1.600-.4-2.700-1.900-2.700-1.600 0-2.100 1.200-2.100 2.800V21h-4z' },
];

const NAV = [
  ['#problem', 'Why Wireshops'],
  ['#sellers', 'Sell clothes'],
  ['#buyers', 'Shop fashion'],
  ['#faq', 'FAQ'],
];

const PROBLEMS = [
  { icon: AlertCircle, label: 'Buyers worry about paying the wrong seller.' },
  { icon: Smile, label: 'Sellers deal with buyers who never show up' },
  { icon: MessageCircle, label: 'Everything happens in scattered DMs with no record' },
];

const SOLUTIONS = [
  { icon: MessageCircle, title: 'Ask before you buy', desc: 'Chat with sellers about size, condition and delivery before placing your order.' },
  { icon: ShieldCheck, title: 'Pay securely', desc: "Pay through Wireshops and your funds are held safely. Released once you confirm your order, or 48 hours after delivery if you don't report an issue." },
  { icon: Star, title: 'Ratings from real buyers', desc: 'Reviews are connected to completed purchases, helping you buy with more confidence.' },
];

const SELLER_POINTS = [
  { title: 'Create your shop', desc: 'Set up your shop, add your products and start selling.' },
  { title: 'List your items for free', desc: 'A 4.99% fee applies only when an order completes.' },
  { title: 'Manage everything in one place', desc: 'Keep your products, chats, orders and payments organised.' },
  { title: 'Build a following of loyal buyers', desc: 'Buyers can follow your profile and get notified whenever you drop new pieces.' },
];

const BUYER_POINTS = [
  { title: 'Discover local sellers', desc: 'Find boutiques, thrift sellers and fashion listings in one place.' },
  { title: 'Follow your favourite shops', desc: 'Get notified when sellers add new products.' },
  { title: 'See clear prices and real reviews', desc: 'Make informed decisions before you buy.' },
  { title: 'Pay securely', desc: 'Your money is held while you wait for your order, and you can report a problem before it is released.' },
];

const TRUST_POINTS = [
  { icon: ShieldCheck, text: 'Pay securely' },
  { icon: MessageCircle, text: 'Chat before buying' },
  { icon: BadgeCheck, text: 'Real buyer reviews' },
  { icon: Truck, text: 'Clear delivery' },
];

const STEPS = [
  { icon: MapPin, title: '1. Discover', desc: 'Browse products and shops.' },
  { icon: MessageCircle, title: '2. Chat', desc: 'Ask questions and confirm the details.' },
  { icon: ShieldCheck, title: '3. Pay & receive', desc: 'Pay securely, receive your order and confirm delivery.' },
];

const FAQS = [
  ['When does the seller get paid?', 'When you confirm receipt, or automatically 48 hours after delivery if you take no action.'],
  ['What if something is wrong with my order?', 'Report it at handover or within 48 hours after delivery. The funds stay held while you and the seller resolve it, and you can escalate to Wireshops.'],
  ['What does it cost to sell?', 'Listing is free. A 4.99% platform fee is deducted from the seller’s payout on completed orders.'],
  ['Can I pay the seller directly?', 'Pay only through Wireshops. Payments made outside the platform are not protected.'],
];

const cta = 'block w-fit mx-auto lg:mx-0 text-center px-6 py-2.5 sm:px-8 sm:py-4 rounded-full text-sm sm:text-base font-bold';
const navy = 'text-[#1f2a37]';
const primary = 'inline-block text-center bg-[#1f2a37] text-white rounded-full font-semibold shadow-md hover:opacity-90 transition';
const h2 = `text-2xl sm:text-3xl md:text-4xl font-bold ${navy} mb-4`;
const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const anchor = 'scroll-mt-20 py-12 md:py-24';

const Phones = ({ items }) => (
  <div className="flex lg:w-1/2 w-full justify-center items-start gap-3 px-2 pt-4 pb-12 sm:py-10">
    {items.map(([src, alt], i) => (
      <div key={alt} className={`w-[46%] max-w-[16rem] border-4 sm:border-[6px] border-[#1f2a37] bg-[#1f2a37] rounded-2xl sm:rounded-[2rem] shadow-xl overflow-hidden transform hover:rotate-0 transition-all duration-500 ${i ? 'translate-y-8 sm:translate-y-12 rotate-3 sm:rotate-6' : '-rotate-3 sm:-rotate-6'}`}>
        <img src={src} alt={alt} width="500" height="900" loading="lazy" decoding="async" className="w-full h-auto" />
      </div>
    ))}
  </div>
);

const Points = ({ items }) => (
  <ul className="space-y-6">
    {items.map((item) => (
      <li key={item.title} className="flex gap-4">
        <CheckCircle2 className={`${navy} mt-1 flex-shrink-0`} size={20} aria-hidden="true" />
        <div>
          <h3 className={`font-bold text-lg ${navy}`}>{item.title}</h3>
          <p>{item.desc}</p>
        </div>
      </li>
    ))}
  </ul>
);

const LandingPage = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-600 overflow-x-hidden">
      <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-lg border-b border-gray-100">
        <nav aria-label="Main" className={`${wrap} flex justify-between items-center h-20`}>
          <a href="#top" className="flex items-center gap-2">
            <img src={Logo} alt="" width="32" height="32" className="w-8 h-8 rounded-lg object-cover bg-[#1f2a37]" />
            <span className={`font-bold text-lg sm:text-xl ${navy} tracking-tight`}>Wireshops</span>
          </a>

          <div className="hidden lg:flex gap-8">
            {NAV.map(([href, label]) => (
              <a key={href} href={href} className="text-sm font-medium hover:text-[#1f2a37]">{label}</a>
            ))}
          </div>

          <div className="flex items-center gap-1 sm:gap-4">
            <a href={LOGIN_URL} className={`hidden sm:inline text-sm font-semibold ${navy}`}>Log in</a>
            <a href={SIGNUP_URL} className={`${primary} whitespace-nowrap px-4 sm:px-6 py-2.5 text-sm`}>Get started</a>
            <button type="button" className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {open && (
          <div className="lg:hidden bg-white border-t border-gray-100 p-4 flex flex-col gap-4 shadow-xl">
            {NAV.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setOpen(false)} className="text-lg font-medium text-gray-800">{label}</a>
            ))}
            <a href={LOGIN_URL} className={`text-lg font-bold ${navy}`}>Log in</a>
            <a href={SIGNUP_URL} className={`${primary} py-3`}>Sign up</a>
          </div>
        )}
      </header>

      <main id="top">
        {/* Hero: background colours match the image so it blends in */}
        <section className="pt-24 pb-10 sm:pt-28 sm:pb-12 lg:pt-32 lg:pb-20 bg-gradient-to-b from-[#f3ebe3] to-[#fbf8f5]">
          <div className={`${wrap} grid lg:grid-cols-[5fr_7fr] gap-8 lg:gap-10 items-center`}>
            <div className="text-center lg:text-left">
              <h1 className={`text-[2rem] sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-tight ${navy} mb-5`}>
                Buy &amp; sell fashion safely. <span className="text-slate-500">Without the worry.</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8">Chat first. Pay safely. Track your order easily.</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <a href={SIGNUP_URL} className={`${cta} bg-[#1f2a37] text-white shadow-lg hover:opacity-90`}>Get started on Wireshops</a>
              </div>
            </div>
            <img
              src={heroImg}
              srcSet={`${heroSmall} 800w, ${heroImg} 1448w`}
              sizes="(min-width: 1024px) 700px, 134vw"
              width="1448"
              height="1086"
              alt="Wireshops app on a phone, surrounded by folded clothes, a shopping bag and a security shield"
              fetchPriority="high"
              className="w-full h-auto aspect-square object-cover object-[60%_center] sm:aspect-[4/3] rounded-2xl sm:rounded-3xl shadow-xl"
            />
          </div>
        </section>

        <section id="problem" className={`${anchor} bg-slate-50`}>
          <div className={wrap}>
            <h2 className={`${h2} text-center`}>Buying &amp; selling clothes online is not easy.</h2>
            <p className="text-lg text-center mb-10">It shouldn't be this hard.</p>
            <div className="grid md:grid-cols-3 gap-6 mb-16">
              {PROBLEMS.map((item) => (
                <div key={item.label} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                  <item.icon className="text-red-400 flex-shrink-0" size={28} aria-hidden="true" />
                  <p className={`font-semibold text-lg ${navy}`}>{item.label}</p>
                </div>
              ))}
            </div>
            <h2 className={`${h2} text-center !mb-10`}>We made fashion safe to buy &amp; sell online</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {SOLUTIONS.map((item) => (
                <div key={item.title} className="bg-white p-6 md:p-8 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="w-12 h-12 bg-[#1f2a37] rounded-xl flex items-center justify-center mb-6">
                    <item.icon className="text-white" size={24} aria-hidden="true" />
                  </div>
                  <h3 className={`text-xl font-bold ${navy} mb-3`}>{item.title}</h3>
                  <p className="leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="sellers" className={anchor}>
          <div className={`${wrap} flex flex-col lg:flex-row items-center gap-12`}>
            <div className="w-full lg:w-1/2">
              <h2 className={`${h2} md:!text-5xl !mb-8 text-center lg:text-left`}>Turn your clothes into cash.</h2>
              <Points items={SELLER_POINTS} />
              <a href={SIGNUP_URL} className={`${cta} mt-8 bg-[#1f2a37] text-white shadow-lg hover:opacity-90`}>Open your shop</a>
            </div>
            <Phones items={[[shop, 'Seller shop page on Wireshops'], [profile, 'Seller profile page on Wireshops']]} />
          </div>
        </section>

        <section className="py-12 md:py-24 bg-[#1f2a37] text-white">
          <div className={`${wrap} grid md:grid-cols-2 gap-10 items-center`}>
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">Built for how people actually shop fashion in Kenya</h2>
              <p className="text-slate-300 text-lg mb-4">People already discover fashion on Instagram, TikTok and WhatsApp. We didn't try to replace that.</p>
              <p className="text-slate-300 text-lg">We made it <span className="text-white font-semibold">safer, simpler, and organised.</span></p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {TRUST_POINTS.map((item) => (
                <div key={item.text} className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-2 sm:gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                  <item.icon className="text-indigo-400" size={24} aria-hidden="true" />
                  <span className="font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="buyers" className={`${anchor} bg-slate-50`}>
          <div className={`${wrap} flex flex-col lg:flex-row-reverse items-center gap-12`}>
            <div className="w-full lg:w-1/2">
              <h2 className={`${h2} md:!text-5xl !mb-8 text-center lg:text-left`}>Shop fashion with confidence.</h2>
              <Points items={BUYER_POINTS} />
              <a href={SIGNUP_URL} className={`${cta} mt-8 bg-[#1f2a37] text-white shadow-lg hover:opacity-90`}>Start shopping</a>
            </div>
            <Phones items={[[intro, 'Buyer feed showing local shops and listings'], [checkout, 'Buyer checkout with protected payment']]} />
          </div>
        </section>

        <section className="py-12 md:py-24">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className={`${h2} !mb-10`}>How it works</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {STEPS.map((item) => (
                <div key={item.title} className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <item.icon className={`${navy} mx-auto mb-4`} size={32} aria-hidden="true" />
                  <h3 className={`text-lg font-bold ${navy} mb-2`}>{item.title}</h3>
                  <p className="text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className={`${anchor} !pt-0`}>
          <div className="max-w-3xl mx-auto px-4">
            <h2 className={`${h2} text-center !mb-8`}>Common questions</h2>
            {FAQS.map(([q, a]) => (
              <details key={q} className="group border-b border-slate-200 py-4">
                <summary className={`flex justify-between gap-4 cursor-pointer list-none font-semibold ${navy}`}>
                  {q}
                  <ChevronDown size={20} className="flex-shrink-0 group-open:rotate-180 transition-transform" aria-hidden="true" />
                </summary>
                <p className="mt-3">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="px-4 pb-16 md:pb-24">
          <div className="max-w-4xl mx-auto bg-[#1f2a37] rounded-3xl px-5 py-8 sm:p-8 md:p-16 text-center shadow-2xl">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-4">Your next outfit is waiting</h2>
            <p className="text-slate-300 text-lg mb-8">Join Wireshops to shop, or open your own shop.</p>
            <a href={SIGNUP_URL} className={`${cta} !mx-auto bg-white ${navy} hover:bg-gray-100`}>Get started on Wireshops</a>
            <p className="mt-4 text-sm text-slate-300">
              Already have an account? <a href={LOGIN_URL} className="underline text-white">Log in</a>
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-[#1f2a37] text-slate-300 pt-12 pb-8">
        <div className={`${wrap} grid gap-8 sm:gap-10 sm:grid-cols-3 text-center sm:text-left`}>
          <div>
            <p className="text-2xl font-bold text-white mb-2">Wireshops</p>
            <p className="text-sm">Buy it. Sell it. Trust it. 🇰🇪</p>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <p className="font-bold text-white">Legal</p>
            <a href={`${TERMS_URL}?tab=terms`} className="hover:text-white">Terms of Service</a>
            <a href={`${TERMS_URL}?tab=privacy`} className="hover:text-white">Privacy Policy</a>
            <a href={`${TERMS_URL}?tab=safety`} className="hover:text-white">Safety Guidelines</a>
          </div>
          <div className="text-sm">
            <p className="font-bold text-white mb-2">Need help?</p>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="flex items-center justify-center sm:justify-start gap-2 break-all hover:text-white mb-4">
              <Mail size={16} aria-hidden="true" /> {SUPPORT_EMAIL}
            </a>
            <div className="flex justify-center sm:justify-start gap-3">
              {SOCIALS.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Wireshops on ${s.name}`} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white" aria-hidden="true"><path d={s.path} /></svg>
                </a>
              ))}
            </div>
          </div>
        </div>
        <p className={`${wrap} mt-10 text-xs text-center sm:text-left`}>© 2026 Wireshops</p>
      </footer>
    </div>
  );
};

export default LandingPage;