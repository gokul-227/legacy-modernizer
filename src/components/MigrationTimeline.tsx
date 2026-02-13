import { MigrationEvent } from "@/data/mock-data";
import { CheckCircle2, Clock, XCircle, Loader2 } from "lucide-react";

const statusConfig = {
  SUCCESS: { icon: CheckCircle2, className: "text-success" },
  IN_PROGRESS: { icon: Loader2, className: "text-info animate-spin" },
  FAILED: { icon: XCircle, className: "text-destructive" },
  PENDING: { icon: Clock, className: "text-muted-foreground" },
};

const stageColors: Record<string, string> = {
  UPLOAD: "bg-info/10 text-info",
  VALIDATION: "bg-warning/10 text-warning",
  TRANSFORMATION: "bg-primary/10 text-primary",
  CATALOG: "bg-success/10 text-success",
  ARCHIVE: "bg-muted text-muted-foreground",
  COMPLETE: "bg-success/10 text-success",
};

export default function MigrationTimeline({ events }: { events: MigrationEvent[] }) {
  return (
    <div className="space-y-3">
      {events.map((event, i) => {
        const { icon: StatusIcon, className } = statusConfig[event.status];
        return (
          <div key={event.id} className="flex gap-3">
            <div className="flex flex-col items-center">
              <StatusIcon className={`h-4 w-4 shrink-0 ${className}`} />
              {i < events.length - 1 && <div className="mt-1 w-px flex-1 bg-border" />}
            </div>
            <div className="flex-1 pb-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase ${stageColors[event.stage] || "bg-muted text-muted-foreground"}`}>
                  {event.stage}
                </span>
                <span className="text-xs text-muted-foreground">
                  {new Date(event.timestamp).toLocaleTimeString()}
                </span>
                {event.duration_ms !== undefined && event.duration_ms > 0 && (
                  <span className="text-xs text-muted-foreground">({(event.duration_ms / 1000).toFixed(1)}s)</span>
                )}
              </div>
              <p className="mt-1 text-sm">{event.message}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
