import RouteShell from "@/components/RouteShell";

export default function EnglishLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RouteShell locale="en">{children}</RouteShell>;
}
