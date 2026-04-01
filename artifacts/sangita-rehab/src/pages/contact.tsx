import { useState } from "react";
import { Layout } from "@/components/layout/layout";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const { toast } = useToast();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = (_data: ContactFormValues) => {
    toast({
      title: "Message Sent!",
      description: "We've received your message and will get back to you shortly.",
    });
    form.reset();
  };

  return (
    <Layout>
      <div className="bg-muted/30 py-16 border-b border-border">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-foreground mb-6"
          >
            Contact <span className="text-primary">Us</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            We're here to answer your questions, address your concerns, and welcome you to our family.
          </motion.p>
        </div>
      </div>

      <section className="py-12 md:py-20 bg-background relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-8">
            
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-primary text-primary-foreground p-8 rounded-3xl shadow-xl h-full relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
                
                <h2 className="text-2xl font-bold mb-8 relative z-10">Get in Touch</h2>
                
                <div className="space-y-8 relative z-10">
                  <div className="flex items-start gap-4">
                    <div className="bg-white/20 p-3 rounded-xl shrink-0">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white/90 mb-1">Visit Us</h3>
                      <p className="text-white/80 leading-relaxed">
                        CarePath Child Development Center<br/>
                        45, Wellness Road, Sector 14<br/>
                        Gurugram, Haryana 122001<br/>
                        India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-white/20 p-3 rounded-xl shrink-0">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white/90 mb-1">Call Us</h3>
                      <p className="text-white/80">+91 98765 11001</p>
                      <p className="text-white/80">+91 98765 22002</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-white/20 p-3 rounded-xl shrink-0">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white/90 mb-1">Email Us</h3>
                      <p className="text-white/80">hello@carepathrehab.com</p>
                      <p className="text-white/80">support@carepathrehab.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-white/20 p-3 rounded-xl shrink-0">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white/90 mb-1">Hours</h3>
                      <p className="text-white/80">Monday - Saturday: 9:00 AM – 6:00 PM</p>
                      <p className="text-white/80">Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-card p-8 md:p-10 rounded-3xl shadow-sm border border-border">
                <h2 className="text-3xl font-bold text-foreground mb-2">Send a Message</h2>
                <p className="text-muted-foreground mb-8">Fill out the form below and our team will get back to you within 24 hours.</p>
                
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name *</FormLabel>
                            <FormControl>
                              <Input placeholder="John Doe" className="h-12 bg-muted/50" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address *</FormLabel>
                            <FormControl>
                              <Input placeholder="john@example.com" type="email" className="h-12 bg-muted/50" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                              <Input placeholder="+91 98765 43210" className="h-12 bg-muted/50" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="subject"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Subject</FormLabel>
                            <FormControl>
                              <Input placeholder="How can we help?" className="h-12 bg-muted/50" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message *</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Tell us about your inquiry..." 
                              className="min-h-[150px] resize-none bg-muted/50" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full h-14 rounded-xl text-lg shadow-md"
                      data-testid="button-submit-contact"
                    >
                      Send Message
                      <Send className="ml-2 w-5 h-5" />
                    </Button>
                  </form>
                </Form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-muted/30 border-t border-border">
        <div className="container mx-auto px-4 md:px-6 py-16">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
              <MapPin className="w-4 h-4" />
              Find Us
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">We're Located in Gurugram</h2>
            <p className="text-muted-foreground">
              45, Wellness Road, Sector 14, Gurugram, Haryana 122001
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-xl border border-border h-[450px]">
            <iframe
              title="CarePath Child Development Center Location"
              src="https://maps.google.com/maps?q=CarePath+Child+Development+Center+Sector+14+Gurugram+Haryana&output=embed&z=16"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="mt-6 text-center">
            <a
              href="https://maps.google.com/maps?q=Sector+14+Gurugram+Haryana+122001"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" className="rounded-full gap-2 border-2">
                <MapPin className="w-4 h-4 text-primary" />
                Open in Google Maps
              </Button>
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
