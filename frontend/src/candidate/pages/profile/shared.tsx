import { Pencil } from "lucide-react";
import { iconBtn } from "./profileShared";

export function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-[var(--text-secondary)]">
        {label}
      </label>
      {children}
    </div>
  );
}

export function Title({
  children,
  onEdit,
}: {
  children: React.ReactNode;
  onEdit?: () => void;
}) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
        {children}
      </h3>
      {onEdit && (
        <button aria-label="Edit" onClick={onEdit} className={iconBtn}>
          <Pencil className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
