import MetricCard from "@/components/MetricCard";
import MigrationTimeline from "@/components/MigrationTimeline";
import {
  DASHBOARD_METRICS,
  CLAIMS_BY_DATE,
  CLAIMS_BY_DIAGNOSIS,
  MIGRATION_EVENTS,
} from "@/data/mock-data";
import { FileText, DollarSign, AlertTriangle, CheckCircle2, Archive, Database } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const PIE_COLORS = [
  "hsl(221, 83%, 53%)",
  "hsl(142, 71%, 45%)",
  "hsl(38, 92%, 50%)",
  "hsl(262, 83%, 58%)",
  "hsl(0, 72%, 51%)",
  "hsl(199, 89%, 48%)",
];

export default function DashboardPage() {
  const m = DASHBOARD_METRICS;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Migration Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Legacy mainframe data modernization — real-time pipeline overview
        </p>
      </div>

      {/* Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <MetricCard title="Total Claims" value={m.totalClaims} icon={FileText} variant="default" trend={{ value: 12, label: "vs last batch" }} />
        <MetricCard title="Claim Amount" value={`$${m.totalClaimAmount.toLocaleString()}`} icon={DollarSign} variant="success" />
        <MetricCard title="Failed Validations" value={m.failedValidations} icon={AlertTriangle} variant="warning" />
        <MetricCard title="Success Rate" value={`${m.migrationSuccessRate}%`} icon={CheckCircle2} variant="success" trend={{ value: 2.3, label: "improvement" }} />
        <MetricCard title="Processed" value={m.processedRecords} icon={Database} variant="info" />
        <MetricCard title="Archived" value={m.archivedFiles} icon={Archive} variant="default" />
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Bar chart */}
        <div className="rounded-lg border bg-card p-5 enterprise-shadow">
          <h3 className="mb-4 text-sm font-semibold">Claims by Service Date</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={CLAIMS_BY_DATE}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(0, 0%, 100%)",
                  border: "1px solid hsl(220, 13%, 91%)",
                  borderRadius: "6px",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="claims" fill="hsl(221, 83%, 53%)" radius={[4, 4, 0, 0]} name="Claims" />
              <Bar dataKey="amount" fill="hsl(142, 71%, 45%)" radius={[4, 4, 0, 0]} name="Amount ($)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart */}
        <div className="rounded-lg border bg-card p-5 enterprise-shadow">
          <h3 className="mb-4 text-sm font-semibold">Claims by Diagnosis Code</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={CLAIMS_BY_DIAGNOSIS}
                dataKey="count"
                nameKey="label"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={({ label, percent }) => `${label} (${(percent * 100).toFixed(0)}%)`}
                labelLine={false}
              >
                {CLAIMS_BY_DIAGNOSIS.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Migration Log */}
      <div className="rounded-lg border bg-card p-5 enterprise-shadow">
        <h3 className="mb-4 text-sm font-semibold">Recent Migration Log</h3>
        <MigrationTimeline events={MIGRATION_EVENTS} />
      </div>
    </div>
  );
}
