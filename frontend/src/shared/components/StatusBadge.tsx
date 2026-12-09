import {
  statusClass,
  statusLabel,
  type PresentedStatus,
} from "../utils/statusMaps";

function StatusBadge({
  status,
  label,
  className = "",
}: {
  status: PresentedStatus;
  label?: string;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${statusClass[status]} ${className}`}
    >
      {label ?? statusLabel[status]}
    </span>
  );
}

export default StatusBadge;
