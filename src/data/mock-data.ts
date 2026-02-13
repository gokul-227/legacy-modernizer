export interface ClaimRecord {
  claim_id: string;
  member_id: string;
  provider_id: string;
  diagnosis_code: string;
  service_date: string;
  claim_amount: number;
  processing_status: "PROCESSED" | "PENDING" | "REJECTED" | "INVALID";
}

export interface ValidationResult {
  field: string;
  rule: string;
  status: "PASS" | "FAIL";
  message: string;
  record_id?: string;
}

export interface MigrationEvent {
  id: string;
  timestamp: string;
  stage: string;
  status: "SUCCESS" | "IN_PROGRESS" | "FAILED" | "PENDING";
  message: string;
  duration_ms?: number;
}

export interface DashboardMetrics {
  totalClaims: number;
  totalClaimAmount: number;
  failedValidations: number;
  migrationSuccessRate: number;
  processedRecords: number;
  archivedFiles: number;
}

export const SAMPLE_CLAIMS: ClaimRecord[] = [
  { claim_id: "CLM-2024-00001", member_id: "MBR-10234", provider_id: "PRV-5001", diagnosis_code: "J06.9", service_date: "2024-01-15", claim_amount: 1250.00, processing_status: "PROCESSED" },
  { claim_id: "CLM-2024-00002", member_id: "MBR-10235", provider_id: "PRV-5002", diagnosis_code: "M54.5", service_date: "2024-01-18", claim_amount: 3400.50, processing_status: "PROCESSED" },
  { claim_id: "CLM-2024-00003", member_id: "MBR-10236", provider_id: "PRV-5003", diagnosis_code: "E11.9", service_date: "2024-02-01", claim_amount: 890.25, processing_status: "PROCESSED" },
  { claim_id: "CLM-2024-00004", member_id: "MBR-10237", provider_id: "PRV-5001", diagnosis_code: "I10", service_date: "2024-02-14", claim_amount: 560.00, processing_status: "PENDING" },
  { claim_id: "CLM-2024-00005", member_id: "MBR-10238", provider_id: "PRV-5004", diagnosis_code: "J06.9", service_date: "2024-02-22", claim_amount: 2100.75, processing_status: "PROCESSED" },
  { claim_id: "CLM-2024-00006", member_id: "MBR-10239", provider_id: "PRV-5002", diagnosis_code: "K21.0", service_date: "2024-03-05", claim_amount: 1780.00, processing_status: "PROCESSED" },
  { claim_id: "CLM-2024-00007", member_id: "MBR-10240", provider_id: "PRV-5005", diagnosis_code: "M54.5", service_date: "2024-03-12", claim_amount: 4500.00, processing_status: "REJECTED" },
  { claim_id: "CLM-2024-00008", member_id: "", provider_id: "PRV-5003", diagnosis_code: "E11.9", service_date: "2024-03-20", claim_amount: -150.00, processing_status: "INVALID" },
  { claim_id: "CLM-2024-00009", member_id: "MBR-10242", provider_id: "PRV-5001", diagnosis_code: "J18.9", service_date: "2024-04-01", claim_amount: 6200.00, processing_status: "PROCESSED" },
  { claim_id: "CLM-2024-00010", member_id: "MBR-10243", provider_id: "PRV-5004", diagnosis_code: "I10", service_date: "2024-04-10", claim_amount: 980.50, processing_status: "PROCESSED" },
];

export const SAMPLE_VALIDATIONS: ValidationResult[] = [
  { field: "record_count", rule: "COUNT_CHECK", status: "PASS", message: "Record count matches: 10 records found" },
  { field: "claim_id", rule: "NOT_NULL", status: "PASS", message: "All claim_id fields are populated" },
  { field: "member_id", rule: "NOT_NULL", status: "FAIL", message: "Null member_id found in record CLM-2024-00008", record_id: "CLM-2024-00008" },
  { field: "claim_amount", rule: "POSITIVE_VALUE", status: "FAIL", message: "Negative claim_amount (-150.00) in record CLM-2024-00008", record_id: "CLM-2024-00008" },
  { field: "diagnosis_code", rule: "FORMAT_CHECK", status: "PASS", message: "All diagnosis codes match ICD-10 format" },
  { field: "service_date", rule: "DATE_FORMAT", status: "PASS", message: "All dates in valid YYYY-MM-DD format" },
  { field: "claim_amount", rule: "TOTAL_RECONCILIATION", status: "PASS", message: "Total claim amount reconciled: $21,712.00" },
  { field: "processing_status", rule: "ENUM_CHECK", status: "PASS", message: "All status values are valid enum members" },
  { field: "provider_id", rule: "NOT_NULL", status: "PASS", message: "All provider_id fields are populated" },
  { field: "schema", rule: "COPYBOOK_MATCH", status: "PASS", message: "Data schema matches COBOL copybook definition" },
];

export const MIGRATION_EVENTS: MigrationEvent[] = [
  { id: "evt-001", timestamp: "2024-04-10T09:00:00Z", stage: "UPLOAD", status: "SUCCESS", message: "Legacy file uploaded to S3 raw bucket", duration_ms: 1200 },
  { id: "evt-002", timestamp: "2024-04-10T09:00:02Z", stage: "VALIDATION", status: "SUCCESS", message: "Schema validation initiated via Lambda", duration_ms: 3400 },
  { id: "evt-003", timestamp: "2024-04-10T09:00:06Z", stage: "VALIDATION", status: "SUCCESS", message: "Copybook schema matched — 8/10 records valid", duration_ms: 2100 },
  { id: "evt-004", timestamp: "2024-04-10T09:00:08Z", stage: "TRANSFORMATION", status: "SUCCESS", message: "AWS Glue ETL job started — CSV to Parquet conversion", duration_ms: 15000 },
  { id: "evt-005", timestamp: "2024-04-10T09:00:23Z", stage: "TRANSFORMATION", status: "SUCCESS", message: "Parquet files written to S3 processed bucket", duration_ms: 800 },
  { id: "evt-006", timestamp: "2024-04-10T09:00:24Z", stage: "CATALOG", status: "SUCCESS", message: "Athena table created in Glue Data Catalog", duration_ms: 2200 },
  { id: "evt-007", timestamp: "2024-04-10T09:00:26Z", stage: "ARCHIVE", status: "SUCCESS", message: "Raw file archived with lifecycle policy tag", duration_ms: 500 },
  { id: "evt-008", timestamp: "2024-04-10T09:00:27Z", stage: "COMPLETE", status: "SUCCESS", message: "Migration pipeline completed successfully", duration_ms: 0 },
];

export const DASHBOARD_METRICS: DashboardMetrics = {
  totalClaims: 10,
  totalClaimAmount: 21712.00,
  failedValidations: 2,
  migrationSuccessRate: 96.8,
  processedRecords: 8,
  archivedFiles: 3,
};

export const CLAIMS_BY_DATE = [
  { date: "Jan 2024", claims: 2, amount: 4650.50 },
  { date: "Feb 2024", claims: 3, amount: 3551.00 },
  { date: "Mar 2024", claims: 3, amount: 6130.00 },
  { date: "Apr 2024", claims: 2, amount: 7180.50 },
];

export const CLAIMS_BY_DIAGNOSIS = [
  { code: "J06.9", label: "Acute Upper Resp Infection", count: 2, amount: 3350.75 },
  { code: "M54.5", label: "Low Back Pain", count: 2, amount: 7900.50 },
  { code: "E11.9", label: "Type 2 Diabetes", count: 2, amount: 740.25 },
  { code: "I10", label: "Essential Hypertension", count: 2, amount: 1540.50 },
  { code: "K21.0", label: "GERD", count: 1, amount: 1780.00 },
  { code: "J18.9", label: "Pneumonia", count: 1, amount: 6200.00 },
];

export const COPYBOOK_SCHEMA = {
  name: "HEALTHCARE-CLAIMS-RECORD",
  version: "1.0",
  record_length: 256,
  fields: [
    { name: "CLAIM-ID", type: "PIC X(16)", offset: 0, length: 16, description: "Unique claim identifier" },
    { name: "MEMBER-ID", type: "PIC X(10)", offset: 16, length: 10, description: "Member identifier" },
    { name: "PROVIDER-ID", type: "PIC X(10)", offset: 26, length: 10, description: "Provider identifier" },
    { name: "DIAG-CODE", type: "PIC X(8)", offset: 36, length: 8, description: "ICD-10 diagnosis code" },
    { name: "SERVICE-DATE", type: "PIC X(10)", offset: 44, length: 10, description: "Date of service (YYYY-MM-DD)" },
    { name: "CLAIM-AMT", type: "PIC 9(7)V99", offset: 54, length: 9, description: "Claim amount in USD" },
    { name: "PROC-STATUS", type: "PIC X(10)", offset: 63, length: 10, description: "Processing status" },
  ],
};

export const SAMPLE_QUERIES = [
  { label: "All Claims", query: "SELECT * FROM healthcare_claims LIMIT 100;" },
  { label: "Total by Diagnosis", query: "SELECT diagnosis_code, COUNT(*) as claim_count, SUM(claim_amount) as total_amount\nFROM healthcare_claims\nGROUP BY diagnosis_code\nORDER BY total_amount DESC;" },
  { label: "Failed Records", query: "SELECT * FROM healthcare_claims\nWHERE processing_status = 'INVALID' OR processing_status = 'REJECTED';" },
  { label: "Monthly Summary", query: "SELECT DATE_TRUNC('month', service_date) as month,\n  COUNT(*) as claims,\n  SUM(claim_amount) as total\nFROM healthcare_claims\nGROUP BY 1 ORDER BY 1;" },
];
