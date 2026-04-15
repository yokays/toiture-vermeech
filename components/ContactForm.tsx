"use client";

import { FormEvent, useState } from "react";

// Liste de tous les services pour le select
const TYPES_TRAVAUX = [
  "Charpente traditionnelle",
  "Charpente industrielle",
  "Traitement de charpente",
  "Toiture en tuiles",
  "Toiture en ardoises naturelles",
  "Toiture en ardoises artificielles",
  "Toiture en zinc",
  "Toiture plate EPDM",
  "Toiture plate bitumineuse",
  "Isolation toiture",
  "Étanchéité terrasse",
  "Gouttières",
  "Descentes d'eau pluviale",
  "Bacs de corniche",
  "Solins et abergements",
  "Faîtage et rive",
  "Nettoyage et démoussage",
  "Réparation d'urgence",
  "Inspection toiture",
  "Remplacement de tuiles cassées",
  "Lucarnes",
  "Fenêtres de toit",
  "Coyaux",
  "Autre / Plusieurs travaux",
];

/**
 * Formulaire de contact.
 * En l'absence d'endpoint serveur, on utilise mailto: comme fallback
 * pour pré-remplir un email avec toutes les données saisies.
 */
export default function ContactForm() {
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);

    const formData = new FormData(e.currentTarget);
    const nom = formData.get("nom") as string;
    const prenom = formData.get("prenom") as string;
    const tel = formData.get("telephone") as string;
    const email = formData.get("email") as string;
    const type = formData.get("type") as string;
    const message = formData.get("message") as string;

    const subject = encodeURIComponent(`Demande d'offre — ${type || "Contact"}`);
    const body = encodeURIComponent(
      `Bonjour,\n\n` +
        `Je vous contacte au sujet de mon projet de toiture.\n\n` +
        `— INFORMATIONS —\n` +
        `Nom : ${nom}\n` +
        `Prénom : ${prenom}\n` +
        `Téléphone : ${tel}\n` +
        `Email : ${email}\n` +
        `Type de travaux : ${type}\n\n` +
        `— MESSAGE —\n${message}\n\n` +
        `Cordialement,\n${prenom} ${nom}`,
    );

    window.location.href = `mailto:VERMEECHTOITURE@GMAIL.com?subject=${subject}&body=${body}`;

    // Réinitialise l'état après un court délai
    setTimeout(() => setSending(false), 2000);
  };

  const inputClass =
    "w-full px-4 py-3 bg-white border-2 border-gris-clair rounded focus:outline-none focus:border-rouge transition-colors";
  const labelClass =
    "block font-display uppercase tracking-wider text-sm text-noir mb-2";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="nom" className={labelClass}>
            Nom <span className="text-rouge">*</span>
          </label>
          <input
            id="nom"
            name="nom"
            type="text"
            required
            className={inputClass}
            placeholder="Dupont"
          />
        </div>
        <div>
          <label htmlFor="prenom" className={labelClass}>
            Prénom <span className="text-rouge">*</span>
          </label>
          <input
            id="prenom"
            name="prenom"
            type="text"
            required
            className={inputClass}
            placeholder="Jean"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="telephone" className={labelClass}>
            Téléphone <span className="text-rouge">*</span>
          </label>
          <input
            id="telephone"
            name="telephone"
            type="tel"
            required
            className={inputClass}
            placeholder="+32 ..."
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email <span className="text-rouge">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className={inputClass}
            placeholder="vous@exemple.be"
          />
        </div>
      </div>

      <div>
        <label htmlFor="type" className={labelClass}>
          Type de travaux <span className="text-rouge">*</span>
        </label>
        <select id="type" name="type" required className={inputClass} defaultValue="">
          <option value="" disabled>
            Sélectionnez un type de travaux
          </option>
          {TYPES_TRAVAUX.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Message <span className="text-rouge">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          className={inputClass}
          placeholder="Décrivez votre projet, la superficie approximative, le délai souhaité..."
        />
      </div>

      <button
        type="submit"
        disabled={sending}
        className="w-full sm:w-auto bg-rouge text-white font-display uppercase tracking-wider text-sm px-8 py-4 rounded hover:bg-noir transition-colors disabled:opacity-60"
      >
        {sending ? "Ouverture de votre messagerie..." : "Envoyer"}
      </button>

      <p className="text-xs text-gris-moyen mt-3">
        Le formulaire ouvre votre messagerie avec un email pré-rempli. Si vous
        préférez, écrivez-nous directement à{" "}
        <a href="mailto:VERMEECHTOITURE@GMAIL.com" className="text-rouge underline">
          VERMEECHTOITURE@GMAIL.com
        </a>
        .
      </p>
    </form>
  );
}
