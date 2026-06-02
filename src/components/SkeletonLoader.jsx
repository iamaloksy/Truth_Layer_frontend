import React from "react";

/**
 * SkeletonLoader — reusable skeleton shimmer blocks for loading states.
 *
 * Variants:
 *   "card"         — a stat card skeleton (default)
 *   "table-row"    — a single table row
 *   "list-item"    — a history card
 *   "chart"        — a bar/chart area
 *   "panel"        — full side panel
 */
export default function SkeletonLoader({ variant = "card", count = 1, className = "" }) {
  const items = Array.from({ length: count });

  const Shimmer = ({ w = "w-full", h = "h-4", rounded = "rounded", mt = "" }) => (
    <div className={`${w} ${h} ${rounded} ${mt} bg-slate-200 animate-pulse`} />
  );

  const renderVariant = (i) => {
    switch (variant) {
      case "table-row":
        return (
          <tr key={i} className="border-b border-slate-100">
            <td className="px-4 py-4">
              <div className="space-y-2">
                <Shimmer w="w-3/4" h="h-3" />
                <Shimmer w="w-1/4" h="h-2" />
              </div>
            </td>
            <td className="px-4 py-4"><Shimmer w="w-20" h="h-5" rounded="rounded-full" /></td>
            <td className="px-4 py-4">
              <div className="space-y-1 w-24">
                <Shimmer w="w-full" h="h-1.5" rounded="rounded-full" />
                <Shimmer w="w-8" h="h-2" />
              </div>
            </td>
            <td className="px-4 py-4 text-right"><Shimmer w="w-8" h="h-5" rounded="rounded-md" /></td>
          </tr>
        );

      case "list-item":
        return (
          <div key={i} className="glass-card p-6 rounded-xl bg-white shadow-sm space-y-4">
            <div className="flex justify-between items-start">
              <Shimmer w="w-10" h="h-10" rounded="rounded-lg" />
              <Shimmer w="w-16" h="h-5" rounded="rounded-full" />
            </div>
            <Shimmer w="w-3/4" h="h-4" />
            <Shimmer w="w-1/3" h="h-3" />
            <div className="space-y-2 pt-2">
              <Shimmer w="w-full" h="h-1.5" rounded="rounded-full" />
            </div>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <Shimmer h="h-8" rounded="rounded-lg" />
              <Shimmer h="h-8" rounded="rounded-lg" />
              <div className="col-span-2"><Shimmer h="h-8" rounded="rounded-lg" /></div>
            </div>
          </div>
        );

      case "chart":
        return (
          <div key={i} className="glass-card rounded-xl p-6 bg-white shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <div className="space-y-2">
                <Shimmer w="w-40" h="h-5" />
                <Shimmer w="w-24" h="h-3" />
              </div>
              <Shimmer w="w-24" h="h-8" rounded="rounded-lg" />
            </div>
            <div className="h-56 flex items-end gap-3 px-2 pt-4">
              {Array.from({ length: 7 }).map((_, j) => (
                <div
                  key={j}
                  className="flex-1 bg-slate-200 animate-pulse rounded-t"
                  style={{ height: `${Math.random() * 60 + 30}%` }}
                />
              ))}
            </div>
          </div>
        );

      case "panel":
        return (
          <div key={i} className="space-y-5 p-6">
            <Shimmer w="w-3/4" h="h-16" rounded="rounded-xl" />
            <div className="grid grid-cols-2 gap-3">
              <Shimmer h="h-20" rounded="rounded-xl" />
              <Shimmer h="h-20" rounded="rounded-xl" />
            </div>
            <Shimmer h="h-14" rounded="rounded-xl" />
            <Shimmer h="h-24" rounded="rounded-xl" />
            <div className="space-y-3">
              {[1, 2].map((n) => (
                <Shimmer key={n} h="h-16" rounded="rounded-xl" />
              ))}
            </div>
          </div>
        );

      case "card":
      default:
        return (
          <div key={i} className={`glass-card p-6 rounded-xl bg-white shadow-sm space-y-3 ${className}`}>
            <div className="flex justify-between items-start">
              <Shimmer w="w-10" h="h-10" rounded="rounded-lg" />
              <Shimmer w="w-12" h="h-5" rounded="rounded-full" />
            </div>
            <Shimmer w="w-24" h="h-3" />
            <Shimmer w="w-16" h="h-8" />
          </div>
        );
    }
  };

  if (variant === "table-row") {
    return <>{items.map((_, i) => renderVariant(i))}</>;
  }

  return (
    <div
      className={
        variant === "list-item"
          ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          : variant === "card"
          ? `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-${Math.min(count, 4)} gap-6 ${className}`
          : "space-y-4"
      }
    >
      {items.map((_, i) => renderVariant(i))}
    </div>
  );
}
