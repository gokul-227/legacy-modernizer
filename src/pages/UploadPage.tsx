import { useState, useCallback } from "react";
import { Upload, FileText, CheckCircle2, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SAMPLE_CLAIMS } from "@/data/mock-data";
import { toast } from "sonner";

type UploadState = "idle" | "uploading" | "validating" | "complete";

export default function UploadPage() {
  const [state, setState] = useState<UploadState>("idle");
  const [fileName, setFileName] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const simulateUpload = useCallback((name: string) => {
    setFileName(name);
    setState("uploading");
    setTimeout(() => {
      setState("validating");
      setTimeout(() => {
        setState("complete");
        toast.success("File uploaded and validated successfully");
      }, 2000);
    }, 1500);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) simulateUpload(file.name);
    },
    [simulateUpload]
  );

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) simulateUpload(file.name);
    },
    [simulateUpload]
  );

  const handleDemoUpload = useCallback(() => {
    simulateUpload("legacy_claims_data.csv");
  }, [simulateUpload]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Data Upload</h1>
        <p className="text-sm text-muted-foreground">
          Upload legacy mainframe data files for migration processing
        </p>
      </div>

      {/* Upload zone */}
      <div
        className={`flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-12 transition-colors ${
          dragOver ? "border-primary bg-primary/5" : "border-border"
        }`}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        {state === "idle" && (
          <>
            <Upload className="mb-4 h-10 w-10 text-muted-foreground" />
            <p className="mb-2 text-sm font-medium">Drop legacy data file here</p>
            <p className="mb-4 text-xs text-muted-foreground">
              CSV, fixed-width, or EBCDIC-converted formats supported
            </p>
            <div className="flex gap-3">
              <label>
                <input type="file" className="hidden" accept=".csv,.txt,.dat" onChange={handleFileSelect} />
                <Button variant="outline" className="cursor-pointer" asChild>
                  <span>Browse Files</span>
                </Button>
              </label>
              <Button onClick={handleDemoUpload}>Use Sample Data</Button>
            </div>
          </>
        )}

        {state === "uploading" && (
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            <p className="text-sm font-medium">Uploading to S3 raw bucket…</p>
            <p className="text-xs text-muted-foreground">{fileName}</p>
          </div>
        )}

        {state === "validating" && (
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-pulse-subtle rounded-full bg-warning/20 p-1.5">
              <AlertTriangle className="h-full w-full text-warning" />
            </div>
            <p className="text-sm font-medium">Running schema validation via Lambda…</p>
          </div>
        )}

        {state === "complete" && (
          <div className="flex flex-col items-center gap-3">
            <CheckCircle2 className="h-10 w-10 text-success" />
            <p className="text-sm font-medium">Upload & validation complete</p>
            <p className="text-xs text-muted-foreground">{fileName} — 10 records ingested</p>
            <Button variant="outline" onClick={() => { setState("idle"); setFileName(null); }}>
              Upload Another File
            </Button>
          </div>
        )}
      </div>

      {/* Preview table */}
      {state === "complete" && (
        <div className="rounded-lg border bg-card enterprise-shadow">
          <div className="flex items-center gap-2 border-b px-5 py-3">
            <FileText className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-semibold">Data Preview</span>
            <span className="ml-auto text-xs text-muted-foreground">10 records</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  {["Claim ID", "Member", "Provider", "Diagnosis", "Date", "Amount", "Status"].map((h) => (
                    <th key={h} className="px-4 py-2 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SAMPLE_CLAIMS.map((c) => (
                  <tr key={c.claim_id} className="border-b last:border-0 hover:bg-muted/30">
                    <td className="px-4 py-2 font-mono text-xs">{c.claim_id}</td>
                    <td className="px-4 py-2 font-mono text-xs">{c.member_id || <span className="text-destructive">NULL</span>}</td>
                    <td className="px-4 py-2 font-mono text-xs">{c.provider_id}</td>
                    <td className="px-4 py-2 font-mono text-xs">{c.diagnosis_code}</td>
                    <td className="px-4 py-2 text-xs">{c.service_date}</td>
                    <td className="px-4 py-2 text-xs">${c.claim_amount.toFixed(2)}</td>
                    <td className="px-4 py-2">
                      <StatusBadge status={c.processing_status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    PROCESSED: "bg-success/10 text-success",
    PENDING: "bg-warning/10 text-warning",
    REJECTED: "bg-destructive/10 text-destructive",
    INVALID: "bg-destructive/10 text-destructive",
  };
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${styles[status] || "bg-muted text-muted-foreground"}`}>
      {status}
    </span>
  );
}
