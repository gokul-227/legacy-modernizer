import { SAMPLE_VALIDATIONS, COPYBOOK_SCHEMA } from "@/data/mock-data";
import { CheckCircle2, XCircle, ShieldCheck } from "lucide-react";

export default function ValidationPage() {
  const passed = SAMPLE_VALIDATIONS.filter((v) => v.status === "PASS").length;
  const failed = SAMPLE_VALIDATIONS.filter((v) => v.status === "FAIL").length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Validation Report</h1>
        <p className="text-sm text-muted-foreground">
          Schema validation results against COBOL copybook definition
        </p>
      </div>

      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="flex items-center gap-3 rounded-lg border bg-card p-4 enterprise-shadow">
          <ShieldCheck className="h-5 w-5 text-primary" />
          <div>
            <p className="text-lg font-bold">{SAMPLE_VALIDATIONS.length}</p>
            <p className="text-xs text-muted-foreground">Total Checks</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-lg border bg-card p-4 enterprise-shadow">
          <CheckCircle2 className="h-5 w-5 text-success" />
          <div>
            <p className="text-lg font-bold">{passed}</p>
            <p className="text-xs text-muted-foreground">Passed</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-lg border bg-card p-4 enterprise-shadow">
          <XCircle className="h-5 w-5 text-destructive" />
          <div>
            <p className="text-lg font-bold">{failed}</p>
            <p className="text-xs text-muted-foreground">Failed</p>
          </div>
        </div>
      </div>

      {/* Validation results */}
      <div className="rounded-lg border bg-card enterprise-shadow">
        <div className="border-b px-5 py-3">
          <span className="text-sm font-semibold">Validation Checks</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                {["Status", "Field", "Rule", "Message", "Record"].map((h) => (
                  <th key={h} className="px-4 py-2 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SAMPLE_VALIDATIONS.map((v, i) => (
                <tr key={i} className="border-b last:border-0 hover:bg-muted/30">
                  <td className="px-4 py-2">
                    {v.status === "PASS" ? (
                      <CheckCircle2 className="h-4 w-4 text-success" />
                    ) : (
                      <XCircle className="h-4 w-4 text-destructive" />
                    )}
                  </td>
                  <td className="px-4 py-2 font-mono text-xs">{v.field}</td>
                  <td className="px-4 py-2">
                    <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px]">{v.rule}</span>
                  </td>
                  <td className="px-4 py-2 text-xs">{v.message}</td>
                  <td className="px-4 py-2 font-mono text-xs text-muted-foreground">{v.record_id || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Copybook schema */}
      <div className="rounded-lg border bg-card enterprise-shadow">
        <div className="border-b px-5 py-3">
          <span className="text-sm font-semibold">COBOL Copybook Schema — {COPYBOOK_SCHEMA.name}</span>
          <span className="ml-2 text-xs text-muted-foreground">Record Length: {COPYBOOK_SCHEMA.record_length} bytes</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                {["Field", "Type", "Offset", "Length", "Description"].map((h) => (
                  <th key={h} className="px-4 py-2 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COPYBOOK_SCHEMA.fields.map((f) => (
                <tr key={f.name} className="border-b last:border-0 hover:bg-muted/30">
                  <td className="px-4 py-2 font-mono text-xs font-medium">{f.name}</td>
                  <td className="px-4 py-2 font-mono text-xs text-muted-foreground">{f.type}</td>
                  <td className="px-4 py-2 text-xs">{f.offset}</td>
                  <td className="px-4 py-2 text-xs">{f.length}</td>
                  <td className="px-4 py-2 text-xs text-muted-foreground">{f.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
