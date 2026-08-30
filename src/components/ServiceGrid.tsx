import ServiceCard from "@/components/ServiceCard";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

type ServiceGridProps = {
  large?: boolean;
  className?: string;
};

export default function ServiceGrid({ large = false, className }: ServiceGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-6 md:grid-cols-2",
        large && "lg:grid-cols-2",
        !large && "lg:grid-cols-4",
        className,
      )}
    >
      {services.map((service) => (
        <ServiceCard key={service.id} service={service} large={large} />
      ))}
    </div>
  );
}