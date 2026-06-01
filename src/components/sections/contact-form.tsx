"use client";

import * as React from "react";
import { CheckCircle2, Loader2, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ScrollReveal } from "@/components/scroll-reveal";
import { cn } from "@/lib/utils";

const HELP_OPTIONS = [
  "Language Support",
  "Environment Adaptation",
  "Academic Exploration",
  "Career Guidance",
  "Financial Education",
  "Estate Planning",
  "Not sure yet",
] as const;

const MESSAGE_LIMIT = 500;

type FormErrors = {
  name?: string;
  contact?: string;
};

type SubmitState = "idle" | "submitting" | "success";

export function ContactForm() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [language, setLanguage] = React.useState("");
  const [topics, setTopics] = React.useState<string[]>([]);
  const [message, setMessage] = React.useState("");
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [status, setStatus] = React.useState<SubmitState>("idle");

  function toggleTopic(topic: string, checked: boolean) {
    setTopics((prev) =>
      checked ? [...prev, topic] : prev.filter((t) => t !== topic)
    );
  }

  function validate(): boolean {
    const next: FormErrors = {};
    if (!name.trim()) {
      next.name = "Please tell us your name.";
    }
    // Require at least one of email or phone.
    if (!email.trim() && !phone.trim()) {
      next.contact =
        "Please give us either an email or a phone number so we can reach you.";
    } else if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.contact = "That email address doesn't look quite right.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;

    setStatus("submitting");

    // TODO: connect to form service (Formspree/Resend/etc.)
    // For now we simulate a network request and show a success state.
    const payload = { name, email, phone, language, topics, message };
    await new Promise((resolve) => setTimeout(resolve, 800));
    // eslint-disable-next-line no-console
    console.log("Contact form submission (stub):", payload);

    setStatus("success");
  }

  if (status === "success") {
    return (
      <section
        id="contact"
        className="bg-skyBlue/15 py-20 lg:py-28"
        aria-labelledby="contact-heading"
      >
        <div className="container">
          <ScrollReveal className="mx-auto max-w-[600px] rounded-2xl bg-white p-10 text-center shadow-card">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold/15 text-gold">
              <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
            </span>
            <h2
              id="contact-heading"
              className="mt-6 font-heading text-2xl font-bold text-navy"
            >
              Thank you, {name.split(" ")[0] || "friend"}.
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-deepBlue">
              Your message is on its way. We&apos;ll be in touch within 2
              business days. Everything you shared stays private.
            </p>
            <Button
              variant="gold"
              className="mt-8"
              onClick={() => {
                setName("");
                setEmail("");
                setPhone("");
                setLanguage("");
                setTopics([]);
                setMessage("");
                setErrors({});
                setStatus("idle");
              }}
            >
              Send another message
            </Button>
          </ScrollReveal>
        </div>
      </section>
    );
  }

  return (
    <section
      id="contact"
      className="bg-skyBlue/15 py-20 lg:py-28"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <ScrollReveal className="mx-auto max-w-[600px] text-center">
          <h2
            id="contact-heading"
            className="font-heading text-3xl font-bold text-navy sm:text-4xl"
          >
            Get Guidance
          </h2>
          <p className="mt-4 text-lg text-deepBlue">
            Tell us a bit about yourself and we&apos;ll be in touch within 2
            business days. Everything you share stays private.
          </p>
        </ScrollReveal>

        <ScrollReveal className="mx-auto mt-10 max-w-[600px]">
          <form
            noValidate
            onSubmit={handleSubmit}
            className="space-y-6 rounded-2xl bg-white p-7 shadow-card sm:p-9"
          >
            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name">
                Your name <span className="text-gold">*</span>
              </Label>
              <Input
                id="name"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                aria-required="true"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
                autoComplete="name"
              />
              {errors.name && (
                <p id="name-error" className="text-sm text-destructive">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={!!errors.contact}
                aria-describedby={errors.contact ? "contact-error" : undefined}
                autoComplete="email"
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone">Phone number</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                aria-invalid={!!errors.contact}
                aria-describedby={cn(
                  "phone-help",
                  errors.contact && "contact-error"
                )}
                autoComplete="tel"
              />
              <p id="phone-help" className="text-sm text-muted-foreground">
                Leave a number if you&apos;d prefer a callback.
              </p>
            </div>

            {errors.contact && (
              <p id="contact-error" className="-mt-2 text-sm text-destructive">
                {errors.contact}
              </p>
            )}

            {/* Preferred language */}
            <div className="space-y-2">
              <Label htmlFor="language">Preferred language</Label>
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger id="language" aria-label="Preferred language">
                  <SelectValue placeholder="Choose a language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="English">English</SelectItem>
                  <SelectItem value="Spanish">Spanish</SelectItem>
                  <SelectItem value="French">French</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Topics */}
            <fieldset className="space-y-3">
              <legend className="text-sm font-medium leading-none">
                What would you like help with?
              </legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {HELP_OPTIONS.map((option) => {
                  const id = `topic-${option.replace(/\s+/g, "-").toLowerCase()}`;
                  return (
                    <div key={option} className="flex items-center gap-2.5">
                      <Checkbox
                        id={id}
                        checked={topics.includes(option)}
                        onCheckedChange={(checked) =>
                          toggleTopic(option, checked === true)
                        }
                      />
                      <Label
                        htmlFor={id}
                        className="cursor-pointer font-normal text-deepBlue"
                      >
                        {option}
                      </Label>
                    </div>
                  );
                })}
              </div>
            </fieldset>

            {/* Message */}
            <div className="space-y-2">
              <Label htmlFor="message">Tell us more</Label>
              <Textarea
                id="message"
                name="message"
                value={message}
                onChange={(e) =>
                  setMessage(e.target.value.slice(0, MESSAGE_LIMIT))
                }
                maxLength={MESSAGE_LIMIT}
                rows={4}
                aria-describedby="message-counter"
                placeholder="Share anything that helps us understand how to support you."
              />
              <p
                id="message-counter"
                className="text-right text-xs text-muted-foreground"
                aria-live="polite"
              >
                {message.length}/{MESSAGE_LIMIT}
              </p>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              variant="gold"
              size="lg"
              className="w-full"
              disabled={status === "submitting"}
            >
              {status === "submitting" ? (
                <>
                  <Loader2 className="animate-spin" aria-hidden="true" />
                  Sending…
                </>
              ) : (
                "Send My Message"
              )}
            </Button>
          </form>

          <p className="mt-6 flex flex-wrap items-center justify-center gap-1.5 text-center text-sm text-deepBlue">
            <Mail className="h-4 w-4 text-oceanBlue" aria-hidden="true" />
            Prefer to reach us directly? Email{" "}
            <a
              href="mailto:hello@thelighthouseusa.org"
              className="font-medium text-oceanBlue underline-offset-2 hover:underline"
            >
              hello@thelighthouseusa.org
            </a>
            . All conversations are confidential.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
