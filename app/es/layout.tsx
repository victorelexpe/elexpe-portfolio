// The root layout sets <html lang="en">; this marks the Spanish pages as Spanish.
export default function SpanishLayout({ children }: { children: React.ReactNode }) {
  return <div lang="es">{children}</div>;
}
