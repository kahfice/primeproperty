import { getStatusLabel, getSiapLabel } from "@/lib/utils";

interface StatusBadgeProps {
  status: string;
  type?: "status" | "siap";
}

export default function StatusBadge({ status, type = "status" }: StatusBadgeProps) {
  const getStyles = () => {
    if (type === "status") {
      switch (status) {
        case "in_stock":
          return "bg-status-in-stock-bg text-status-in-stock";
        case "sold_out":
          return "bg-status-sold-out-bg text-status-sold-out";
        default:
          return "bg-muted text-muted-foreground";
      }
    } else {
      switch (status) {
        case "siap_huni":
          return "bg-status-siap-huni-bg text-status-siap-huni";
        case "siap_kosong":
          return "bg-status-siap-kosong-bg text-status-siap-kosong";
        case "siap_huni_renovasi":
          return "bg-orange-50 text-orange-600";
        default:
          return "bg-muted text-muted-foreground";
      }
    }
  };

  const label = type === "status" ? getStatusLabel(status) : getSiapLabel(status);

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getStyles()}`}
    >
      {label}
    </span>
  );
}
