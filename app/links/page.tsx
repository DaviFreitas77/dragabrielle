import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import styles from "./links.module.css";

export const metadata: Metadata = {
  title: "Links | Dra. Gabrielle Abade",
  description:
    "Acesse o Instagram, os atendimentos e os resultados da Dra. Gabrielle Abade.",
};

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className={styles.arrow}
      fill="none"
      viewBox="0 0 20 20"
    >
      <path d="M3.5 10h12m-5-5 5 5-5 5" />
    </svg>
  );
}

export default function LinksPage() {
  const bookingMessage = encodeURIComponent(
    "Olá, Dra. Gabrielle! Gostaria de agendar uma consulta.",
  );

  return (
    <main className={styles.page}>
      <div className={styles.orb} aria-hidden="true" />
      <section className={styles.profile} aria-labelledby="profile-title">
        <div className={styles.monogram} aria-hidden="true">
          ga
        </div>
        <Image
          className={styles.portrait}
          src="/dra.png"
          alt="Dra. Gabrielle Abade em seu consultório"
          width={132}
          height={132}
          priority
        />
        <p className={styles.eyebrow}>Cirurgiã Dentista | CRO-SP 176365</p>
        <h1 id="profile-title">Dra. Gabrielle Abade</h1>
        <p className={styles.description}>
          Odontologia com atendimento humanizado.
          <br />
          Seja bem-vindo!
        </p>

        <nav className={styles.linkList} aria-label="Links da Dra. Gabrielle">
          <a
            className={`${styles.link} ${styles.primaryLink}`}
            href={`https://ig.me/m/dra.gabrielleabade?text=${bookingMessage}`}
            target="_blank"
            rel="noreferrer"
          >
            <span>Agendar consulta</span>
            <ArrowIcon />
          </a>
          <Link className={styles.link} href="/">
            <span>Acessar o site</span>
            <ArrowIcon />
          </Link>
          <a
            className={styles.link}
            href="https://www.instagram.com/dra.gabrielleabade/"
            target="_blank"
            rel="noreferrer"
          >
            <span>Instagram</span>
            <ArrowIcon />
          </a>
          <Link className={styles.link} href="/#tratamentos">
            <span>Conheça os atendimentos</span>
            <ArrowIcon />
          </Link>
        </nav>

        <p className={styles.footer}>Cuidado que acolhe. Sorrisos que aproximam.</p>
      </section>
    </main>
  );
}
