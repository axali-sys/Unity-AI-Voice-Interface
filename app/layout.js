import { getPublicAppUrl } from "../lib/public-app-url.mjs";

const appOrigin = getPublicAppUrl();

export const metadata = {
  metadataBase: new URL(appOrigin),
  title: "Axaliai — General AI Infrastructure",
  description: "Axaliai is an evolving AI infrastructure ecosystem for connected intelligence, orchestration and interoperability.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Axaliai Assistant",
    description: "AI assistant interface for the Axaliai XParallel project",
    url: "/",
    siteName: "Axaliai",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
