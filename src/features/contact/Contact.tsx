import PapIcon from "@/components/ui/PapIcon";
import ContactForm from "@/features/contact/ContactForm";
import TriangleTrail from "@/features/contact/TriangleTrail";

const EMAIL = "aucta.contact@gmail.com";

// Papicons has no brand logos: "user" and "camera" stand in for Facebook and
// Instagram, so their visible text names the network.
const CHANNELS = [
  {
    icon: "mail",
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    wide: true,
  },
  {
    icon: "phone",
    label: "Téléphone et WhatsApp",
    value: "+261 38 61 792 74",
    href: "https://wa.me/261386179274",
  },
  { icon: "map-pin", label: "Adresse", value: "Antananarivo, Madagascar" },
  {
    icon: "user",
    label: "Facebook",
    value: "facebook/aucta",
    href: "https://www.facebook.com/aucta",
  },
  {
    icon: "camera",
    label: "Instagram",
    value: "@aucta.mg",
    href: "https://www.instagram.com/aucta.mg",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      data-nav-theme="brand"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden bg-[#1c356b] bg-[radial-gradient(ellipse_at_top_left,rgba(56,189,248,0.18),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(96,165,250,0.15),transparent_50%)] py-24 text-white"
    >
      <TriangleTrail />
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-6 md:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="text-sm font-semibold tracking-[0.2em] text-white/60 uppercase">
            Contact
          </p>
          <h2
            id="contact-title"
            className="mt-3 text-3xl leading-tight font-bold tracking-tight md:text-4xl"
          >
            Un projet en tête ?
            <br />
            Parlons concret.
          </h2>
          <address className="mt-8 grid gap-x-6 gap-y-3 text-base text-white/80 not-italic sm:grid-cols-2">
            {CHANNELS.map(({ icon, label, value, href, wide }) => {
              const className = `group flex items-center gap-3 ${wide ? "sm:col-span-2" : ""}`;
              const content = (
                <>
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/10 ring-1 ring-white/15 transition-colors group-hover:bg-white/20">
                    <PapIcon name={icon} className="size-[18px]" />
                  </span>
                  <span className="group-hover:text-white">{value}</span>
                </>
              );
              return href ? (
                <a
                  key={label}
                  href={href}
                  title={label}
                  aria-label={`${label} : ${value}`}
                  {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                  className={className}
                >
                  {content}
                </a>
              ) : (
                <p key={label} title={label} className={className}>
                  {content}
                </p>
              );
            })}
          </address>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/20 backdrop-blur-sm sm:p-8">
          <ContactForm email={EMAIL} />
        </div>
      </div>
    </section>
  );
}
