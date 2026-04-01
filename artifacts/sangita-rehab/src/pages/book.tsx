import { useEffect } from "react";
import { Layout } from "@/components/layout/layout";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Calendar, CheckCircle2 } from "lucide-react";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const servicesArray = [
  "General Consultation",
  "Speech Therapy",
  "Occupational Therapy",
  "Special Education",
  "Sensory Integration Therapy",
  "Behavioral Therapy",
  "School Readiness Program",
  "Neuro-developmental Therapy",
  "Dance & Movement Therapy",
];

const appointmentSchema = z.object({
  fullName: z.string().min(2, "Parent/Guardian name must be at least 2 characters"),
  mobileNumber: z.string().min(10, "Please enter a valid mobile number"),
  email: z.string().email("Please enter a valid email address").optional().or(z.literal("")),
  preferredDate: z.string().min(1, "Please select a date"),
  preferredTime: z.string().optional(),
  service: z.enum([servicesArray[0], ...servicesArray.slice(1)] as [string, ...string[]]),
  message: z.string().optional(),
});

type AppointmentFormValues = z.infer<typeof appointmentSchema>;

export default function Book() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  // Try to pre-select service from URL query param
  const searchParams = new URLSearchParams(window.location.search);
  const serviceParam = searchParams.get("service");

  const defaultService = (serviceParam && servicesArray.includes(serviceParam))
    ? serviceParam
    : servicesArray[0];

  const form = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      fullName: "",
      mobileNumber: "",
      email: "",
      preferredDate: "",
      preferredTime: "",
      service: defaultService,
      message: "",
    },
  });

  const sendWhatsAppNotification = (data: AppointmentFormValues) => {
    const message = [
      `🏥 *New Appointment Request – CarePath Child Development Center*`,
      ``,
      `👤 *Name:* ${data.fullName}`,
      `📱 *Mobile:* ${data.mobileNumber}`,
      data.email ? `📧 *Email:* ${data.email}` : null,
      `🩺 *Service:* ${data.service}`,
      `📅 *Preferred Date:* ${data.preferredDate}`,
      data.preferredTime ? `⏰ *Preferred Time:* ${data.preferredTime}` : null,
      data.message ? `📝 *Notes:* ${data.message}` : null,
      ``,
      `Please confirm the appointment with the client.`
    ]
      .filter(Boolean)
      .join("\n");

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/919876511001?text=${encodedMessage}`, "_blank");
  };

  const onSubmit = (data: AppointmentFormValues) => {
    sendWhatsAppNotification(data);
    toast({
      title: "Appointment Requested!",
      description: "We will contact you shortly to confirm the exact date and time.",
    });
    setLocation("/");
  };

  return (
    <Layout>
      <div className="bg-secondary/10 py-16 border-b border-border">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-foreground mb-6"
          >
            Book an <span className="text-secondary">Appointment</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            Take the first step towards unlocking your child's full potential. Fill out the form below to request a session.
          </motion.p>
        </div>
      </div>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="bg-card rounded-3xl shadow-xl border border-border overflow-hidden">
            <div className="grid md:grid-cols-3">
              
              {/* Sidebar Info */}
              <div className="bg-primary text-primary-foreground p-6 md:p-10 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-white to-transparent" />
                <div className="relative z-10">
                  <Calendar className="w-12 h-12 text-secondary mb-6" />
                  <h3 className="text-2xl font-bold mb-4">What happens next?</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                      <span className="text-sm opacity-90">We'll review your request within 24 hours.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                      <span className="text-sm opacity-90">Our coordinator will call to confirm the time.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                      <span className="text-sm opacity-90">Initial consultation lasts about 45 minutes.</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Booking Form */}
              <div className="md:col-span-2 p-6 md:p-10">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    
                    <div className="space-y-4">
                      <h4 className="font-semibold text-lg border-b pb-2">Parent/Guardian Information</h4>
                      
                      <FormField
                        control={form.control}
                        name="fullName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name *</FormLabel>
                            <FormControl>
                              <Input placeholder="Jane Doe" className="bg-muted/30" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid sm:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="mobileNumber"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Mobile Number *</FormLabel>
                              <FormControl>
                                <Input placeholder="+91 98765 43210" className="bg-muted/30" {...field} />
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
                              <FormLabel>Email Address</FormLabel>
                              <FormControl>
                                <Input placeholder="jane@example.com" type="email" className="bg-muted/30" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>

                    <div className="space-y-4 pt-4">
                      <h4 className="font-semibold text-lg border-b pb-2">Appointment Details</h4>
                      
                      <FormField
                        control={form.control}
                        name="service"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Required Service *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="bg-muted/30">
                                  <SelectValue placeholder="Select a service" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {servicesArray.map((service) => (
                                  <SelectItem key={service} value={service}>
                                    {service}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid sm:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="preferredDate"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Preferred Date *</FormLabel>
                              <FormControl>
                                <Input type="date" className="bg-muted/30" min={new Date().toISOString().split('T')[0]} {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="preferredTime"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Preferred Time (Optional)</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="bg-muted/30">
                                    <SelectValue placeholder="Any time" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="morning">Morning (9 AM - 12 PM)</SelectItem>
                                  <SelectItem value="afternoon">Afternoon (12 PM - 3 PM)</SelectItem>
                                  <SelectItem value="evening">Evening (3 PM - 6 PM)</SelectItem>
                                </SelectContent>
                              </Select>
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
                            <FormLabel>Briefly describe the child's needs (Optional)</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Age, specific concerns, prior diagnoses..." 
                                className="resize-none bg-muted/30 h-24" 
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full h-12 text-base shadow-md mt-4"
                      data-testid="button-submit-booking"
                    >
                      Request Appointment
                    </Button>
                    <p className="text-center text-xs text-muted-foreground mt-4">
                      By submitting this form, you agree to our privacy policy. Your information is kept strictly confidential.
                    </p>
                  </form>
                </Form>
              </div>

            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
