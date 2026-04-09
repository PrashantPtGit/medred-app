export type ReportStatus = "processing" | "ready" | "error";

export interface Report {
  id: string;
  name: string;
  uploadedAt: string;
  status: ReportStatus;
  fileType: "pdf" | "image";
  fileSizeBytes: number;
  summary?: string;
}
