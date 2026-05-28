export const metadata = {
  title: "Emergency Fund Calculator | How Much Should You Save?",
  description: "Calculate how much emergency savings you need based on your monthly essential expenses. See your target, progress, and how fast you can get there.",

  alternates: {
    canonical: "https://www.emergencysavingscalculator.com",
  },

  openGraph: {
    title: "Emergency Fund Calculator | How Much Should You Save?",
    description: "Calculate how much emergency savings you need based on your monthly essential expenses. See your target, progress, and how fast you can get there.",
    url: "https://www.emergencysavingscalculator.com",
    siteName: "MoneyWise Calculators",
    images: [
      {
        url: "https://www.emergencysavingscalculator.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Emergency Fund Calculator — How much should you save?",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Emergency Fund Calculator | How Much Should You Save?",
    description: "Calculate how much emergency savings you need based on your monthly essential expenses.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  authors: [{ name: "David Graham" }],
  creator: "MoneyWise Calculators",
  publisher: "MoneyWise Calculators",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3475627763908800"
          crossOrigin="anonymous"
        ></script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "Emergency Fund Calculator",
              description: "Free tool to calculate how much emergency savings you need based on your monthly essential expenses.",
              url: "https://www.emergencysavingscalculator.com",
              applicationCategory: "FinanceApplication",
              operatingSystem: "All",
              browserRequirements: "Requires JavaScript",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD"
              },
              author: {
                "@type": "Organization",
                name: "MoneyWise Calculators",
                url: "https://moneywisecalculator.com"
              }
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}