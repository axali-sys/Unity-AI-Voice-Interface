export const metadata = {
  title: "Azali Bol — Professional Profile",
  description: "Professional profile of Azali Bol — mechanical and thermal engineer, analyst and independent technology creator.",
  openGraph: {
    title: "Azali Bol — Professional Profile",
    description: "Engineering, analysis, oilfield contracting experience and independent technology development.",
    siteName: "Azali Bol",
    type: "profile",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
