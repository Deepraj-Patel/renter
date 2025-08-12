import { Html, Head, Main, NextScript } from "next/document";
import Image from "next/image"

export default function Document() {
  return (
    <Html lang="en">
      <Head>
         <link rel='icon' href='/logo1.png'></link>
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
