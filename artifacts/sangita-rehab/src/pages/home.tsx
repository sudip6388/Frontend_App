import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Layout } from "@/components/layout/layout";
import { Button } from "@/components/ui/button";
import {
  Heart,
  Brain,
  Sun,
  Star,
  ArrowRight,
  CheckCircle2,
  PhoneCall,
  Calendar,
  Users,
  Award,
  TrendingUp,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn
} from "lucide-react";
import { cn } from "@/lib/utils";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);
  return <span ref={ref}>{count}{suffix}</span>;
}

const galleryImages = [
  { src: "/images/gallery/therapy-ot.jpg", alt: "Occupational Therapy session", caption: "Occupational Therapy" },
  { src: "/images/gallery/therapy-speach.jpg", alt: "Speech Therapy session", caption: "Speech Therapy" },
  { src: "/images/gallery/therapy-sensory.jpg", alt: "Sensory Integration session", caption: "Sensory Integration" },
  { src: "/images/gallery/services-banner.jpg", alt: "Child therapy activities", caption: "Therapy Activities" },
  { src: "/images/dance-therapy.png", alt: "Dance and Movement Therapy", caption: "Dance Therapy" },
  { src: "/images/play-therapy.png", alt: "Play and Social Skills", caption: "Play & Social Skills" },
];

function GalleryLightbox({ images }: { images: typeof galleryImages }) {
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);

  const prev = () => setIdx(i => (i - 1 + images.length) % images.length);
  const next = () => setIdx(i => (i + 1) % images.length);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open]);

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="relative group overflow-hidden rounded-2xl aspect-square cursor-pointer shadow-md"
            onClick={() => { setIdx(i); setOpen(true); }}
            data-testid={`gallery-image-${i}`}
          >
            <img src={img.src} alt={img.alt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center">
              <ZoomIn className="w-10 h-10 text-white mb-2" />
              <span className="text-white font-semibold text-sm px-2 text-center">{img.caption}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
          data-testid="lightbox-overlay"
        >
          <button
            className="absolute top-4 right-4 text-white p-2 rounded-full hover:bg-white/20 transition-colors"
            onClick={() => setOpen(false)}
            data-testid="lightbox-close"
          >
            <X className="w-8 h-8" />
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white p-2 rounded-full hover:bg-white/20 transition-colors"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            data-testid="lightbox-prev"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white p-2 rounded-full hover:bg-white/20 transition-colors"
            onClick={(e) => { e.stopPropagation(); next(); }}
            data-testid="lightbox-next"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
          <div onClick={(e) => e.stopPropagation()} className="max-w-4xl w-full">
            <img
              src={images[idx].src}
              alt={images[idx].alt}
              className="w-full max-h-[80vh] object-contain rounded-xl"
            />
            <p className="text-white text-center mt-4 font-semibold text-lg">{images[idx].caption}</p>
            <div className="flex justify-center gap-2 mt-4">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  className={cn("w-2.5 h-2.5 rounded-full transition-all", i === idx ? "bg-white scale-125" : "bg-white/40")}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

const testimonials = [
  {
    review: "Best Pediatric Therapy Center in Gurugram. Amazing service — all are very polite and sincere. My child has been with them for over 2 years. I have seen a lot of change in my child's behavior: his hyper level has come down, his patience has improved. All of this is possible due to the hard work done by the team. Highly recommended!",
    name: "Sadananda Sahoo",
    role: "Parent, Gurugram"
  },
  {
    review: "My child has ADHD. I took therapy sessions at CarePath Child Development Center. After 6 months I found significant improvement in my child's attention, communication, and behavior. I strongly recommend this center for children who need speech and developmental therapy.",
    name: "Sabit Pradhan",
    role: "Parent of child with ADHD"
  },
  {
    review: "My nephew, who is on the autism spectrum, started therapy at CarePath Child Development Centre. The changes we have seen in such a short time — improved communication and reduced demand — have been truly encouraging. I strongly recommend this centre to parents seeking effective speech and developmental therapy.",
    name: "Diana Sahoo",
    role: "Aunt of child on autism spectrum"
  },
  {
    review: "Earlier, my child could not remember anything. After taking therapy at CarePath Child Development Centre, my child is very active and cheerful and follows everything. I am very happy with the progress and highly recommend this centre.",
    name: "Santosh Das",
    role: "Parent, Gurugram"
  },
  {
    review: "I brought my child to CarePath Child Development Center for speech therapy and I am really happy with the progress we have seen. The therapist is very professional, caring and passionate about her work. She connects well with children and makes the sessions both effective and engaging.",
    name: "Santosh Ray",
    role: "Parent, speech therapy"
  },
  {
    review: "We highly recommend CarePath for their compassionate and effective approach to child development.",
    name: "Pradeep Behera",
    role: "Parent, Gurugram"
  },
  {
    review: "So grateful for the team at CarePath Child Development Center. Highly recommended for anyone looking for genuine, effective occupational therapy.",
    name: "Mamatamanjari Sahoo",
    role: "Parent, occupational therapy"
  },
  {
    review: "I cannot thank the team at CarePath Child Development Center enough for the amazing care and support they provided to my child. From the moment we walked in, we felt welcomed, understood, and supported. The therapists are incredibly skilled, patient, and truly passionate about what they do.",
    name: "Ranjita Sahoo",
    role: "Parent, Gurugram"
  }
];

function usePerPage() {
  const [perPage, setPerPage] = useState(1);
  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 1024) setPerPage(3);
      else if (window.innerWidth >= 640) setPerPage(2);
      else setPerPage(1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return perPage;
}

function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const perPage = usePerPage();
  const total = testimonials.length;
  const pages = Math.ceil(total / perPage);

  useEffect(() => { setCurrent(0); }, [perPage]);

  const go = (dir: number) => {
    setDirection(dir);
    setCurrent(prev => (prev + dir + pages) % pages);
  };

  const startIdx = current * perPage;
  const visible = testimonials.slice(startIdx, startIdx + perPage);

  return (
    <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent" />
      <div className="container mx-auto px-4 md:px-6 relative z-10">

        <div className="text-center mb-14 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">What Parents Say About Us</h2>
          <p className="text-primary-foreground/80 text-lg leading-relaxed">
            Real words from real families — parents who trusted us and witnessed the transformation.
          </p>
        </div>

        {/* Cards */}
        <div className="relative max-w-6xl mx-auto">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: direction > 0 ? 60 : -60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className={`grid gap-6 ${perPage === 3 ? "grid-cols-3" : perPage === 2 ? "grid-cols-2" : "grid-cols-1"}`}
          >
            {visible.map((t, i) => (
              <div key={i} className="bg-white text-foreground rounded-[2rem] p-7 shadow-2xl relative flex flex-col">
                <div className="absolute -top-3 -right-3 text-6xl text-primary/10 font-serif leading-none select-none">"</div>
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} className="w-4 h-4 fill-current text-amber-400" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed italic flex-1 mb-5 text-sm">"{t.review}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                  <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <Heart className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">{t.name}</p>
                    <p className="text-muted-foreground text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Prev / Next */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={() => go(-1)}
              className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {Array.from({ length: pages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                  className={`h-2.5 rounded-full transition-all ${i === current ? "w-8 bg-secondary" : "w-2.5 bg-white/40"}`}
                />
              ))}
            </div>

            <button
              onClick={() => go(1)}
              className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Trust bullets */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto mt-16">
          {[
            "Personalized assessment and therapy plans",
            "Play-based, child-friendly environment",
            "Continuous progress monitoring and feedback",
            "Supportive community for parents"
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 bg-white/10 rounded-2xl px-5 py-4">
              <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
              <span className="text-sm font-medium">{item}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background pt-16 pb-24 lg:pt-24 lg:pb-32">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-10%] right-[-5%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] rounded-full bg-secondary/10 blur-3xl" />
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-2xl">
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/20 text-secondary-foreground font-semibold text-sm mb-6">
                <Star className="w-4 h-4 text-secondary fill-current" />
                <span>Nurturing Potential, Inspiring Growth</span>
              </motion.div>

              <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight mb-6">
                A warm sanctuary for your child's <span className="text-primary">development</span>.
              </motion.h1>

              <motion.p variants={fadeInUp} className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
                CarePath provides holistic, compassionate, expert-led therapy to help children overcome developmental challenges and thrive in their daily lives.
              </motion.p>

              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row flex-wrap gap-4">
                <Link href="/book" data-testid="button-hero-book" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto rounded-full h-14 px-8 text-base shadow-lg shadow-primary/20 hover:shadow-xl hover:-translate-y-0.5 transition-all">
                    Book an Appointment
                  </Button>
                </Link>
                <Link href="/services" data-testid="button-hero-services" className="w-full sm:w-auto">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full h-14 px-8 text-base hover:bg-primary/5 border-2">
                    Explore Services
                  </Button>
                </Link>
              </motion.div>

              <motion.div variants={fadeInUp} className="mt-10 flex items-center gap-4 text-sm font-medium text-foreground/80">
                <div className="flex gap-1">
                  {[1,2,3,4,5].map(s => <Star key={s} className="w-5 h-5 text-amber-400 fill-current" />)}
                </div>
                <p>Trusted by <span className="text-primary font-bold">500+</span> families across India</p>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl relative">
                <img
                  src="/images/gallery/services-banner.png"
                  alt="Children in therapy at CarePath Child Development Center"
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 border-4 border-white/20 rounded-[2rem] z-10 pointer-events-none" />
              </div>

              <div className="absolute -bottom-6 left-4 sm:-left-6 md:-left-10 bg-white p-3 sm:p-4 rounded-2xl shadow-xl flex items-center gap-3 sm:gap-4 z-20 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
                <div className="bg-accent/15 p-3 rounded-full">
                  <Heart className="w-8 h-8 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-semibold">Expert Care</p>
                  <p className="text-lg font-bold text-foreground">Holistic Approach</p>
                </div>
              </div>

              <div className="absolute -top-4 right-4 sm:-right-4 bg-primary text-primary-foreground p-2 sm:p-3 rounded-2xl shadow-xl z-20 animate-in fade-in duration-1000 delay-700">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  <span className="font-bold text-sm">Best Therapy Center</span>
                </div>
                <p className="text-xs text-primary-foreground/80">Gurugram, Haryana</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[
              { icon: <Users className="w-8 h-8 mx-auto mb-2 text-secondary" />, value: 500, suffix: "+", label: "Children Helped" },
              { icon: <Award className="w-8 h-8 mx-auto mb-2 text-secondary" />, value: 12, suffix: "+", label: "Specialized Therapies" },
              { icon: <TrendingUp className="w-8 h-8 mx-auto mb-2 text-secondary" />, value: 95, suffix: "%", label: "Parent Satisfaction" },
              { icon: <Heart className="w-8 h-8 mx-auto mb-2 text-secondary fill-current" />, value: 8, suffix: "+", label: "Years of Excellence" },
            ].map((stat, i) => (
              <motion.div key={i} variants={fadeInUp}>
                {stat.icon}
                <div className="text-4xl md:text-5xl font-extrabold mb-1">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-primary-foreground/80 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Why Choose CarePath?</h2>
            <p className="text-lg text-muted-foreground">
              We believe every child is unique and capable of extraordinary things. Our center is designed to feel less like a clinic and more like a place of discovery and joy.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <Brain className="w-8 h-8 text-primary" />, title: "Expert Therapists", desc: "Highly qualified professionals specializing in diverse pediatric developmental needs.", color: "bg-primary/10" },
              { icon: <Sun className="w-8 h-8 text-secondary" />, title: "Child-Centered", desc: "Therapy through play, keeping children engaged, happy, and motivated to learn.", color: "bg-secondary/10" },
              { icon: <Heart className="w-8 h-8 text-accent" />, title: "Family Involvement", desc: "We partner with parents, providing guidance to continue progress at home.", color: "bg-accent/10" }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="bg-card border border-border p-8 rounded-3xl shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
              >
                <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mb-6", feature.color)}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Real Photos Gallery */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-14"
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Inside CarePath
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A glimpse into our warm, colorful, and child-friendly therapy spaces. Click any photo to explore.
            </motion.p>
          </motion.div>

          <GalleryLightbox images={galleryImages} />

          <div className="text-center mt-10">
            <a
              href="https://www.facebook.com/carepathrehab/photos"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-facebook-more-photos"
            >
              <Button variant="outline" className="rounded-full border-2 gap-2">
                See More Photos on Facebook
                <ArrowRight className="w-4 h-4" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Specialized Services</h2>
              <p className="text-lg text-muted-foreground">Comprehensive care tailored to your child's developmental journey.</p>
            </div>
            <Link href="/services">
              <Button variant="ghost" className="rounded-full group">
                View All 8 Services
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Occupational Therapy", desc: "Fine motor skills, eye-hand coordination, and daily independence.", img: "/images/occupational-therapy.png" },
              { title: "Sensory Integration (SI) Therapy", desc: "Helping children process and respond to sensory information effectively.", img: "/images/sensory-integration.png" },
              { title: "Speech Therapy", desc: "Communication, expressive language, and articulation for better expression.", img: "/images/speech-therapy.png" },
              { title: "Special Education Therapy", desc: "Personalized academic support adapted to each child's unique learning needs.", img: "/images/special-education.png" },
              { title: "School Readiness & Handwriting", desc: "Pre-academic and social skills for a smooth school transition, plus handwriting training.", img: "/images/school-readiness.png" },
              { title: "Neurodevelopmental Therapy (NDT)", desc: "Specialized techniques for Autism, Cerebral Palsy, ADHD, and neurological conditions.", img: "/images/neurodevelopmental.png" },
              { title: "Counselling & Behavioural Therapy", desc: "Emotional regulation, anxiety management, and positive behavior support.", img: "/images/counselling.png" },
              { title: "Dance & Movement Therapy (DMT)", desc: "Movement as therapy for emotional, social, cognitive, and physical growth.", img: "/images/dance-therapy.png" }
            ].map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (idx % 4) * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-border group hover:shadow-lg transition-all"
                data-testid={`service-card-${idx}`}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold mb-2 group-hover:text-primary transition-colors leading-snug">{service.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{service.desc}</p>
                  <Link href="/services" className="inline-flex items-center text-primary font-semibold text-xs hover:underline">
                    Learn more <ArrowRight className="ml-1 w-3 h-3" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Real Moments Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-14"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
              <Heart className="w-4 h-4 fill-current" />
              <span>Real Stories, Real Impact</span>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Life at CarePath
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Every session is a step forward. Here's a glimpse of the real work happening inside our center every day.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                img: "/images/posts/post-1.png",
                tag: "Group Therapy",
                title: "Empowering Every Child",
                desc: "Nurture your child's full potential with personalized speech therapy, occupational therapy, special education, and more — all designed to support unique growth and development.",
                color: "bg-primary"
              },
              {
                img: "/images/posts/post-2.png",
                tag: "Sensory Processing",
                title: "Sensory Processing Disorder is Real",
                desc: "A meltdown is not a tantrum. SPD can trigger overwhelming reactions. Every child's experience is unique — what they need most is patience, understanding, and support.",
                color: "bg-secondary"
              },
              {
                img: "/images/posts/post-3.png",
                tag: "Full Potential",
                title: "Unlock Your Child's Full Potential",
                desc: "Expert speech therapy, occupational therapy, handwriting training, sensory integration, oral placement therapy, and dance & movement therapy — all under one roof.",
                color: "bg-primary"
              },
              {
                img: "/images/posts/post-4.png",
                tag: "Autism Support",
                title: "Autism: Strength in Every Step",
                desc: "Tailored therapies like sensory integration and occupational support help ASD kids conquer milestones. Every small victory builds big futures.",
                color: "bg-secondary"
              },
              {
                img: "/images/posts/post-5.png",
                tag: "Autism",
                title: "Unlocking Autism Superpowers",
                desc: "Dance movement therapy, oral placement, and handwriting training build confidence and independence. Watch them grow with compassionate experts.",
                color: "bg-primary"
              },
              {
                img: "/images/posts/post-6.png",
                tag: "ASD",
                title: "Unlocking Autism Potential",
                desc: "Every child on the autism spectrum deserves to shine. With expert therapies like speech therapy, occupational therapy, sensory integration, and ABA, kids thrive.",
                color: "bg-secondary"
              },
            ].map((post, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (idx % 3) * 0.12 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-border group hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={post.img}
                    alt={post.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className={`absolute top-3 left-3 ${post.color} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                    {post.tag}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                    {post.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <a
              href="https://www.instagram.com/carepathrehab"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" className="rounded-full border-2 gap-2 px-8">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-12.881z"/></svg>
                See More on Instagram @carepathrehab
                <ArrowRight className="w-4 h-4" />
              </Button>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Facebook Social Feed Section */}
      <section className="py-24 bg-muted/20">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-14"
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Follow Our Journey
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Stay connected with our latest updates, success stories, and therapy moments on social media.
            </motion.p>
          </motion.div>

          <div className="flex justify-center">
            {/* Social Media Links + Logo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row gap-6 max-w-[860px] w-full"
            >
              <div className="bg-white rounded-3xl shadow-md border border-border p-8 text-center flex-1">
                <img
                  src="/images/gallery/carepath-logo.png"
                  alt="CarePath Child Development Center"
                  className="w-28 h-28 rounded-full mx-auto mb-4 object-cover border-4 border-primary/20 shadow-lg"
                />
                <h3 className="text-xl font-bold text-foreground mb-2">CarePath Child Development Center</h3>
                <p className="text-muted-foreground text-sm mb-4">A multidisciplinary rehab & child development clinic in Gurugram</p>
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-6">
                  <Users className="w-4 h-4 text-primary" />
                  <span><strong className="text-foreground">3,900+</strong> Facebook followers</span>
                </div>
                <a
                  href="https://www.facebook.com/carepathrehab"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-facebook-page"
                >
                  <Button className="w-full rounded-full bg-[#1877F2] hover:bg-[#166FE5] text-white gap-2">
                    <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                    Follow on Facebook
                  </Button>
                </a>
              </div>

              <div className="bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-3xl p-1 flex-1">
                <div className="bg-white rounded-[1.4rem] p-6 text-center ml-[0px] mr-[0px] mt-[100px] mb-[100px]">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                  </div>
                  <h4 className="font-bold text-foreground mb-2">Follow on Instagram</h4>
                  <p className="text-sm text-muted-foreground mb-4">See therapy moments and milestones on our Instagram feed</p>
                  <a
                    href="https://www.instagram.com/carepathrehab"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="link-instagram"
                  >
                    <Button variant="outline" className="rounded-full w-full border-2 border-pink-400 text-pink-500 hover:bg-pink-50">
                      @carepathrehab
                    </Button>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust / Testimonials Carousel Section */}
      <TestimonialsSection />

      {/* CTA Section */}
      <section className="py-24 bg-white text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-secondary/10 text-secondary mb-8">
            <Calendar className="w-10 h-10" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Ready to take the first step?</h2>
          <p className="text-xl text-muted-foreground mb-10">
            Schedule a general consultation to discuss your child's needs and how we can help them achieve their milestones.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/book" data-testid="button-cta-book">
              <Button size="lg" className="rounded-full h-14 px-10 text-lg w-full sm:w-auto shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                Book an Assessment
              </Button>
            </Link>
            <a href="tel:+919876511001" data-testid="button-cta-call">
              <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-lg w-full sm:w-auto border-2 flex items-center gap-2">
                <PhoneCall className="w-5 h-5" />
                Call Us: +91 98765 11001
              </Button>
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
