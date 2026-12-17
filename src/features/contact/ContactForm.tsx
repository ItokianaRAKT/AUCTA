const FIELD =
  "w-full rounded-md border border-white/15 bg-white/5 px-4 py-3 text-base text-white placeholder:text-white/50 focus:border-white/50 focus:outline-none";

type ContactFormProps = {
  email: string;
};

// shortcut: posts through the visitor's mail client, no backend; add a route handler once an email service is chosen.
export default function ContactForm({ email }: ContactFormProps) {
  return (
    <form
      action={`mailto:${email}`}
      method="post"
      encType="text/plain"
      className="grid gap-4 sm:grid-cols-2"
    >
      <label className="block">
        <span className="sr-only">Nom ou organisation</span>
        <input
          name="nom"
          required
          autoComplete="organization"
          placeholder="Nom / Organisation"
          className={FIELD}
        />
      </label>
      <label className="block">
        <span className="sr-only">Email</span>
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="Email"
          className={FIELD}
        />
      </label>
      <label className="block sm:col-span-2">
        <span className="sr-only">Description du projet</span>
        <textarea
          name="projet"
          required
          rows={4}
          placeholder="Description du projet"
          className={`${FIELD} resize-y`}
        />
      </label>
      <button
        type="submit"
        className="justify-self-start rounded-md bg-white px-5 py-2.5 text-base font-semibold text-navy transition-colors hover:bg-mist"
      >
        Envoyer
      </button>
    </form>
  );
}
