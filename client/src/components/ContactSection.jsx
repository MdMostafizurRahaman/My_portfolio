import { useState } from "react";
import { AlertCircle, CheckCircle, Linkedin, Loader2, Mail, MapPin, Send } from "lucide-react";
import { cn } from "@/lib/utils.js";
import Reveal from "@/components/ui/reveal.jsx";
import { SectionHeading } from "@/components/ui/section.jsx";
import { useContactForm } from "../hooks/use-portfolio-data.js";
import { personalInfo } from "../data/portfolio-data.js";

const emptyForm = { name: "", email: "", message: "" };

function Field({ label, name, error, as: Tag = "input", ...props }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block font-semibold">
        {label}
      </label>
      <Tag
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={cn(
          "w-full rounded-xl border-2 bg-background px-4 py-3 text-foreground",
          error ? "border-destructive" : "border-input"
        )}
        {...props}
      />
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactSection() {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const { submitContact, isSubmitting, isSuccess, isError, error, viaMailto, reset } = useContactForm();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Enter your name.";
    if (!formData.email.trim()) {
      newErrors.email = "Enter your email address.";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
      newErrors.email = "Enter a valid email address, such as name@example.com.";
    }
    if (!formData.message.trim()) newErrors.message = "Enter a message.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    // Keep what the visitor wrote if sending fails, so they can retry.
    if (await submitContact(formData)) setFormData(emptyForm);
  };

  const field = (name) => ({ name, value: formData[name], onChange: handleChange, error: errors[name] });

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-cobalt">
      <svg aria-hidden="true" viewBox="0 0 1000 1000" className="pointer-events-none absolute -bottom-[30rem] -left-[22rem] h-[62rem] w-[62rem]">
        {[490, 400, 310].map((r, i) => (
          <circle key={r} cx="500" cy="500" r={r} fill="#1a35b4" fillOpacity={0.28 + i * 0.12} />
        ))}
      </svg>

      <div className="relative mx-auto grid max-w-[77.5rem] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <div className="on-color text-white">
          <SectionHeading id="contact" title="Get in touch" />
          <Reveal delay={0.08}>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-white/90">
              For teaching, research collaboration or software projects, email me or use the form.
            </p>
            <ul className="mt-9 space-y-5 text-lg font-medium">
              <li className="flex items-center gap-4">
                <Mail className="h-6 w-6 shrink-0" aria-hidden="true" />
                <a href={`mailto:${personalInfo.email}`} className="py-1 underline-offset-4 hover:underline [overflow-wrap:anywhere]">
                  {personalInfo.email}
                </a>
              </li>
              <li className="flex items-center gap-4">
                <Linkedin className="h-6 w-6 shrink-0" aria-hidden="true" />
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="py-1 underline-offset-4 hover:underline">
                  LinkedIn profile
                </a>
              </li>
              <li className="flex items-center gap-4">
                <MapPin className="h-6 w-6 shrink-0" aria-hidden="true" />
                {personalInfo.location}
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="rounded-3xl bg-background p-7 shadow-[0_40px_80px_-32px_rgb(6_14_48/0.7)] sm:p-10">
          {isSuccess ? (
            <div role="status" className="flex items-start gap-4">
              <CheckCircle className="mt-0.5 h-7 w-7 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h3 className="text-2xl font-extrabold">{viaMailto ? "Finish in your email app" : "Message sent"}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {viaMailto
                    ? `Your email app should have opened with the message ready to send. If it didn't, write to ${personalInfo.email}.`
                    : "Thank you for writing. I will reply by email."}
                </p>
                <button type="button" onClick={reset} className="mt-4 py-2 font-semibold text-primary underline-offset-4 hover:underline">
                  Write another message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {isError && (
                <p role="alert" className="flex items-start gap-2 text-destructive">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  {error}
                </p>
              )}
              <Field label="Name" type="text" autoComplete="name" {...field("name")} />
              <Field label="Email" type="email" autoComplete="email" {...field("email")} />
              <Field label="Message" as="textarea" rows="5" {...field("message")} />
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-coral px-7 font-semibold text-white transition-colors hover:bg-[#b93018] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? (
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="h-5 w-5" aria-hidden="true" />
                )}
                {isSubmitting ? "Sending..." : "Send message"}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
