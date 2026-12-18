import PapIcon from "@/components/ui/PapIcon";
import ContactForm from "@/features/contact/ContactForm";
import TriangleTrail from "@/features/contact/TriangleTrail";

const EMAIL = "aucta.contact@gmail.com";

// Papicons has no brand logos: "user" and "camera" stand in for Facebook and Instagram.
const CHANNELS = [
  { icon: "mail", label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  {
    icon: "phone",
    label: "Téléphone · WhatsApp",
    value: "+261 38 61 792 74",
    href: "https://wa.me/261386179274",
  },
  {
    icon: "user",
    label: "Facebook",
    value: "aucta",
    href: "https://www.facebook.com/aucta",
  },
  {
    icon: "camera",
    label: "Instagram",
    value: "aucta.mg",
    href: "https://www.instagram.com/aucta.mg",
  },
  { icon: "map-pin", label: "Adresse", value: "Antananarivo, Madagascar" },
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
          <p className="text-sm font-semibold tracking-[0.2em] text-sky-300 uppercase">
            Contact
          </p>
          <h2
            id="contact-title"
            className="mt-3 text-3xl leading-tight font-bold tracking-tight md:text-4xl"
          >
            Un projet en tête ?
            <br />
            <span className="text-sky-300">Parlons concret.</span>
          </h2>
          <address className="mt-10 space-y-5 not-italic">
            {CHANNELS.map(({ icon, label, value, href }) => {
              const content = (
                <>
                  <span className="grid size-11 place-items-center rounded-xl bg-white/10 text-sky-200 ring-1 ring-white/15 transition-colors group-hover:bg-white/20 group-hover:text-white">
                    <PapIcon name={icon} />
                  </span>
                  <span>
                    <span className="block text-xs tracking-wide text-white/55 uppercase">
                      {label}
                    </span>
                    <span className="block text-base text-white/90 group-hover:text-white">
                      {value}
                    </span>
                  </span>
                </>
              );
              return href ? (
                <a
                  key={label}
                  href={href}
                  {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                  className="group flex items-center gap-4"
                >
                  {content}
                </a>
              ) : (
                <p key={label} className="group flex items-center gap-4">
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
