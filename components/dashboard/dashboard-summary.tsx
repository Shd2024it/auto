import { StatsCard } from "@/components/TotalPCsCard";

interface DashboardSummaryProps {
  totalPCs: number;
  available: number;
  unavailable: number;
  totalFiles: number;
}

export function DashboardSummary({
  totalPCs,
  available,
  unavailable,
  totalFiles,
}: DashboardSummaryProps) {
  const average = totalFiles / 39;

  return (
    <section className="grid grid-cols-2 gap-2 sm:gap-5 xl:grid-cols-5">
      <StatsCard
        title="COMPUTERS"
        value={totalPCs}
        subtitle="AUTO1 – AUTO39 PC"
        type="total"
      />

      <StatsCard
        title="ONLINE"
        value={available}
        subtitle="Successfully connected "
        type="online"
      />

      <StatsCard
        title="OFFLINE"
        value={unavailable}
        subtitle="Connection unavailable"
        type="offline"
      />

      <StatsCard
        title="TODAY FILES"
        value={totalFiles}
        subtitle="Today's INI files"
        type="files"
      />

      <StatsCard
        title="AVERAGE FILES"
        value={average}
        subtitle="Today's files per 39 PCs"
        type="average"
      />
    </section>
  );
}
