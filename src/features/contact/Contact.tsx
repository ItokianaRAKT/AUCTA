import ContactForm from "@/features/contact/ContactForm";
import TriangleTrail from "@/features/contact/TriangleTrail";

const EMAIL = "aucta.contact@gmail.com";

export default function Contact() {
  return (
    <section
      id="contact"
      data-nav-theme="brand"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden bg-[#1c356b] py-20 text-white"
    >
      <TriangleTrail />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-[1fr_1.2fr]">
        <div>
          <h2
            id="contact-title"
            className="text-3xl leading-tight font-bold tracking-tight"
          >
            Un projet en tête ?
            <br />
            Parlons concret.
          </h2>
          <address className="mt-6 space-y-2 text-base text-white/75 not-italic">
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
