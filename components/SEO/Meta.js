import React from "react";
import Head from "next/head";

export default function Meta() {
  const title = "Sahil Kumar - Portfolio";
  const description = "Sahil Kumar's Portfolio Website featuring an Ubuntu 20.04 (Linux) themed interface. Built with Next.js and Tailwind CSS, showcasing projects, skills, and experience.";
  const url = "https://www.kumarsgoyal.com";
  const image = `${url}/images/logos/kumarsgoyal.png`;

  return (
    <Head>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta charSet="utf-8" />
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta name="author" content="Sahil Kumar" />
      <meta
        name="keywords"
        content="sahil kumar, kumarsgoyal, portfolio, web developer, ubuntu portfolio, linux theme, next.js, react developer, full stack developer"
      />
      <meta name="robots" content="index, follow" />
      <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
      <meta name="language" content="English" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="theme-color" content="#E95420" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content="Sahil Kumar Portfolio" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:creator" content="@kumarsgoyal" />

      {/* Canonical URL */}
      <link rel="canonical" href={url} />

      {/* Favicon */}
      <link rel="icon" href="/images/logos/kumarsgoyal.png" />
      <link rel="apple-touch-icon" href="/images/logos/kumarsgoyal.png" />

      {/* PWA Manifest */}
      <link rel="manifest" href="/manifest.json" />

      {/* Fonts */}
      <link
        rel="preload"
        href="https://fonts.googleapis.com/css2?family=Ubuntu:wght@300;400;500;700&display=swap"
        as="style"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Ubuntu:wght@300;400;500;700&display=swap"
        rel="stylesheet"
      />

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Sahil Kumar",
            url: url,
            image: image,
            sameAs: [
              "https://github.com/kumarsgoyal",
            ],
            jobTitle: "Web Developer",
            description: description,
          }),
        }}
      />
    </Head>
  );
}
