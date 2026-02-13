import MigrationTimeline from "@/components/MigrationTimeline";
import { MIGRATION_EVENTS } from "@/data/mock-data";
import { Activity, CheckCircle2, Clock, XCircle } from "lucide-react";

export default function MigrationPage() {
  const completed = MIGRATION_EVENTS.filter((e) => e.status === "SUCCESS").length;
  const total = MIGRATION_EVENTS.length;
  const totalDuration = MIGRATION_EVENTS.reduce((s, e) => s + (e.duration_ms || 0), 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Migration Status</h1>
        <p className="text-sm text-muted-foreground">
          End-to-end pipeline tracking — S3 → Lambda → Glue → Athena
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="flex items-center gap-3 rounded-lg border bg-card p-4 enterprise-shadow">
          <CheckCircle2 className="h-5 w-5 text-success" />
          <div>
            <p className="text-lg font-bold">{completed}/{total}</p>
            <p className="text-xs text-muted-foreground">Stages Completed</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-lg border bg-card p-4 enterprise-shadow">
          <Clock className="h-5 w-5 text-info" />
          <div>
            <p className="text-lg font-bold">{(totalDuration / 1000).toFixed(1)}s</p>
            <p className="text-xs text-muted-foreground">Total Pipeline Duration</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-lg border bg-card p-4 enterprise-shadow">
          <Activity className="h-5 w-5 text-primary" />
          <div>
            <p className="text-lg font-bold">Completed</p>
            <p className="text-xs text-muted-foreground">Pipeline Status</p>
          </div>
        </div>
      </div>

      {/* Pipeline stages */}
      <div className="rounded-lg border bg-card p-6 enterprise-shadow">
        <h3 className="mb-1 text-sm font-semibold">Pipeline Execution Log</h3>
        <p className="mb-5 text-xs text-muted-foreground">
          Batch ID: BATCH-2024-04-10-001 • Started: {new Date(MIGRATION_EVENTS[0].timestamp).toLocaleString()}
        </p>
        <MigrationTimeline events={MIGRATION_EVENTS} />
      </div>

      {/* Architecture */}
      <div className="rounded-lg border bg-card p-6 enterprise-shadow">
        <h3 className="mb-3 text-sm font-semibold">Pipeline Architecture</h3>
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
          {["S3 Raw Bucket", "→", "Lambda Validator", "→", "Glue ETL Job", "→", "S3 Processed", "→", "Athena Table", "→", "S3 Archive"].map(
            (step, i) =>
              step === "→" ? (
                <span key={i} className="text-muted-foreground">→</span>
              ) : (
                <span key={i} className="rounded-md border bg-muted px-3 py-1.5 font-medium">
                  {step}
                </span>
              )
          )}
        </div>
      </div>
    </div>
  );
}
