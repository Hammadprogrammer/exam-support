import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/share-component/navbar/navbar";
import Footer from "@/share-component/footer/footer";
import WhatsAppButton from "@/share-component/whatsapp/whatsapp";
import LazyHydrate from "@/share-component/lazy-hydrate/lazy-hydrate";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";

export const metadata: Metadata = {
  metadataBase: new URL('https://www.examsupportonline.com'),
  title: "Exam Support Online",
  description: "Get expert assistance for your classes and assignments with Exam Support Online.",
  // Client ka Google Search Console verification code
  verification: {
    google: [
      "NjsN1R8i6zRwFRZ1nji4enhGyduvbPwOAWKLT7UZ6xk",
      "1UXgSHmvgdYp_baSpiNSYMz2gsXI5ytaQ2RkH5Idzh0",
    ],
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  }
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Exam Support Online",
  "alternateName": "Exam Support Online",
  "url": "https://www.examsupportonline.com/",
  "logo": "https://www.examsupportonline.com/websitelogo.png",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+12029886585",
    "contactType": "customer service",
    "areaServed": "US",
    "availableLanguage": "en",
  },
  "sameAs": [
    "https://www.facebook.com/ExamSupportOnline",
    "https://www.instagram.com/exam_support_online",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-US">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="antialiased">
        <noscript>
          <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-W9SX9Z3L" height="0" width="0" style={{ display: "none", visibility: "hidden" }} />
        </noscript>
        <AppRouterCacheProvider>
          <Navbar />
          {children}
          <LazyHydrate className="cv-auto">
            <Footer />
          </LazyHydrate>
        </AppRouterCacheProvider>
        <WhatsAppButton />
        <Script id="third-party" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
            var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
            (function () {
              var loaded = false, events = ['scroll', 'pointerdown', 'touchstart', 'keydown', 'mousemove'];
              function inject(src, attrs) {
                var s = document.createElement('script');
                s.async = true;
                s.src = src;
                for (var k in attrs) s.setAttribute(k, attrs[k]);
                document.head.appendChild(s);
              }
              function load() {
                if (loaded) return;
                loaded = true;
                events.forEach(function (e) { window.removeEventListener(e, load); });
                inject('https://www.googletagmanager.com/gtm.js?id=GTM-W9SX9Z3L', {});
                inject('https://embed.tawk.to/6b0cd85049850b3cb77c4f6d/1k8l2puvt', { charset: 'UTF-8', crossorigin: '*' });
              }
              events.forEach(function (e) { window.addEventListener(e, load, { passive: true }); });
            })();
          `}
        </Script>
      </body>
    </html>
  );
}