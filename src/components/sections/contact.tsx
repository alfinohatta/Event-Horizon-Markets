'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { z } from 'zod';
import { Mail, Phone, Building, MessageSquareQuote } from 'lucide-react';
import { contactSchema } from '@/lib/schemas';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const { toast } = useToast();
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', message: '' },
  });

  function onSubmit(data: ContactFormValues) {
    console.log(data);
    toast({
      title: 'Message Transmitted Securely',
      description: 'Thank you for your inquiry. Our team has received your message and will engage within 24 business hours.',
    });
    form.reset();
  }

  return (
    <section id="contact" className="w-full py-20 md:py-28 lg:py-36 bg-secondary/70">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-background/80 px-4 py-2 text-sm shadow-[0_4px_12px_rgba(0,0,0,0.1),_inset_0_1px_1px_rgba(255,255,255,0.15)] backdrop-blur-sm">
            Connect With Us
          </div>
          <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl text-shadow-[0_2px_10px_rgba(var(--primary-rgb),0.3)]">Establish a Connection</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            For institutional inquiries, API integration, media requests, or complex queries, please use the secure form below. We are committed to providing timely and substantive responses to all good-faith communications. Your information is treated with the utmost confidentiality.
          </p>
        </div>
        <div className="mx-auto max-w-6xl py-12 grid lg:grid-cols-2 gap-12">
          <div className="space-y-8 rounded-2xl bg-background/50 p-8 shadow-2xl border border-white/10 backdrop-blur-lg">
            <h3 className="text-2xl font-bold">Direct Contact Channels</h3>
            <p className="text-muted-foreground">For specific departments, please find the appropriate contact information below. Our general response time is one business day.</p>
            <div className="space-y-6">
                <div className="flex items-center gap-4">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg shadow-[inset_0_2px_4px_rgba(0,0,0,0.06),0_4px_6px_rgba(0,0,0,0.1)]"><Building className="h-6 w-6"/></div>
                    <div>
                        <h4 className="font-semibold">Institutional Sales & Partnerships</h4>
                        <p className="text-muted-foreground">sales@eventhorizon.markets</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg shadow-[inset_0_2px_4px_rgba(0,0,0,0.06),0_4px_6px_rgba(0,0,0,0.1)]"><MessageSquareQuote className="h-6 w-6"/></div>
                    <div>
                        <h4 className="font-semibold">Media & Press Inquiries</h4>
                        <p className="text-muted-foreground">press@eventhorizon.markets</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg shadow-[inset_0_2px_4px_rgba(0,0,0,0.06),0_4px_6px_rgba(0,0,0,0.1)]"><Phone className="h-6 w-6"/></div>
                    <div>
                        <h4 className="font-semibold">Support Hotline</h4>
                        <p className="text-muted-foreground">(800) 555-0199 (Mon-Fri, 9am-5pm EST)</p>
                    </div>
                </div>
            </div>
          </div>
          <div className="rounded-2xl bg-background/50 p-8 shadow-2xl border border-white/10 backdrop-blur-lg [perspective:800px]">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Jane Doe" {...field} className="bg-background/70 border-white/20 focus:bg-background shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)]" />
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
                      <FormLabel>Business Email</FormLabel>
                      <FormControl>
                        <Input placeholder="jane.doe@example.com" {...field} className="bg-background/70 border-white/20 focus:bg-background shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)]" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Message</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Please describe your inquiry in detail." {...field} rows={5} className="bg-background/70 border-white/20 focus:bg-background shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)]" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full bg-accent hover:bg-accent/90 shadow-[0_6px_20px_rgba(var(--accent-rgb),0.3),_inset_0_1px_0_rgba(255,255,255,0.15)] hover:shadow-[0_8px_25px_rgba(var(--accent-rgb),0.4)] transform hover:scale-105 transition-all duration-300">Submit Inquiry</Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}