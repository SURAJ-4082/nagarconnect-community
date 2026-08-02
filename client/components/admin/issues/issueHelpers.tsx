import { MdVerified } from "react-icons/md";

export function VerifiedBadge({ role }: { role?: string }) {
  if (role !== "admin") return null;
  return <MdVerified className="text-blue-500 flex-shrink-0" size={14} />;
}

export const statusColors: Record<string, string> = {
  Submitted: "bg-blue-100 text-blue-700",
  Assigned: "bg-purple-100 text-purple-700",
  "In Progress": "bg-amber-100 text-amber-700",
  Resolved: "bg-green-100 text-green-700",
  Closed: "bg-gray-100 text-gray-600",
};

export const priorityColors: Record<string, string> = {
  High: "bg-red-100 text-red-600",
  Medium: "bg-amber-100 text-amber-600",
  Low: "bg-green-100 text-green-600",
};

export function Badge({
  label,
  colorClass,
}: {
  label: string;
  colorClass: string;
}) {
  return (
    <span
      className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${colorClass}`}
    >
      {label}
    </span>
  );
}

export function Avatar({ src, name }: { src?: string; name?: string }) {
  const initials =
    name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "?";
  if (src)
    return (
      <img src={src} className="w-7 h-7 rounded-full object-cover" alt={name} />
    );
  return (
    <div className="w-7 h-7 rounded-full bg-navyDark text-white text-xs flex items-center justify-center font-semibold flex-shrink-0">
      {initials}
    </div>
  );
}
