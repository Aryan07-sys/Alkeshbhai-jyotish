
"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Menu,
  X,
  ArrowRight,
  MessageCircle,
  Heart,
  BriefcaseBusiness,
  ScrollText,
  Users,
  Star,
  ShieldCheck,
  CalendarDays,
  Sparkles,
  Flower2,
  Sun,
} from "lucide-react";

const navigation = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Zodiac", "#zodiac"],
  ["Kundli", "#kundli"],
  ["Testimonials", "#testimonials"],
  ["Blog", "#blog"],
  ["Contact", "#contact"],
];

const whatsappLink =
  "https://wa.me/919879345928?text=Hello%2C%20I%20would%20like%20to%20book%20an%20astrology%20consultation.";

const stats = [
  {
    icon: CalendarDays,
    title: "15+",
    subtitle: "Years of Experience",
  },
  {
    icon: Users,
    title: "25K+",
    subtitle: "Consultations",
  },
  {
    icon: ShieldCheck,
    title: "100%",
    subtitle: "Confidentiality & Trusted",
  },
  {
    icon: Star,
    title: "4.9 ★",
    subtitle: "Client Satisfaction",
  },
];

const services = [
  {
    icon: Heart,
    title: "Love & Relationship",
    description:
      "Gain traditional astrological perspectives on relationships and compatibility.",
  },
  {
    icon: Heart,
    title: "Marriage Astrology",
    description:
      "Explore marriage prospects and compatibility through Vedic astrology.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Career Guidance",
    description:
      "Explore career opportunities through your birth chart.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Business Astrology",
    description:
      "Seek traditional guidance for business-related decisions.",
  },
  {
    icon: ScrollText,
    title: "Kundli Analysis",
    description:
      "Understand planetary positions and their traditional interpretations.",
  },
  {
    icon: Users,
    title: "Kundli Matching",
    description:
      "Explore compatibility through traditional horoscope matching.",
  },
  {
    icon: Sparkles,
    title: "Health Astrology",
    description:
      "Explore traditional astrological perspectives on wellbeing.",
  },
  {
    icon: Flower2,
    title: "Vastu Consultation",
    description:
      "Discover traditional Vastu principles for your surroundings.",
  },
];

// PASTE ZODIAC ARRAY HERE
const zodiacSigns = [
  { symbol: "♈", name: "Aries", dates: "Mar 21 – Apr 19" },
  { symbol: "♉", name: "Taurus", dates: "Apr 20 – May 20" },
  { symbol: "♊", name: "Gemini", dates: "May 21 – Jun 20" },
  { symbol: "♋", name: "Cancer", dates: "Jun 21 – Jul 22" },
  { symbol: "♌", name: "Leo", dates: "Jul 23 – Aug 22" },
  { symbol: "♍", name: "Virgo", dates: "Aug 23 – Sep 22" },
  { symbol: "♎", name: "Libra", dates: "Sep 23 – Oct 22" },
  { symbol: "♏", name: "Scorpio", dates: "Oct 23 – Nov 21" },
  { symbol: "♐", name: "Sagittarius", dates: "Nov 22 – Dec 21" },
  { symbol: "♑", name: "Capricorn", dates: "Dec 22 – Jan 19" },
  { symbol: "♒", name: "Aquarius", dates: "Jan 20 – Feb 18" },
  { symbol: "♓", name: "Pisces", dates: "Feb 19 – Mar 20" },
];


const testimonials = [
  {
    name: "Client Name",
    location: "Ahmedabad",
    text: "The consultation was insightful and helped me understand my birth chart and astrological questions.",
    initial: "C",
  },
  {
    name: "Client Name",
    location: "Surat",
    text: "A wonderful experience with thoughtful explanations and a very welcoming consultation.",
    initial: "C",
  },
  {
    name: "Client Name",
    location: "Vadodara",
    text: "The guidance was detailed, clear and helped me explore my questions with greater confidence.",
    initial: "C",
  },
];


export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-x-clip">

      {/* NAVIGATION */}

      <header className="sticky top-0 z-50 border-b border-[#eadfce] bg-[#fffaf1]/95 backdrop-blur-lg">
        <nav className="mx-auto flex max-w-[1540px] items-center justify-between px-5 py-3 lg:px-12">

          <a href="#home" className="flex items-center gap-2">
            <Flower2
              size={36}
              strokeWidth={1.4}
              className="text-[#b98235]"
            />

            <span className="font-serif text-lg leading-tight text-[#422e22]">
              Santoshi Krupa
              <span className="block text-sm text-[#a47739]">
                Jyotish
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-8 xl:flex">
            {navigation.map(([name, href]) => (
              <a
                key={name}
                href={href}
                className="text-[15px] font-medium text-[#33231c] transition hover:text-[#b98235]"
              >
                {name}
              </a>
            ))}

            <a href="#contact" className="gold-button">
              Book Consultation
              <ArrowRight size={15} />
            </a>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 text-[#805d32] xl:hidden"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-[#eadfce] bg-[#fffdf8] px-6 py-4 xl:hidden">
            {navigation.map(([name, href]) => (
              <a
                key={name}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-[#eee5d9] py-3 text-sm"
              >
                {name}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="gold-button mt-4 w-full"
            >
              Book Consultation
            </a>
          </div>
        )}
      </header>

      {/* HERO */}

      <section
        id="home"
        className="hero-background relative flex min-h-[600px] items-center lg:min-h-[690px]"
      >
        <div className="mx-auto w-full max-w-[1540px] px-6 pb-20 pt-10 lg:px-16 lg:pt-12">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-[620px]"
          >
            <div className="mb-6 flex items-center gap-3">
              <Sun size={23} className="text-[#b98235]" />

              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-[#946018]">
                Ancient Vedic Wisdom
              </span>
            </div>

            <h1 className="text-4xl leading-[1.04] text-[#32170f] sm:text-5xl md:text-6xl lg:text-[68px]">
              Expert Astrological<br /> Guidance for a<br /> <em className="text-[#8b4e0b]">Better Life</em>
            </h1>

            <p className="mt-6 max-w-[510px] text-base leading-7 text-[#62564b] sm:mt-7 sm:text-lg sm:leading-[1.55]">
              Discover personalized Vedic astrology guidance
              for love, marriage, career, business and
              life's important decisions.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-4">
              <a href="#contact" className="gold-button w-full sm:w-auto">
                Book Consultation
                <ArrowRight size={17} />
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#b98235] px-6 py-3 text-sm font-medium text-[#94682f] transition hover:bg-[#b98235] hover:text-white sm:w-auto"
              >
                <MessageCircle size={17} />
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>

          <div className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#a47739] md:hidden">
          <span className="text-[10px] uppercase tracking-[0.25em]">
            Discover More
          </span>
          <div className="h-9 w-px bg-[#b98235]/50" />
        </div>
      </section>

      {/* TRUST SECTION */}

      <section className="border-y border-[#eadfce] bg-[#fffdf8]">
        <div className="mx-auto grid max-w-[1450px] grid-cols-2 divide-x divide-y divide-[#dfd0b9] px-5 py-4 md:grid-cols-4 md:divide-y-0 lg:px-12">
          {stats.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center justify-center gap-2 px-2 py-4 text-center sm:flex-row sm:gap-4 sm:px-3 sm:text-left md:py-5"
            >
              <item.icon
                size={34}
                strokeWidth={1.5}
                className="shrink-0 text-[#b98235] sm:h-10 sm:w-10 md:h-12 md:w-12"
              />

              <div><span className="block font-serif text-2xl font-semibold leading-none text-[#32170f] sm:text-3xl">
                {item.title}
              </span>

              <span className="mt-1 block text-xs leading-5 text-[#33231c] sm:text-sm">
                {item.subtitle}
              </span></div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SERVICES */}

      <section
        id="services"
        className="bg-[#fbf8f1] px-5 py-14 sm:py-20 lg:px-12 lg:py-24"
      >
        <div className="mx-auto max-w-[1250px]">

          <div className="mb-10 text-center sm:mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#b98235]">
              Our Expertise
            </span>

            <h2 className="mt-4 text-3xl leading-tight text-[#422e22] sm:text-4xl md:text-5xl">
              Comprehensive Vedic Solutions
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-[#897a6a]">
              Explore our range of traditional astrology
              consultations and personalized guidance.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <motion.a
                key={service.title}
                href="#contact"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
                whileHover={{ y: -5 }}
                className="group rounded-2xl border border-[#eadbc5] bg-[#fffdf8] p-6 transition-shadow duration-300 hover:shadow-xl hover:shadow-[#b98235]/10 sm:p-7"
              >
                <service.icon
                  size={33}
                  strokeWidth={1.4}
                  className="mb-6 text-[#b98235] transition-transform group-hover:scale-110"
                />

                <h3 className="mb-3 text-xl text-[#422e22]">
                  {service.title}
                </h3>

                <p className="text-sm leading-7 text-[#897a6a]">
                  {service.description}
                </p>

                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#a47739]">
                  Explore
                  <ArrowRight size={15} />
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </section>
      
      {/* ZODIAC SECTION */}

        <section
          id="zodiac"
          className="bg-[#fffdf8] px-5 py-14 sm:py-20 lg:px-12 lg:py-24"
        >
          <div className="mx-auto max-w-[1250px]">

            <div className="mb-10 text-center sm:mb-14">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#b98235]">
                Explore the Zodiac
              </span>

              <h2 className="mt-4 text-3xl leading-tight text-[#422e22] sm:text-4xl md:text-5xl">
                The Twelve Zodiac Signs
              </h2>

              <p className="mt-4 text-[#897a6a]">
                Explore the twelve signs and their traditional astrological symbolism.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
              {zodiacSigns.map((sign, index) => (
                <motion.div
                  key={sign.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -5 }}
                  className="group rounded-2xl border border-[#eadbc5] bg-[#fbf8f1] p-4 text-center transition-shadow hover:shadow-lg hover:shadow-[#b98235]/10 sm:p-5"
                >
                  <div className="mb-4 flex justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#d8bd91] text-4xl text-[#b98235] transition group-hover:bg-[#b98235] group-hover:text-white">
                      {sign.symbol}
                    </span>
                  </div>

                  <h3 className="text-xl text-[#422e22]">
                    {sign.name}
                  </h3>

                  <p className="mt-2 text-xs text-[#897a6a]">
                    {sign.dates}
                  </p>
                </motion.div>
              ))}
            </div>

          </div>
        </section>

      
{/* ABOUT ASTROLOGER */}

<section
  id="about"
  className="relative overflow-hidden bg-[#fffdf8] px-5 py-14 sm:px-6 sm:py-20 lg:px-16 lg:py-24"
>
  <div className="mx-auto grid max-w-[1250px] items-center gap-12 lg:grid-cols-2 lg:gap-16">

    {/* PORTRAIT */}

    <motion.div
      initial={{ opacity: 0, x: -35 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative"
    >
      <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl border border-[#d9bd8e]" />

      <div className="relative overflow-hidden rounded-3xl bg-[#f2e8d8]">
        <img
          src="/images/astrologer.png"
          alt="Vedic astrologer"
          className="h-[360px] w-full object-cover object-center sm:h-[440px] lg:h-[520px]"
        />
      </div>

      <div className="absolute -bottom-5 right-2 rounded-2xl border border-[#e5d1ad] bg-[#fffdf8] px-5 py-3 shadow-lg sm:-bottom-7 sm:-right-3 sm:px-7 sm:py-5">
        <p className="font-serif text-2xl text-[#a47739] sm:text-3xl">
          15+
        </p>
        <p className="text-xs text-[#827466]">
          Years of Experience
        </p>
      </div>
    </motion.div>

    {/* INTRODUCTION */}

    <motion.div
      initial={{ opacity: 0, x: 35 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="mb-5 flex items-center gap-3">
        <span className="h-px w-10 bg-[#b98235]" />
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a47739]">
          About The Astrologer
        </span>
      </div>

      <h2 className="max-w-xl text-4xl leading-tight text-[#422e22] sm:text-5xl md:text-6xl">
        Meet Your Astrologer
      </h2>

      <p className="mt-7 text-base leading-8 text-[#827466]">
        Discover the timeless wisdom of Vedic astrology
        through personalized guidance and traditional
        astrological knowledge.
      </p>

      <p className="mt-5 text-base leading-8 text-[#827466]">
        With a commitment to thoughtful consultation,
        our approach focuses on understanding individual
        birth charts and helping people explore life's
        important questions.
      </p>

      <div className="mt-9 grid grid-cols-2 gap-6 border-y border-[#eadfce] py-7">
        <div>
          <p className="font-serif text-3xl text-[#a47739]">
            15+
          </p>
          <p className="mt-1 text-sm text-[#827466]">
            Years Experience
          </p>
        </div>

        <div>
          <p className="font-serif text-3xl text-[#a47739]">
            Vedic
          </p>
          <p className="mt-1 text-sm text-[#827466]">
            Astrology Expertise
          </p>
        </div>
      </div>

      <a href="#contact" className="gold-button mt-9">
        Book a Consultation
        <ArrowRight size={17} />
      </a>
    </motion.div>

  </div>
</section>


{/* KUNDLI SECTION */}

<section
  id="kundli"
  className="bg-[#fbf8f1] px-5 py-14 sm:py-20 lg:px-12 lg:py-24"
>
  <div className="mx-auto max-w-[1250px]">

    <div className="mb-10 text-center sm:mb-14">
      <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#b98235]">
        Your Birth Chart
      </span>

      <h2 className="mt-4 text-3xl leading-tight text-[#422e22] sm:text-4xl md:text-5xl">
        Discover Your Personalized Kundli
      </h2>

      <p className="mx-auto mt-4 max-w-xl leading-7 text-[#897a6a]">
        Share your birth details to enquire about a
        personalized Vedic birth chart consultation.
      </p>
    </div>

    <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-2">

      {/* KUNDLI IMAGE */}

      <motion.div
        initial={{ opacity: 0, x: -25 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="overflow-hidden rounded-3xl border border-[#eadbc5] bg-[#f2e8d8]"
      >
        <img
          src="/images/kundli-art.png"
          alt="Traditional Vedic Kundli birth chart illustration"
          className="h-[280px] w-full object-cover sm:h-[360px] lg:h-[440px]"
        />
      </motion.div>

      {/* BIRTH DETAILS FORM */}

      <motion.div
        initial={{ opacity: 0, x: 25 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="rounded-3xl border border-[#eadbc5] bg-[#fffdf8] p-5 shadow-sm sm:p-7 md:p-10"
      >
        <h3 className="text-3xl text-[#422e22]">
          Request Your Kundli
        </h3>

        <p className="mb-8 mt-3 text-sm leading-6 text-[#897a6a]">
          Enter your birth details for a personalized consultation enquiry.
        </p>

        <form
  onSubmit={(event) => {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);

  const message = `
Hello, I would like to request a personalized Kundli consultation.

Full Name: ${formData.get("name")}
Date of Birth: ${formData.get("dob")}
Birth Time: ${formData.get("birthTime")}
Birth Place: ${formData.get("birthPlace")}

Please let me know the consultation process and charges.
`;

  window.open(
    `https://wa.me/919879345928?text=${encodeURIComponent(message)}`,
    "_blank"
  );

  form.reset();
}}
          className="space-y-5"
        >
          <div>
            <label className="mb-2 block text-sm text-[#685849]">
              Full Name *
            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              required
              className="w-full rounded-xl border border-[#e8dcc9] bg-[#fbf8f1] px-4 py-3 outline-none transition focus:border-[#b98235]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-[#685849]">
              Date of Birth *
            </label>

            <input
              type="date"
              name="dob"
              required
              className="w-full rounded-xl border border-[#e8dcc9] bg-[#fbf8f1] px-4 py-3 outline-none focus:border-[#b98235]"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-[#685849]">
                Birth Time *
              </label>

              <input
                type="time"
                name="birthTime"
                required
                className="w-full rounded-xl border border-[#e8dcc9] bg-[#fbf8f1] px-4 py-3 outline-none focus:border-[#b98235]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-[#685849]">
                Birth Place *
              </label>

              <input
                type="text"
                name="birthPlace"
                placeholder="City / Town"
                required
                className="w-full rounded-xl border border-[#e8dcc9] bg-[#fbf8f1] px-4 py-3 outline-none focus:border-[#b98235]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="gold-button w-full"
          >
            Submit Consultation Enquiry
            <ArrowRight size={17} />
          </button>

          <p className="text-center text-xs text-[#9a8b7c]">
            Your birth details are requested for consultation purposes.
          </p>
        </form>
      </motion.div>
    </div>
  </div>
</section>



{/* TESTIMONIALS */}

<section
  id="testimonials"
  className="bg-[#fffdf8] px-5 py-14 sm:py-20 lg:px-12 lg:py-24"
>
  <div className="mx-auto max-w-[1250px]">

    <div className="mb-9 text-center sm:mb-12">
      <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#b98235]">
        Client Experiences
      </span>

      <h2 className="mt-4 text-3xl leading-tight text-[#422e22] sm:text-4xl md:text-5xl">
        Your Experience Matters
      </h2>

      <p className="mx-auto mt-4 max-w-xl leading-7 text-[#897a6a]">
        Every consultation is an opportunity to listen,
        understand and provide personalized guidance.
      </p>
    </div>

    <div className="mx-auto max-w-2xl rounded-3xl border border-[#e8d9c2] bg-[#fbf8f1] px-5 py-8 text-center sm:px-8 sm:py-12">

      <div className="mb-5 text-4xl text-[#b98235]">
        ✦
      </div>

      <h3 className="text-2xl leading-tight text-[#422e22] sm:text-3xl">
        Have You Consulted With Us?
      </h3>

      <p className="mx-auto mb-8 mt-4 max-w-md text-sm leading-7 text-[#897a6a]">
        We would love to hear about your experience.
        Your feedback helps us serve our clients better.
      </p>

      <a
        href="https://wa.me/919879345928?text=Hello%2C%20I%20would%20like%20to%20share%20my%20feedback%20about%20my%20consultation."
        target="_blank"
        rel="noopener noreferrer"
        className="gold-button"
      >
        Share Your Feedback
        <ArrowRight size={17} />
      </a>

    </div>
    {/* FEATURES */}

    <div className="mt-10 grid gap-8 border-t border-[#eadbc5] pt-8 sm:mt-14 sm:grid-cols-3 sm:gap-5 sm:pt-10">

      {[
        {
          icon: ScrollText,
          title: "Birth Chart Analysis",
          text: "Personalized interpretation of your birth chart."
        },
        {
          icon: Sparkles,
          title: "Planetary Positions",
          text: "Explore planetary placements and traditional meanings."
        },
        {
          icon: Flower2,
          title: "Personalized Guidance",
          text: "Discuss your questions during a consultation."
        }
      ].map((item) => (
        <div key={item.title} className="text-center">
          <item.icon
            size={30}
            strokeWidth={1.4}
            className="mx-auto mb-4 text-[#b98235]"
          />

          <h3 className="text-xl text-[#422e22]">
            {item.title}
          </h3>

          <p className="mt-2 text-sm leading-6 text-[#897a6a]">
            {item.text}
          </p>
        </div>
      ))}

    </div>
  </div>
</section>

      
{/* APPOINTMENT BOOKING */}

<section
  id="contact"
  className="bg-[#fbf8f1] px-5 pb-14 pt-10 sm:pb-20 sm:pt-14 lg:px-12 lg:py-24"
>
  <div className="mx-auto grid max-w-[1250px] items-center gap-10 lg:grid-cols-2 lg:gap-14">

    {/* LEFT CONTENT */}

    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#b98235]">
        Get In Touch
      </span>

      <h2 className="mt-5 text-4xl leading-tight text-[#422e22] sm:text-5xl md:text-6xl">
        Book Your Consultation
      </h2>

      <p className="mt-6 max-w-lg leading-8 text-[#897a6a]">
        Connect with us to schedule a personalized Vedic
        astrology consultation. Get guidance for your
        important life questions.
      </p>

      <div className="mt-8 space-y-6 sm:mt-10 sm:space-y-7">

        <div className="flex items-center gap-4">
          <MessageCircle className="text-[#b98235]" size={25} />
          <div>
            <p className="font-semibold text-[#422e22]">
              Call Us
            </p>
            <p className="text-sm text-[#897a6a]">
              +91 98793 45928
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <MessageCircle className="text-[#b98235]" size={25} />
          <div>
            <p className="font-semibold text-[#422e22]">
              WhatsApp
            </p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#897a6a] underline decoration-[#d9bd91] underline-offset-4 hover:text-[#a47739]"
            >
              Chat with our astrologer
            </a>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Flower2 className="text-[#b98235]" size={25} />
          <div>
            <p className="font-semibold text-[#422e22]">
              Consultation
            </p>
            <p className="text-sm text-[#897a6a]">
              Online and in-person appointments
            </p>
          </div>
        </div>

      </div>
    </motion.div>

    {/* BOOKING FORM */}

    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="rounded-3xl border border-[#e8d9c2] bg-[#fffdf8] p-5 shadow-sm sm:p-7 md:p-10"
    >
      <h3 className="text-3xl text-[#422e22]">
        Book an Appointment
      </h3>

      <p className="mb-8 mt-3 text-sm text-[#897a6a]">
        Fill in your details and we'll arrange your consultation.
      </p>

      <form
        onSubmit={(event) => {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);

  const message = `
Appointment Booking Request

Name: ${formData.get("name")}
Phone: ${formData.get("phone")}
Email: ${formData.get("email") || "Not provided"}
Consultation: ${formData.get("consultation")}
Preferred Date: ${formData.get("date") || "Flexible"}
`;

  window.open(
    `https://wa.me/919879345928?text=${encodeURIComponent(message)}`,
    "_blank"
  );

  form.reset();
}}
        className="space-y-5"
      >

        <div>
          <label className="mb-2 block text-sm text-[#685849]">
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            required
            className="w-full rounded-xl border border-[#e8dcc9] bg-[#fbf8f1] px-4 py-3 outline-none focus:border-[#b98235]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-[#685849]">
            Phone Number *
          </label>
          <input
            type="tel"
            name="phone"
            placeholder="+91 XXXXX XXXXX"
            required
            className="w-full rounded-xl border border-[#e8dcc9] bg-[#fbf8f1] px-4 py-3 outline-none focus:border-[#b98235]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-[#685849]">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            className="w-full rounded-xl border border-[#e8dcc9] bg-[#fbf8f1] px-4 py-3 outline-none focus:border-[#b98235]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-[#685849]">
            Consultation Type *
          </label>
          <select
          name="consultation"
            required
            defaultValue=""
            className="w-full rounded-xl border border-[#e8dcc9] bg-[#fbf8f1] px-4 py-3 outline-none focus:border-[#b98235]"
          >
            <option value="" disabled>
              Select consultation type
            </option>
            <option>Love & Relationship</option>
            <option>Marriage Astrology</option>
            <option>Career Guidance</option>
            <option>Business Astrology</option>
            <option>Kundli Analysis</option>
            <option>Kundli Matching</option>
            <option>Vastu Consultation</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm text-[#685849]">
            Preferred Date
          </label>
          <input
            type="date"
            name="date"
            className="w-full rounded-xl border border-[#e8dcc9] bg-[#fbf8f1] px-4 py-3 outline-none focus:border-[#b98235]"
          />
        </div>

        <button type="submit" className="gold-button w-full">
          Book Appointment
          <ArrowRight size={17} />
        </button>

        <p className="text-center text-xs text-[#897a6a]">
          Your information will be used for consultation enquiries.
        </p>

      </form>
    </motion.div>

  </div>
</section>

      
{/* PREMIUM FOOTER */}

<footer className="relative overflow-hidden border-t border-[#eadbc5] bg-[#fffdf8]">

  <div className="mx-auto grid max-w-[1300px] gap-9 px-5 py-12 sm:px-6 sm:py-14 md:grid-cols-2 lg:grid-cols-4 lg:gap-12 lg:px-12 lg:py-16">

    {/* BRAND */}

    <div className="lg:col-span-2">
      <a href="#home" className="inline-flex items-center gap-3">
        <Flower2
          size={48}
          strokeWidth={1.2}
          className="text-[#b98235]"
        />

        <span className="font-serif text-3xl leading-tight text-[#422e22]">
          Santoshi Krupa
          <span className="block text-xl">Jyotish</span>
        </span>
      </a>

      <p className="mt-6 max-w-sm text-sm leading-8 text-[#897a6a]">
        Bringing the timeless wisdom of Vedic astrology
        to help you explore life's important questions
        and make thoughtful decisions.
      </p>

      <div className="mt-7 flex gap-3">
        {[
          { label: "Instagram", href: "#" },
          { label: "Facebook", href: "#" },
          { label: "WhatsApp", href: whatsappLink },
        ].map((social) => (
          <a
            key={social.label}
            href={social.href}
            target={social.label === "WhatsApp" ? "_blank" : undefined}
            rel={social.label === "WhatsApp" ? "noopener noreferrer" : undefined}
            aria-label={social.label}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d9bd91] text-xs text-[#a47739] transition hover:bg-[#b98235] hover:text-white"
          >
            {social.label === "Instagram" ? "IG" :
             social.label === "Facebook" ? "FB" : "WA"}
          </a>
        ))}
      </div>
    </div>

    {/* QUICK LINKS */}

    <div>
      <h3 className="mb-6 text-xl text-[#422e22]">
        Quick Links
      </h3>

      <div className="flex flex-col gap-4 text-sm text-[#897a6a]">
        {[
          ["Home", "#home"],
          ["About Astrologer", "#about"],
          ["Our Services", "#services"],
          ["Zodiac Signs", "#zodiac"],
          ["Kundli", "#kundli"],
          ["Testimonials", "#testimonials"],
          ["Contact", "#contact"],
        ].map(([label, href]) => (
          <a
            key={label}
            href={href}
            className="transition hover:translate-x-1 hover:text-[#b98235]"
          >
            {label}
          </a>
        ))}
      </div>
    </div>

    {/* SERVICES */}

    <div>
      <h3 className="mb-6 text-xl text-[#422e22]">
        Our Services
      </h3>

      <div className="flex flex-col gap-4 text-sm text-[#897a6a]">
        {[
          "Love & Relationship",
          "Marriage Astrology",
          "Career Guidance",
          "Business Astrology",
          "Kundli Analysis",
          "Kundli Matching",
          "Vastu Consultation",
        ].map((service) => (
          <a
            key={service}
            href="#services"
            className="transition hover:translate-x-1 hover:text-[#b98235]"
          >
            {service}
          </a>
        ))}
      </div>
    </div>

  </div>

  {/* BOTTOM DECORATION */}

  <div className="border-t border-[#eadbc5] px-6 py-6">
    <div className="mx-auto flex max-w-[1300px] flex-col items-center justify-between gap-4 text-center text-xs text-[#897a6a] md:flex-row">

      <p>
        © 2027 Santoshi Krupa Jyotish.
        All Rights Reserved.
      </p>

      <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 md:justify-end">
        <a href="#contact" className="hover:text-[#b98235]">
          Privacy Policy
        </a>

        <a href="#contact" className="hover:text-[#b98235]">
          Terms & Conditions
        </a>
      </div>

    </div>
  </div>

</footer>

    </main>
  );
}
