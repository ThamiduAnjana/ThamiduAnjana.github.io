import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, MapPin } from 'lucide-react';
import { useState } from 'react';
import { personal } from '../../data/personal';
import { EASE, fadeUp, stagger } from '../animations/variants';
import { Accent, SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';
import { GithubIcon, LinkedinIcon } from '../common/SocialIcons';

function OptionalForm({ endpoint }: { endpoint: string }) {
  return (
    <form action={endpoint} method="POST" className="card mt-8 grid gap-4 p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm">
          <span className="text-muted">Name</span>
          <input required name="name" autoComplete="name" className="min-h-11 rounded-xl border border-line bg-ink/60 px-4 outline-none transition focus:border-cyan/60" />
        </label>
        <label className="grid gap-2 text-sm">
          <span className="text-muted">Email</span>
          <input required type="email" name="email" autoComplete="email" className="min-h-11 rounded-xl border border-line bg-ink/60 px-4 outline-none transition focus:border-cyan/60" />
        </label>
      </div>
      <label className="grid gap-2 text-sm">
        <span className="text-muted">Message</span>
        <textarea required name="message" rows={4} className="rounded-xl border border-line bg-ink/60 p-4 outline-none transition focus:border-cyan/60" />
      </label>
      <button type="submit" className="min-h-11 justify-self-start rounded-full bg-white px-6 text-sm font-medium text-ink transition hover:bg-cyan">
        Send message
      </button>
    </form>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = personal.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const channels = [
    { icon: Mail, label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
    { icon: LinkedinIcon, label: 'LinkedIn', value: 'thamidu-anjana', href: personal.socials.linkedin, external: true },
    { icon: GithubIcon, label: 'GitHub', value: '@ThamiduAnjana', href: personal.socials.github, external: true },
  ];

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 -z-10" aria-hidden>
        <div className="bg-grid mask-radial absolute inset-0 opacity-50" />
        <div className="absolute bottom-[-30%] left-1/2 size-[800px] -translate-x-1/2 rounded-full bg-[conic-gradient(from_180deg,rgba(79,124,255,0.25),rgba(139,92,246,0.2),rgba(34,211,238,0.2),rgba(79,124,255,0.25))] blur-[120px]" />
      </div>

      <div className="container-x">
        <SectionHeading
          id="contact-heading"
          index="07"
          label="Contact"
          align="center"
          title={
            <>
              Have a project or role in mind? <Accent>Let's talk.</Accent>
            </>
          }
          description="Whether it's a business application, an API to integrate, or a team that needs a full-stack engineer — my inbox is open."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mx-auto mt-12 flex max-w-3xl flex-col items-center gap-6"
        >
          <a
            href={`mailto:${personal.email}`}
            className="group break-all text-center text-2xl font-semibold tracking-tight transition sm:text-4xl lg:text-5xl"
          >
            <span className="bg-gradient-to-r from-white to-white bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">
              {personal.email}
            </span>
          </a>
          <div className="flex flex-wrap justify-center gap-3">
            <Button href={`mailto:${personal.email}`} icon={<Mail size={16} />}>
              Send an email
            </Button>
            <motion.button
              type="button"
              onClick={copy}
              whileTap={{ scale: 0.95 }}
              className="glass inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm transition hover:border-line-strong"
              aria-live="polite"
            >
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span key="ok" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="text-emerald-300">
                    <Check size={16} />
                  </motion.span>
                ) : (
                  <motion.span key="copy" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                    <Copy size={16} />
                  </motion.span>
                )}
              </AnimatePresence>
              {copied ? 'Copied!' : 'Copy email'}
            </motion.button>
          </div>
          <p className="flex items-center gap-2 text-sm text-muted">
            <MapPin size={14} aria-hidden /> {personal.location}
          </p>
        </motion.div>

        <motion.ul
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-3"
        >
          {channels.map(({ icon: Icon, label, value, href, external }) => (
            <motion.li key={label} variants={fadeUp}>
              <a
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="glass group flex items-center gap-4 rounded-2xl p-5 transition hover:-translate-y-1 hover:border-line-strong"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-white transition group-hover:bg-white group-hover:text-ink">
                  <Icon size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-muted">{label}</span>
                  <span className="block truncate text-sm">{value}</span>
                </span>
                <ArrowUpRight size={16} className="ml-auto shrink-0 text-dim transition group-hover:rotate-45 group-hover:text-white" aria-hidden />
              </a>
            </motion.li>
          ))}
        </motion.ul>

        {personal.contactFormEndpoint && (
          <div className="mx-auto max-w-3xl">
            <OptionalForm endpoint={personal.contactFormEndpoint} />
          </div>
        )}
      </div>
    </section>
  );
}
