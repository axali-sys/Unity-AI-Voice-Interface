export const metadata = {
  title: "Axaliai — General AI Infrastructure",
  description: "Axaliai is an evolving AI infrastructure ecosystem for connected intelligence, orchestration and interoperability.",
  openGraph: {
    title: "Axaliai — General AI Infrastructure",
    description: "An evolving ecosystem for connected intelligence, orchestration and interoperability.",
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
