import Image from "next/image";
import publications from "../../data/publications";
import JsonLd from "../../components/JsonLd";
import { breadcrumbSchema } from "../../lib/schema";
import { buildMetadata } from "../../lib/site";
import "../../styles/simplyAbuDhabi.css";

export const metadata = buildMetadata({
  title: "Simply Abu Dhabi Magazine Features",
  description:
    "Features on Bachir Oueida and Los Angeles luxury real estate in Simply Abu Dhabi magazine, including The Century in Century City and The Book of Art & Culture.",
  path: "/simply-abu-dhabi",
});

export default function SimplyAbuDhabiPage() {
  return (
    <div className="sad-page">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Simply Abu Dhabi", path: "/simply-abu-dhabi" },
        ])}
      />
      <div className="sad-container">
        <header className="sad-header">
          <h1>Simply Abu Dhabi</h1>
          <p>
            Features on Bachir Oueida and Los Angeles luxury real estate from Simply Abu Dhabi
            magazine, including The Book of Art &amp; Culture, The Book of Icons, and print
            features on The Century and the Hollywood sign.
          </p>
        </header>

        <div className="sad-list">
          {publications.map((item) =>
            item.spread ? (
              <figure key={item.id} className="sad-spread">
                <Image
                  src={item.spread.src}
                  alt={item.spread.alt}
                  width={item.spread.width}
                  height={item.spread.height}
                  sizes="(max-width: 900px) 100vw, 900px"
                  className="sad-spread-image"
                />
                <figcaption className="sad-spread-caption">
                  <span className="sad-issue">{item.issue}</span>
                  <span className="sad-pages">{item.pages}</span>
                  {item.spread.summary ? (
                    <span className="sad-summary">{item.spread.summary}</span>
                  ) : null}
                </figcaption>
              </figure>
            ) : (
              <article key={item.id} className="sad-issue-card">
                {item.issue || item.pages ? (
                  <div className="sad-issue-meta">
                    {item.issue ? (
                      <span className="sad-issue">{item.issue}</span>
                    ) : null}
                    {item.pages ? (
                      <span className="sad-pages">{item.pages}</span>
                    ) : null}
                  </div>
                ) : null}
                <h2 className="sad-issue-title">{item.title}</h2>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sad-issue-link"
                >
                  Read the issue
                </a>
              </article>
            )
          )}
        </div>
      </div>
    </div>
  );
}
