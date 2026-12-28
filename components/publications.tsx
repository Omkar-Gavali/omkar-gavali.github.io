import Link from 'next/link';
import { Fragment } from 'react';
import { AiFillCaretRight } from 'react-icons/ai';
import { publications } from '@data/publications';

type PublicationsProps = {
  limit?: number;
};

export default function Publications({ limit }: PublicationsProps) {
  const sortedPublications = [...publications].sort(
    (a, b) => b.year - a.year
  );

  const items = limit
    ? sortedPublications.slice(0, limit)
    : sortedPublications;

  return (
    <section id="publications">
      <div
        className="container"
        data-aos={limit ? 'fade-left' : undefined}
        data-aos-duration="1000"
        data-aos-easing="ease-out"
      >
        <h2>Publications</h2>

        {items.map((publication, index) => (
          <Fragment key={publication.title}>

            {(
              index === 0 ||
              items[index - 1].year !== publication.year
            ) && (
              <h3 className="mt-5 mb-5">
                {publication.year}
              </h3>
            )}

            <article className="publication-entry">
              <h3 className="publication-title">
                {publication.paperUrl ? (
                  <a
                    href={publication.paperUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: 'inherit',
                      textDecoration: 'underline',
                    }}
                  >
                    {publication.title}
                  </a>
                ) : (
                  publication.title
                )}
              </h3>

              <p>
                {publication.authors.map((author, index) => (
                  <span key={index}>
                    {index > 0 && ', '}
                    {author === 'Omkar Gavali' ? (
                      <strong>{author}</strong>
                    ) : (
                      author
                    )}
                  </span>
                ))}
              </p>

              <p>
                <em>{publication.venue}</em>
              </p>

              {publication.award && (
                <p>
                  <strong>🏆 {publication.award}</strong>
                </p>
              )}

              {[
                { label: 'Paper', url: publication.paperUrl },
                { label: 'Code', url: publication.codeUrl },
                { label: 'Dataset', url: publication.datasetUrl },
              ].map(({ label, url }) => (
                url && (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mr-4"
                  >
                    [{label}]
                  </a>
                )
              ))}
            </article>
          </Fragment>
        ))}

        {limit && (
          <div className="btn-wrapper-right">
            <Link href="/publications">
              <a className="btn">
                Check all publications
                <AiFillCaretRight className="ml-1" />
              </a>
            </Link>
          </div>
        )}
      </div>
    <style jsx>{`
    .publication-entry {
        padding: 20px 0;
        border-bottom: 1px solid rgba(128, 128, 128, 0.25);
    }

    .publication-entry:last-of-type {
        border-bottom: none;
    }

    .publication-title {
        font-weight: 600;
        margin-bottom: 10px;
    }

    .publication-title a {
        color: inherit;
        text-decoration: none;
    }

    .publication-title a:hover,
    .publication-title a:focus-visible {
        text-decoration: underline;
    }
    `}</style>
    </section>
  );
}