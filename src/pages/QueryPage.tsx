import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SAMPLE_QUERIES, SAMPLE_CLAIMS } from "@/data/mock-data";
import { Play, Terminal, Copy } from "lucide-react";
import { toast } from "sonner";

export default function QueryPage() {
  const [query, setQuery] = useState(SAMPLE_QUERIES[0].query);
  const [results, setResults] = useState<typeof SAMPLE_CLAIMS | null>(null);
  const [running, setRunning] = useState(false);
  const [executionTime, setExecutionTime] = useState<number | null>(null);

  const runQuery = () => {
    setRunning(true);
    setResults(null);
    const start = Date.now();
    setTimeout(() => {
      setResults(SAMPLE_CLAIMS);
      setExecutionTime(Date.now() - start);
      setRunning(false);
      toast.success("Query executed successfully");
    }, 800 + Math.random() * 700);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Query Console</h1>
        <p className="text-sm text-muted-foreground">
          Run Athena SQL queries against the processed data lake
        </p>
      </div>

      {/* Preset queries */}
      <div className="flex flex-wrap gap-2">
        {SAMPLE_QUERIES.map((q) => (
          <Button
            key={q.label}
            variant={query === q.query ? "default" : "outline"}
            size="sm"
            onClick={() => setQuery(q.query)}
          >
            {q.label}
          </Button>
        ))}
      </div>

      {/* Editor */}
      <div className="rounded-lg border bg-card enterprise-shadow">
        <div className="flex items-center justify-between border-b px-4 py-2">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs font-medium">Athena SQL</span>
          </div>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => { navigator.clipboard.writeText(query); toast.info("Copied to clipboard"); }}
            >
              <Copy className="mr-1 h-3 w-3" /> Copy
            </Button>
            <Button size="sm" onClick={runQuery} disabled={running}>
              <Play className="mr-1 h-3 w-3" />
              {running ? "Running…" : "Execute"}
            </Button>
          </div>
        </div>
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          rows={6}
          className="w-full resize-none bg-transparent px-4 py-3 font-mono text-sm outline-none placeholder:text-muted-foreground"
          placeholder="SELECT * FROM healthcare_claims LIMIT 10;"
          spellCheck={false}
        />
      </div>

      {/* Results */}
      {results && (
        <div className="rounded-lg border bg-card enterprise-shadow">
          <div className="flex items-center justify-between border-b px-4 py-2">
            <span className="text-xs font-medium">{results.length} rows returned</span>
            {executionTime && (
              <span className="text-xs text-muted-foreground">
                Execution time: {(executionTime / 1000).toFixed(2)}s
              </span>
            )}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  {["claim_id", "member_id", "provider_id", "diagnosis_code", "service_date", "claim_amount", "processing_status"].map(
                    (h) => (
                      <th key={h} className="px-4 py-2 text-left font-mono text-xs font-medium text-muted-foreground">
                        {h}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                {results.map((r) => (
                  <tr key={r.claim_id} className="border-b last:border-0 hover:bg-muted/30">
                    <td className="px-4 py-1.5 font-mono text-xs">{r.claim_id}</td>
                    <td className="px-4 py-1.5 font-mono text-xs">{r.member_id || "NULL"}</td>
                    <td className="px-4 py-1.5 font-mono text-xs">{r.provider_id}</td>
                    <td className="px-4 py-1.5 font-mono text-xs">{r.diagnosis_code}</td>
                    <td className="px-4 py-1.5 font-mono text-xs">{r.service_date}</td>
                    <td className="px-4 py-1.5 font-mono text-xs">{r.claim_amount}</td>
                    <td className="px-4 py-1.5 font-mono text-xs">{r.processing_status}</td>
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
