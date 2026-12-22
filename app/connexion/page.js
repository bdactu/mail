import Link from "next/link";
import Logo from "../../components/Logo";

export default function Connexion() {
  return (
    <main className="auth-page">
      <Link href="/" className="back">← Accueil</Link>
      <Logo />

      <section className="auth-card">
        <h1>Connexion</h1>
        <p>Accédez à votre messagerie BD Actu.</p>

        <form action="#" onSubmit={undefined}>
          <label>Adresse e-mail</label>
          <input
            type="email"
            placeholder="prenom@bdactu.fr"
            required
          />

          <label>Mot de passe</label>
          <input
            type="password"
            placeholder="Votre mot de passe"
            required
          />

          <button type="button" disabled>
            Connexion bientôt disponible
          </button>
        </form>

        <p className="notice">
          Les connexions seront activées après
          configuration du serveur de messagerie.
        </p>

        <Link href="/inscription">
          Créer un compte
        </Link>
      </section>
    </main>
  );
}
