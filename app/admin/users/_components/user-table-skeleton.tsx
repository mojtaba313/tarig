import { Skeleton } from "@/components/ui";
import { Glass } from "@/components/glass";

export function UserTableSkeleton() {
  return (
    <Glass className="rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-(--glass-border)">
              {Array.from({ length: 7 }).map((_, i) => (
                <th key={i} className="p-4">
                  <Skeleton className="h-3 w-16 rounded-md" />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 8 }).map((_, i) => (
              <tr key={i} className="border-b border-(--glass-border) last:border-0">
                {Array.from({ length: 7 }).map((_, j) => (
                  <td key={j} className="p-4">
                    <Skeleton className="h-4 w-20 rounded-md" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Glass>
  );
}
