import { Layout } from "@/components/layout/layout";
import { motion } from "framer-motion";
import { Heart, Target, Lightbulb, Users, Star, Sun, Award, BookOpen } from "lucide-react";

export default function About() {
  return (
    <Layout>
      {/* Header */}
      <div className="bg-muted/30 py-14 md:py-20 border-b border-border">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground mb-6"
          >
            About <span className="text-primary">CarePath Rehab</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground"
          >
            A dedicated center for child development, fostering growth, independence, and joy in every step.
          </motion.p>
        </div>
      </div>

      {/* Founder Section */}
      <section className="py-14 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center max-w-6xl mx-auto">

            {/* Founder Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative order-2 lg:order-1"
            >
              <div className="rounded-[2rem] overflow-hidden shadow-2xl border-4 border-primary/20">
                <img
                  src="/images/gallery/services-banner.png"
                  alt="CarePath Child Development Center"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              <div className="absolute -bottom-4 right-3 sm:-bottom-5 sm:-right-5 bg-primary text-primary-foreground px-4 py-2 sm:px-5 sm:py-3 rounded-2xl shadow-xl text-xs sm:text-sm font-bold flex items-center gap-2">
                <Heart className="w-4 h-4 fill-current" />
                Founder & Director
              </div>
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-5 order-1 lg:order-2"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary font-semibold text-sm">
                <Award className="w-4 h-4" />
                Meet Our Founder
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                The Heart Behind <span className="text-primary">CarePath</span>
              </h2>
              <div className="w-20 h-1.5 bg-secondary rounded-full" />
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  The founder of CarePath Child Development Center built this institution from a deep personal mission — to ensure every child in Gurugram has access to the best possible developmental care, close to home.
                </p>
                <p>
                  With years of hands-on expertise in pediatric rehabilitation, she designed a center where multiple therapies work together under one roof — eliminating the stress of scattered appointments and creating a unified, child-centered journey.
                </p>
                <p>
                  Her approach is simple: treat every child as a unique individual with limitless potential, and support families every step of the way.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-2">
                {[
                  { icon: <Award className="w-5 h-5 text-primary" />, label: "Expert-Led Care" },
                  { icon: <Heart className="w-5 h-5 text-secondary" />, label: "Child-First Approach" },
                  { icon: <BookOpen className="w-5 h-5 text-primary" />, label: "Evidence-Based Methods" },
                  { icon: <Users className="w-5 h-5 text-secondary" />, label: "500+ Families Helped" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 bg-muted/40 rounded-2xl px-4 py-3">
                    {item.icon}
                    <span className="text-sm font-semibold text-foreground">{item.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Story</h2>
              <div className="w-20 h-1.5 bg-secondary rounded-full"></div>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  CarePath Child Development Center was founded in Gurugram with a singular vision: to create a holistic, state-of-the-art facility where children with developmental challenges can receive comprehensive, compassionate care under one roof.
                </p>
                <p>
                  We recognized that navigating various therapies—occupational, speech, behavioral—often meant stressful travel and disjointed care for families. We built this center to be a sanctuary. A place where diverse specialists collaborate directly to create unified, effective treatment plans.
                </p>
                <p>
                  Today, we are proud to be one of India's premier child development centers, bringing smiles, milestones, and relief to hundreds of families.
                </p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-xl"
            >
              <img src="/images/team.png" alt="Our team" className="object-cover w-full h-full" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-border text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                To empower children with developmental challenges by providing expert, evidence-based therapies in a warm, family-centered environment, enabling them to achieve their highest potential and lead fulfilling lives.
              </p>
            </div>
            
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-border text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-secondary">
                <Lightbulb className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                To be the most trusted and comprehensive child development center in India, recognized for our innovative holistic approaches, compassionate care, and profound positive impact on families' lives.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-16">Our Core Values</h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Heart className="w-8 h-8 text-rose-500" />,
                title: "Compassion",
                desc: "We approach every child with deep empathy, patience, and love, creating a safe emotional space."
              },
              {
                icon: <Users className="w-8 h-8 text-blue-500" />,
                title: "Collaboration",
                desc: "We work as a united team alongside parents to ensure consistent progress and support."
              },
              {
                icon: <Star className="w-8 h-8 text-amber-500" />,
                title: "Excellence",
                desc: "We are committed to the highest standards of professional practice and continuous learning."
              },
              {
                icon: <Sun className="w-8 h-8 text-green-500" />,
                title: "Joyfulness",
                desc: "We believe therapy should be engaging. We celebrate every milestone, no matter how small."
              }
            ].map((val, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 rounded-2xl bg-muted/40 hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-border"
              >
                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6">
                  {val.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{val.title}</h3>
                <p className="text-muted-foreground">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
