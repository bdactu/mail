import Link from "next/link";
import Logo from "../components/Logo";

export default function Home() {
  return (
    <main className="home">
      <nav className="navbar">
        <Logo />
        <Link href="/connexion" className="login">
          Connexion
        </Link>
      </nav>

      <section className="hero">
        <div className="tag">✉ MESSAGERIE BD ACTU</div>

        <h1>
          Vos messages.
          <br />
          Votre univers.
        </h1>

        <p>
          Découvrez BD Actu Mail, votre nouvelle
          messagerie avec des adresses personnalisées
          en @bdactu.fr.
        </p>

        <div className="actions">
          <Link href="/inscription" className="primary">
            Créer un compte →
          </Link>

          <Link href="/connexion" className="secondary">
            Se connecter
          </Link>
        </div>

        <div className="preview">
          <div className="preview-header">
            <Logo />
            <span>APERÇU</span>
          </div>

          <div className="preview-body">
            <div className="preview-sidebar">
              <div>📥 Réception</div>
              <div>📤 Envoyés</div>
              <div>📝 Brouillons</div>
              <div>⭐ Favoris</div>
              <div>🗑 Corbeille</div>
            </div>

            <div className="preview-content">
              <h2>Bienvenue sur BD Actu Mail</h2>
              <p>
                Votre espace de messagerie apparaîtra ici.
              </p>
              <div className="empty">
                ✉
                <p>Votre boîte mail vous attend.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer>
        © 2026 BD Actu Mail · Une création BD Actu
      </footer>
    </main>
  );
}
