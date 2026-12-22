import Link from "next/link";
import Logo from "../../components/Logo";

export default function Inscription() {
  return (
    <main className="auth-page">
      <Link href="/" className="back">← Accueil</Link>
      <Logo />

      <section className="auth-card">
        <h1>Créer un compte</h1>
        <p>Rejoignez BD Actu Mail.</p>

        <form>
          <label>Prénom</label>
          <input placeholder="Votre prénom" required />

          <label>Nom</label>
          <input placeholder="Votre nom" required />

          <label>Adresse souhaitée</label>
          <div className="email-field">
            <input placeholder="prenom" required />
            <span>@bdactu.fr</span>
          </div>

          <label>Mot de passe</label>
          <input
            type="password"
            placeholder="Créer un mot de passe"
            required
          />

          <button type="button" disabled>
            Inscriptions bientôt disponibles
          </button>
        </form>

        <p className="notice">
          La création des boîtes individuelles nécessite
          encore la configuration du fournisseur e-mail.
        </p>

        <Link href="/connexion">Déjà membre ? Connexion</Link>
      </section>
    </main>
  );
}
