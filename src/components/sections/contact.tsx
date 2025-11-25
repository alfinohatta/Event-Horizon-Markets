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
      title: 'Message Received!',
      description: 'Thank you for your inquiry. Our team will review your message and respond within 24 business hours.',
    });
    form.reset();
  }

  return (
    <section id="contact" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-background px-3 py-1 text-sm">Connect With Us</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Let's Start a Conversation</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            For institutional inquiries, API access, media requests, or general questions, please use the form below. We are committed to providing timely and thorough responses.
          </p>
        </div>
        <div className="mx-auto max-w-6xl py-12 grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <h3 className="text-2xl font-bold">Direct Contact Channels</h3>
            <p className="text-muted-foreground">For specific departments, please find the appropriate contact information below. Our general response time is one business day.</p>
            <div className="space-y-4">
                <div className="flex items-center gap-4">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg"><Building className="h-6 w-6"/></div>
                    <div>
                        <h4 className="font-semibold">Institutional Sales & Partnerships</h4>
                        <p className="text-muted-foreground">sales@eventhorizon.markets</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg"><MessageSquareQuote className="h-6 w-6"/></div>
                    <div>
                        <h4 className="font-semibold">Media & Press Inquiries</h4>
                        <p className="text-muted-foreground">press@eventhorizon.markets</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg"><Phone className="h-6 w-6"/></div>
                    <div>
                        <h4 className="font-semibold">Support Hotline</h4>
                        <p className="text-muted-foreground">(800) 555-0199 (Mon-Fri, 9am-5pm EST)</p>
                    </div>
                </div>
            </div>
          </div>
          <div>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Jane Doe" {...field} />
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
                        <Input placeholder="jane.doe@example.com" {...field} />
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
                        <Textarea placeholder="Please describe your inquiry in detail." {...field} rows={5} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full bg-accent hover:bg-accent/90">Submit Inquiry</Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}
