import SectionLabel from "@/components/ui/SectionLabel";
import ContactForm from "@/features/contact/ContactForm";

const EMAIL = "contact@aucta.mg";

export default function Contact() {
  return (
    <section
      id="contact"
      data-nav-theme="brand"
      aria-labelledby="contact-title"
      className="bg-[#1c356b] py-20 text-white"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionLabel>Contact</SectionLabel>
          <h2
            id="contact-title"
            className="mt-3 text-3xl leading-tight font-bold tracking-tight"
          >
            Un projet en tête ?
            <br />
            Parlons concret.
          </h2>
          <address className="mt-6 space-y-2 text-sm text-white/75 not-italic">
            <a href={`mailto:${EMAIL}`} className="block hover:text-white">
              {EMAIL}
            </a>
            <p>Antananarivo, Madagascar</p>
          </address>
        </div>

        <ContactForm email={EMAIL} />
      </div>
    </section>
  );
}
