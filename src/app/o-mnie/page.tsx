import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Brain, CircleDot, Compass, Dumbbell, Mountain, Orbit, Sailboat, Scale, UserRound } from "lucide-react";
import { getSettings } from "@/lib/store";
import styles from "./about.module.css";

export const metadata: Metadata = { title: "O mnie" };

const experience = [
  ["16", "lat", "Związany ze sportem od 2010 roku"],
  ["7", "lat", "Trener koszykówki"],
  ["4", "lata", "Instruktor windsurfingu"],
];

const pillars = [
  { title: "Zrozumienie", Icon: Brain, text: "Chcę, żebyś rozumiał/a, po co coś robisz. Wiedza pomaga podejmować własne, świadome decyzje." },
  { title: "Równowaga", Icon: Scale, text: "Sport i dbanie o siebie mają pasować do Twojego życia. Jest w nim miejsce na wysiłek i na odpoczynek." },
  { title: "Działanie", Icon: Compass, text: "Liczy się kierunek i regularność. Małe kroki są dobrym początkiem pracy nad sprawnością." },
];

const sports = [
  { key: "koszykowka", title: "Koszykówka", Icon: Orbit },
  { key: "windsurfing", title: "Windsurfing", Icon: Sailboat },
  { key: "snowboard", title: "Snowboard", Icon: Mountain },
  { key: "trening-silowy", title: "Trening siłowy", Icon: Dumbbell },
  { key: "tenis", title: "Tenis", Icon: CircleDot },
];

export default async function About() {
  const { portrait, sportsPhotos } = await getSettings();

  return (
    <article className={`container ${styles.page}`}>
      <header className={styles.hero}>
        <div className={styles.portrait}>
          {portrait ? <img src={portrait} alt="Mateusz" /> : <UserRound size={60} strokeWidth={1} aria-hidden="true" />}
        </div>
        <div className={styles.bio}>
          <h1>Cześć, jestem <em>Mateusz!</em></h1>
          <p>Moja przygoda ze sportem rozpoczęła się w 2010 roku od treningów koszykówki w WKK Wrocław. Od siedmiu lat jestem trenerem koszykówki, a od czterech lat instruktorem windsurfingu. Od dziesięciu lat jeżdżę również na snowboardzie.</p>
          <p>Jestem absolwentem Akademii Wychowania Fizycznego we Wrocławiu, gdzie ukończyłem studia licencjackie z wychowania fizycznego oraz studia magisterskie z przygotowania motorycznego.</p>
          <p>Interesuje mnie zdrowie człowieka, fizjologia oraz wpływ aktywności fizycznej na codzienne funkcjonowanie. Uważam, że trening powinien poprawiać sprawność fizyczną, samopoczucie i wspierać zdrowie psychiczne.</p>
          <p>Zdrowie Bez Ściemy tworzę, aby przekazywać wiedzę opartą na nauce i doświadczeniu trenerskim w prosty i przystępny sposób.</p>
          <p>W ramach QZ Performance chcę wspierać zarówno osoby rozpoczynające swoją przygodę z aktywnością fizyczną, jak i tych, którzy przygotowują się do konkretnych wyzwań sportowych.</p>
        </div>
      </header>

      <section className={styles.section}>
        <h2>Doświadczenie w liczbach</h2>
        <div className={styles.trio}>
          {experience.map(([number, unit, label]) => (
            <div className={styles.stat} key={label}>
              <strong>{number} <small>{unit}</small></strong>
              <p>{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2>Moje podejście</h2>
        <div className={styles.trio}>
          {pillars.map(({ title, Icon, text }) => (
            <div key={title} className={styles.pillar}>
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2>Sport to część mojego życia</h2>
        <div className={styles.gallery}>
          {sports.map(({ key, title, Icon }) => (
            <figure className={styles.sport} key={key}>
              {sportsPhotos[key] ? <img src={sportsPhotos[key]} alt="" loading="lazy" /> : <Icon size={34} strokeWidth={1.3} aria-hidden="true" />}
              <figcaption>{title}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <div className={styles.actions}>
        <Link className="button" href="/qz-performance">Rozpocznij współpracę <ArrowUpRight size={18} aria-hidden="true" /></Link>
        <Link className="button button-outline" href="/ebooki">Poznaj moje e-booki <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </div>
    </article>
  );
}
