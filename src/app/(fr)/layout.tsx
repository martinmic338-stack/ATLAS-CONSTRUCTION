import RouteShell from "@/components/RouteShell";

export default function FrenchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RouteShell locale="fr">{children}</RouteShell>;
}
