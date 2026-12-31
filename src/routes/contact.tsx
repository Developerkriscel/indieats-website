import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Clock, Mail, MapPin, Send, Snowflake } from "lucide-react";
import { Button } from "@/components/ui/button";
import samosaAsset from "@/assets/samosa-3d.png";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — IndiEats" },
      { name: "description", content: "Contact IndiEats for retail distribution, catering packs, and frozen food product enquiries." },
      { property: "og:title", content: "Contact Us — IndiEats" },
      { property: "og:description", content: "Connect with the IndiEats team for retail, catering, and product enquiries." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const fieldClass = "mt-2 min-h-12 w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/15";
const labelClass = "text-xs font-bold uppercase text-foreground";

function ContactPage() {
  return (
    <section className="relative overflow-hidden border-t-4 border-primary bg-surface-warm px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
      <div className="relative mx-auto max-w-6xl">
        <div className="mb-10 text-center motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700">
          <p className="text-xs font-bold uppercase text-chutney">A little conversation. A lot of flavour.</p>
          <h1 className="mt-3 font-display text-4xl font-bold text-foreground sm:text-5xl">Contact <span className="text-primary">Us</span></h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">From retail shelves to catering kitchens, let’s bring the taste of home to your next order.</p>
        </div>

        <div className="grid overflow-hidden rounded-lg border border-border bg-card md:grid-cols-[0.95fr_1.05fr] motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700">
          <div className="relative flex flex-col overflow-hidden bg-brand-navy p-6 text-brand-navy-foreground sm:p-9 lg:p-12">
            <h2 className="flex items-center gap-3 text-xl font-bold uppercase"><span aria-hidden="true" className="h-0.5 w-6 bg-primary" />Contact Details</h2>
            <div className="mt-9 space-y-8">
              <div className="flex items-start gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-chutney text-chutney-foreground"><MapPin className="size-6" /></span>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold uppercase">Warehouse &amp; Office</h3>
                  <p className="mt-2 text-xs font-bold uppercase text-primary">Manufacturing &amp; Dispatch</p>
                  <address className="mt-1 text-sm not-italic leading-6 text-on-dark-muted">Plot no.475, next to SBI Bank<br />Bharthal, Sector 26, Dwarka<br />New Delhi, 110077, India</address>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-on-dark/10 text-on-dark"><Clock className="size-6" /></span>
                <div>
                  <h3 className="text-sm font-bold uppercase">Office Hours</h3>
                  <p className="mt-2 text-sm leading-6 text-on-dark-muted">Monday – Saturday<br />9:00 AM – 7:00 PM IST</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground"><Mail className="size-6" /></span>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold uppercase">Email &amp; Phone</h3>
                  <p className="mt-2 break-all text-sm leading-6 text-on-dark-muted">
                    <a href="mailto:customercare@indieats.co.in" className="transition-colors hover:text-on-dark">customercare@indieats.co.in</a>
                  </p>
                  <p className="text-sm leading-6 text-on-dark-muted">
                    <a href="tel:+919211441626" className="transition-colors hover:text-on-dark">+91 9211441626</a>
                  </p>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-9 border-t border-on-dark/15 pt-6 md:mt-auto md:pt-7">
              <div className="flex items-center gap-3">
                <Snowflake className="size-6 shrink-0 text-primary" />
                <div>
                  <p className="font-display text-lg font-semibold">IndiEats Foods</p>
                  <p className="mt-1 text-xs text-on-dark-muted">Taste that takes you home.</p>
                </div>
              </div>
            </div>
            <img src={samosaAsset} alt="" aria-hidden="true" className="pointer-events-none absolute -right-5 bottom-3 hidden size-24 object-contain opacity-40 motion-safe:animate-samosa-float lg:block" />
          </div>

          <div className="p-6 sm:p-9 lg:p-12">
            <h2 className="flex items-center gap-3 text-xl font-bold uppercase text-foreground"><span aria-hidden="true" className="h-0.5 w-6 bg-primary" />Send Enquiry</h2>
            <form onSubmit={(event) => event.preventDefault()} className="mt-8 space-y-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <div><label htmlFor="contact-first-name" className={labelClass}>First Name <span className="text-primary">*</span></label><input id="contact-first-name" name="firstName" autoComplete="given-name" placeholder="First name" required className={fieldClass} /></div>
                <div><label htmlFor="contact-last-name" className={labelClass}>Last Name</label><input id="contact-last-name" name="lastName" autoComplete="family-name" placeholder="Last name" className={fieldClass} /></div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div><label htmlFor="contact-email" className={labelClass}>Email <span className="text-primary">*</span></label><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required className={fieldClass} /></div>
                <div><label htmlFor="contact-phone" className={labelClass}>Phone (Optional)</label><input id="contact-phone" name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" className={fieldClass} /></div>
              </div>
              <div>
                <label htmlFor="contact-type" className={labelClass}>Subject</label>
                <select id="contact-type" name="subject" defaultValue="" className={fieldClass}>
                  <option value="" disabled>Select a topic…</option>
                  <option>Retail Distribution</option><option>Catering &amp; Bulk Packs</option><option>Export &amp; Private Label</option><option>General Product Enquiry</option>
                </select>
              </div>
              <div><label htmlFor="contact-message" className={labelClass}>Your Message <span className="text-primary">*</span></label><textarea id="contact-message" name="message" rows={4} required placeholder="Tell us which products and pack formats you’re interested in…" className={`${fieldClass} min-h-32 resize-y`} /></div>
              <Button type="submit" disabled aria-describedby="contact-availability" className="h-auto min-h-12 w-full whitespace-normal px-5 py-4 text-sm font-bold uppercase"><Send className="size-4" />Send Enquiry to IndiEats<ArrowUpRight className="ml-auto size-4" /></Button>
              <p id="contact-availability" role="status" className="text-center text-xs leading-5 text-muted-foreground">Online enquiries are currently unavailable.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
