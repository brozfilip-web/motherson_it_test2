export const metadata = { title: "Digitální dovednosti – Motherson" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="cs"><body>{children}</body></html>);
}