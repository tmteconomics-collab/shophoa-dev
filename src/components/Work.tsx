import type { Content } from "@/content/i18n";
import type { PdfLang } from "@/content/site";

const langs: PdfLang[] = ["en", "vi", "both"];
const hrefLang: Record<PdfLang, string | undefined> = { en: "en", vi: "vi", both: undefined };

/**
 * Selected work: media case-study cards that open PDFs on Google Drive. Static
 * markup, no script. The main button opens this page's language (work.primary);
 * the other two PDFs are quieter text links. Each link's accessible name starts
 * with its visible text and adds the case, the language and that it opens a PDF
 * on Google Drive in a new tab.
 */
export default function Work({ c }: { c: Content }) {
  const { work } = c;
  const others = langs.filter((l) => l !== work.primary);
  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <div className="wrap">
        <h2 id="work-title" className="section-title">
          {work.title}
        </h2>
        <p className="scene-intro">{work.intro}</p>
        <ul className="work-grid">
          {work.studies.map((s) => (
            <li key={s.id} className="panel work-card">
              <picture className="work-thumb">
                <source srcSet={`${s.cover.src}.webp`} type="image/webp" />
                <img
                  src={`${s.cover.src}.png`}
                  alt={s.cover.alt}
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <div className="work-body">
                <p className="work-meta">
                  <span>{s.period}</span>
                  <span className="work-role">{s.role}</span>
                </p>
                <h3 className="panel-title work-title">{s.title}</h3>
                <p className="work-line">{s.line}</p>
                <ul className="work-metrics">
                  {s.metrics.map((m) => (
                    <li key={m.label}>
                      <b>{m.value}</b> <span>{m.label}</span>
                    </li>
                  ))}
                </ul>
                <div className="work-links">
                  <a
                    className="btn btn-sun"
                    href={s.pdf[work.primary]}
                    hrefLang={hrefLang[work.primary]}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {work.read}
                    <span className="sr-only">
                      : {s.title}, {work.langs[work.primary].full}, {work.newTab}
                    </span>
                  </a>
                  {others.map((l) => (
                    <a
                      key={l}
                      className="work-alt"
                      href={s.pdf[l]}
                      hrefLang={hrefLang[l]}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span lang={hrefLang[l]}>{work.langs[l].short}</span>
                      <span className="sr-only">
                        : {s.title}, {work.langs[l].full} {work.pdfName}, {work.newTab}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className="work-note">{work.note}</p>
      </div>
    </section>
  );
}
