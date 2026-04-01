import { Layout } from "@/components/layout/layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

const services = [
  {
    id: "occupational-therapy",
    title: "Occupational Therapy",
    desc: "Helping children develop fine motor skills, eye-hand coordination, and daily living skills to foster independence and confidence.",
    color: "bg-blue-50 text-blue-700",
    borderColor: "border-blue-200",
    img: "/images/occupational-therapy.png"
  },
  {
    id: "sensory-integration",
    title: "Sensory Integration (SI) Therapy",
    desc: "A specialized approach to help children process, organize, and respond appropriately to sensory information from their environment.",
    color: "bg-purple-50 text-purple-700",
    borderColor: "border-purple-200",
    img: "/images/sensory-integration.png"
  },
  {
    id: "speech-therapy",
    title: "Speech Therapy",
    desc: "Improving expressive and receptive language, articulation, and pragmatic communication skills for better daily interaction.",
    color: "bg-green-50 text-green-700",
    borderColor: "border-green-200",
    img: "/images/speech-therapy.png"
  },
  {
    id: "special-education",
    title: "Special Education Therapy",
    desc: "Personalized academic support adapting teaching methods to meet the unique learning needs of each child, helping them thrive in school.",
    color: "bg-emerald-50 text-emerald-700",
    borderColor: "border-emerald-200",
    img: "/images/special-education.png"
  },
  {
    id: "school-readiness",
    title: "School Readiness Program & Handwriting Training",
    desc: "Preparing young children with the pre-academic, social, and emotional skills needed for a smooth school transition, plus handwriting interventions.",
    color: "bg-amber-50 text-amber-700",
    borderColor: "border-amber-200",
    img: "/images/school-readiness.png"
  },
  {
    id: "neurodevelopmental",
    title: "Neurodevelopmental Therapy (NDT)",
    desc: "Specialized treatment techniques for children with neurological conditions like Autism, Cerebral Palsy, and ADHD to improve movement and function.",
    color: "bg-indigo-50 text-indigo-700",
    borderColor: "border-indigo-200",
    img: "/images/neurodevelopmental.png"
  },
  {
    id: "counseling",
    title: "Counselling and Behavioural Therapy",
    desc: "Supporting children with emotional regulation, anxiety, and behavior modification through positive reinforcement in a safe, caring environment.",
    color: "bg-rose-50 text-rose-700",
    borderColor: "border-rose-200",
    img: "/images/counselling.png"
  },
  {
    id: "dance-movement",
    title: "Dance and Movement Therapy (DMT)",
    desc: "Using the psychotherapeutic power of movement to promote emotional, social, cognitive, and physical integration in a joyful, expressive setting.",
    color: "bg-pink-50 text-pink-700",
    borderColor: "border-pink-200",
    img: "/images/dance-therapy.png"
  }
];

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function Services() {
  return (
    <Layout>
      {/* Header */}
      <div className="bg-primary py-14 md:py-20 border-b border-border">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary-foreground mb-6"
          >
            Our Specialized Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-primary-foreground/80"
          >
            A comprehensive suite of evidence-based therapies tailored to your child's unique developmental journey.
          </motion.p>
        </div>
      </div>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8">
            {services.map((service, idx) => (
              <motion.div
                key={service.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: (idx % 4) * 0.08 }}
                className={`bg-card rounded-3xl overflow-hidden border ${service.borderColor} shadow-sm hover:shadow-xl transition-all flex flex-col group`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className={`inline-flex px-3 py-1 rounded-full text-xs font-bold mb-3 w-fit ${service.color}`}>
                    Therapy
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2 leading-snug group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                    {service.desc}
                  </p>
                  <div className="mt-6 pt-4 border-t border-border/50">
                    <Link href={`/book?service=${encodeURIComponent(service.title)}`}>
                      <Button variant="ghost" className="w-full justify-between hover:bg-primary hover:text-primary-foreground text-sm px-3">
                        Book this service
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/50 border-t border-border text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold text-foreground mb-6">Not sure which therapy is right?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Every child's journey is different. Schedule a general consultation, and our experts will assess your child's needs and recommend a personalized care plan.
          </p>
          <Link href="/book">
            <Button size="lg" className="rounded-full px-8 shadow-md">
              Book a Consultation
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
