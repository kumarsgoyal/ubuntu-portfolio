import React from "react";
import Head from "next/head";

export default function Meta() {
  return (
    <Head>
      /* Primary Meta Tags */
      <title>Sahil Kumar - Portfolio </title>
      <meta charSet="utf-8" />
      <meta name="title" content="Sahil Kumar - Portfolio " />
      <meta
        name="description"
        content="Sahil Kumar Portfolio Website. Made with Ubuntu 20.4 (Linux) theme by Next.js and Tailwind CSS."
      />
      <meta name="author" content="Sahil Kumar" />
      <meta
        name="keywords"
        content="sahil kumar, kumarsgoyal's portfolio, kumarsgoyal linux, ubuntu portfolio"
      />
      <meta name="robots" content="index, follow" />
      <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
      <meta name="language" content="English" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="theme-color" content="#E95420" />
      <link rel="icon" href="images/logos/kumarsgoyal.png" />
      <link
        rel="preload"
        href="https://fonts.googleapis.com/css2?family=Ubuntu:wght@300;400;500;700&display=swap"
        as="style"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Ubuntu:wght@300;400;500;700&display=swap"
        rel="stylesheet"
      ></link>
    </Head>
  );
}
