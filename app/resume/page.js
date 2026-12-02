import Image from "next/image";
import Link from "next/link";
import styles from "./resume.module.css";

export const metadata = {
  title: "Résumé",
  description: "Résumé of Ali Abbas, Mechanical Engineering graduate from Aligarh Muslim University.",
};

const skills = [
  "Machine Design",
  "Automobile Engineering",
  "Hydraulics & Pneumatics",
  "Production Technology",
  "Manufacturing Technology",
  "Workshop Practice",
  "Technical Drawing",
  "AutoCAD",
];

export default function ResumePage() {
  return (
    <main className={styles.page}>
      <div className={styles.toolbar}>
        <Link href="/" className={styles.backLink}>← Back to portfolio</Link>
        <a href="/Ali_Abbas_Resume.pdf" download className={styles.downloadLink}>Download PDF</a>
      </div>

      <article className={styles.sheet}>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>MECHANICAL ENGINEERING</p>
            <h1>Ali Abbas</h1>
            <p className={styles.role}>Mechanical Engineering Graduate</p>
            <a className={styles.email} href="mailto:ali.abbas263210@gmail.com">
              ali.abbas263210@gmail.com
            </a>
          </div>
          <Image
            src="/PHOTO.jpeg"
            alt="Portrait of Ali Abbas"
            width={112}
            height={140}
            className={styles.portrait}
            priority
          />
        </header>

        <section className={styles.summary} aria-labelledby="summary-heading">
          <h2 id="summary-heading">Profile</h2>
          <p>
            First Division Mechanical Engineering diploma graduate from Aligarh Muslim University.
            Academic interests include machine design, automobile engineering, manufacturing, and
            fluid-power systems.
          </p>
        </section>

        <div className={styles.columns}>
          <div className={styles.primaryColumn}>
            <section className={styles.section} aria-labelledby="education-heading">
              <h2 id="education-heading">Education</h2>
              <div className={styles.entry}>
                <div className={styles.entryHeading}>
                  <h3>Diploma in Mechanical Engineering</h3>
                  <span>2023</span>
                </div>
                <p className={styles.institution}>Aligarh Muslim University, Aligarh</p>
                <p>Completed June 2023 · CGPA 7.993 / 10 · First Division</p>
                <p className={styles.detail}>
                  Selected grades: Machine Design (A+), Automobile Engineering (A), Project &amp;
                  Seminar (A).
                </p>
              </div>
              <div className={styles.entry}>
                <div className={styles.entryHeading}>
                  <h3>High School (Class 10)</h3>
                  <span>2020</span>
                </div>
                <p className={styles.institution}>Urban Public Inter College, Aligarh · UP Board</p>
                <p>Mathematics, Science, and English: A2 · Drawing: B1</p>
              </div>
            </section>

            <section className={styles.section} aria-labelledby="projects-heading">
              <h2 id="projects-heading">Academic Projects &amp; Coursework</h2>
              <div className={styles.entry}>
                <h3>Project &amp; Seminar</h3>
                <p>Final-semester diploma project and seminar; awarded an A grade.</p>
              </div>
              <div className={styles.entry}>
                <h3>Automobile Engineering</h3>
                <p>Coursework focused on automotive systems and mechanical principles.</p>
              </div>
              <div className={styles.entry}>
                <h3>Hydraulics &amp; Pneumatics</h3>
                <p>Coursework in fluid-power systems and their engineering applications.</p>
              </div>
            </section>
          </div>

          <aside className={styles.sidebar}>
            <section className={styles.section} aria-labelledby="skills-heading">
              <h2 id="skills-heading">Technical Skills</h2>
              <ul className={styles.skillList}>
                {skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </section>

            <section className={styles.section} aria-labelledby="strengths-heading">
              <h2 id="strengths-heading">Strengths</h2>
              <ul className={styles.strengthList}>
                <li>First Division graduate</li>
                <li>Strong academic foundation</li>
                <li>Interest in practical engineering</li>
              </ul>
            </section>
          </aside>
        </div>

        <footer className={styles.footer}>
          <a href="mailto:ali.abbas263210@gmail.com">Contact by email</a>
        </footer>
      </article>
    </main>
  );
}
