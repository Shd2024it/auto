"use client";

import { useEffect, useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageSquare,
  Clock,
  Headphones,
  ArrowUpRight,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";

export default function ContactPage() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const fullText = "Conversation . ";
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    let index = 0;
    let deleting = false;
    let timeout: ReturnType<typeof setTimeout>;

    const animate = () => {
      if (!deleting) {
        index++;
        setTypedText(fullText.slice(0, index));

        if (index === fullText.length) {
          deleting = true;
          timeout = setTimeout(animate, 1500);
          return;
        }
      } else {
        index--;
        setTypedText(fullText.slice(0, index));

        if (index === 0) {
          deleting = false;
          timeout = setTimeout(animate, 500);
          return;
        }
      }

      timeout = setTimeout(animate, deleting ? 70 : 120);
    };

    timeout = setTimeout(animate, 300);

    return () => clearTimeout(timeout);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.subject || !form.message) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);

      // Connect your contact API here.
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to send message");
      }

      toast.success("Message sent successfully!");

      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong",
      );
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      value: "NILESHM6365@GMAIL.COM",
      description: "Send us an email anytime Email.",
    },
    {
      icon: Phone,
      title: "Call Us",
      value: "+91 82000 15381",
      description: "Available during working hours.",
    },
    {
      icon: MapPin,
      title: "Our Location",
      value: "Surat, Gujarat, India",
      description: "India",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-black transition-colors duration-300 dark:bg-black dark:text-white">
      <div className="mx-auto w-full max-w-8xl space-y-10 px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden rounded-3xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-black sm:p-10">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-black/[0.03] blur-3xl dark:bg-white/[0.05]" />

          <div className="absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-black/[0.03] blur-3xl dark:bg-white/[0.05]" />

          <div className="relative max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-black/10 bg-black/[0.04] px-4 py-2 text-xs font-semibold text-black/70 dark:border-white/10 dark:bg-white/[0.06] dark:text-white/70">
              <MessageSquare size={15} />
              Contact Us
            </div>

            <h1 className="whitespace-nowrap text-3xl font-extrabold tracking-tight sm:text-5xl">
              Let's Start a{" "}
              <span className="inline text-black/40 dark:text-white/40">
                {typedText}
                <span className="ml-1 inline-block h-[1em] w-[2px] animate-pulse bg-black align-middle dark:bg-white" />
              </span>
            </h1>

            <p className="mt-4 text-sm leading-7 text-black/60 dark:text-white/60 sm:text-base">
              Have questions, need technical support, or looking for reliable
              assistance? Get in touch with our team for expert guidance,
              business inquiries, and tailored solutions. Send us a message, and
              we'll get back to you as soon as possible.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 text-xs font-medium text-black/60 dark:text-white/60">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} />
                Quick Support
              </span>

              <span className="flex items-center gap-2">
                <Headphones size={15} />
                Customer Assistance
              </span>
            </div>
          </div>
        </section>

        {/* CONTACT INFORMATION */}
        <section>
          <div className="mb-5">
            <h2 className="text-xl font-extrabold">Get in Touch</h2>

            <p className="mt-1 text-sm text-black/50 dark:text-white/50">
              Choose your preferred way to contact us.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {contactInfo.map((item) => {
              const Icon = item.icon;

              return (
                <Card
                  key={item.title}
                  className="group rounded-2xl border border-black/10 bg-white shadow-sm transition-all duration-300 dark:border-white/10 dark:bg-black"
                >
                  <CardContent className="flex items-start gap-4 p-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-black/[0.04] transition-transform duration-300 group-hover:scale-110 dark:border-white/10 dark:bg-white/[0.08]">
                      <Icon size={22} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-bold">{item.title}</h3>

                      <p className="mt-1 break-words text-sm font-semibold">
                        {item.value}
                      </p>

                      <p className="mt-1 text-xs text-black/50 dark:text-white/50 hover:text-blue-500">
                        {item.description}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={16}
                      className="ml-auto shrink-0 text-black/40 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 dark:text-white/40"
                    />
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* CONTACT FORM */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          {/* LEFT INFORMATION */}
          {/* <div className="space-y-5 lg:col-span-2">
            <div>
              <h2 className="text-2xl font-extrabold">
                We'd Love to Hear From You
              </h2>

              <p className="mt-3 text-sm leading-7 text-black/60 dark:text-white/60">
                Whether you need assistance, want to report an issue, or simply
                have feedback, feel free to contact us.
              </p>
            </div>

            <div className="rounded-2xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-black">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black/[0.05] dark:bg-white/[0.08]">
                  <Clock size={20} />
                </div>

                <div>
                  <h3 className="font-bold">Working Hours</h3>

                  <p className="text-xs text-black/50 dark:text-white/50">
                    Monday - Saturday
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm font-semibold">9:00 AM - 6:00 PM</p>
            </div>

            <div className="rounded-2xl border border-black/10 bg-black p-5 text-white dark:border-white/10 dark:bg-white dark:text-black">
              <Headphones size={28} />

              <h3 className="mt-4 text-lg font-bold">
                Need Technical Support?
              </h3>

              <p className="mt-2 text-sm text-white/60 dark:text-black/60">
                Our support team is ready to help you with technical questions
                and troubleshooting.
              </p>
            </div>
          </div> */}

          {/* RIGHT CONTACT FORM */}
          {/* <Card className="rounded-2xl border border-black/10 bg-white shadow-sm dark:border-white/10 dark:bg-black lg:col-span-3">
            <CardContent className="p-5 sm:p-7">
              <div className="mb-6">
                <h2 className="text-xl font-extrabold">Send Us a Message</h2>

                <p className="mt-1 text-xs text-black/50 dark:text-white/50">
                  Fill out the form below and we'll get back to you.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold">Your Name</label>

                    <Input
                      required
                      placeholder="Enter your name like"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="h-11 rounded-xl border-black/15 bg-white text-black placeholder:text-black/40 focus-visible:ring-black dark:border-white/15 dark:bg-black dark:text-white dark:placeholder:text-white/40 dark:focus-visible:ring-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold">
                      Email Address
                    </label>

                    <Input
                      required
                      type="email"
                      placeholder="NILESHM6365@GMAIL.COM"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className="h-11 rounded-xl border-black/15 bg-white text-black placeholder:text-black/40 focus-visible:ring-black dark:border-white/15 dark:bg-black dark:text-white dark:placeholder:text-white/40 dark:focus-visible:ring-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold">Subject</label>

                  <Input
                    required
                    placeholder="What is this regarding?"
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    className="h-11 rounded-xl border-black/15 bg-white text-black placeholder:text-black/40 focus-visible:ring-black dark:border-white/15 dark:bg-black dark:text-white dark:placeholder:text-white/40 dark:focus-visible:ring-white"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold">Your Message</label>

                  <Textarea
                    required
                    rows={6}
                    placeholder="Write your message here..."
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="resize-none rounded-xl border-black/15 bg-white text-black placeholder:text-black/40 focus-visible:ring-black dark:border-white/15 dark:bg-black dark:text-white dark:placeholder:text-white/40 dark:focus-visible:ring-white"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="h-12 w-full gap-2 rounded-xl border border-black bg-black font-bold text-white transition-all hover:bg-black/80 disabled:opacity-50 dark:border-white dark:bg-white dark:text-black dark:hover:bg-white/85"
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send size={17} />
                      Send Message
                    </>
                  )}
                </Button>

                <p className="text-center text-[11px] text-black/40 dark:text-white/40">
                  We appreciate your feedback and inquiries.
                </p>
              </form>
            </CardContent>
          </Card> */}
        </section>

        {/* FOOTER */}
        <footer className="border-t border-black/10 pt-6 text-center dark:border-white/10">
          <p className="text-xs text-black/50 dark:text-white/50">
            © {currentYear ?? "2026"} Auto Dashboard. All rights reserved.
          </p>
        </footer>
      </div>
    </main>
  );
}
