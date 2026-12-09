import type { ApplicationStatus } from "../../features/applications/types/application.types";
import type { JobStatus } from "../../features/jobs/types/job.types";
import type { AccountStatus } from "../../features/users/types/user.types";

export type PresentedStatus = AccountStatus | JobStatus | ApplicationStatus;

export const statusLabel: Record<PresentedStatus, string> = {
  ACTIVE: "Active",
  SUSPENDED: "Suspended",
  OPEN: "Live",
  DRAFT: "Draft",
  CLOSED: "Closed",
  PENDING: "Pending",
  REVIEWING: "Reviewing",
  SHORTLISTED: "Shortlisted",
  ACCEPTED: "Accepted",
  REJECTED: "Rejected",
  WITHDRAWN: "Withdrawn",
};

export const statusClass: Record<PresentedStatus, string> = {
  ACTIVE: "bg-(--success-bg) text-(--success)",
  SUSPENDED: "bg-(--danger-bg) text-(--danger)",
  OPEN: "bg-(--success-bg) text-(--success)",
  DRAFT: "bg-(--warning-bg) text-(--warning)",
  CLOSED: "bg-(--danger-bg) text-(--danger)",
  PENDING: "bg-(--warning-bg) text-(--warning)",
  REVIEWING: "bg-(--primary-light) text-(--primary)",
  SHORTLISTED: "bg-(--accent-light) text-(--accent)",
  ACCEPTED: "bg-(--success-bg) text-(--success)",
  REJECTED: "bg-(--danger-bg) text-(--danger)",
  WITHDRAWN: "bg-(--bg) text-(--text-muted)",
};

export const candidateApplicationLabel: Record<ApplicationStatus, string> = {
  PENDING: "Applied",
  REVIEWING: "In Review",
  SHORTLISTED: "Interview",
  ACCEPTED: "Offer",
  REJECTED: "Rejected",
  WITHDRAWN: "Withdrawn",
};

export const candidateApplicationClass: Record<ApplicationStatus, string> = {
  PENDING: "bg-(--bg) text-(--text-secondary)",
  REVIEWING: "bg-(--warning-bg) text-(--warning)",
  SHORTLISTED: "bg-(--accent-light) text-(--accent)",
  ACCEPTED: "bg-(--success-bg) text-(--success)",
  REJECTED: "bg-(--danger-bg) text-(--danger)",
  WITHDRAWN: "bg-slate-200 text-(--text-muted)",
};

export const recruiterJobLabel: Record<JobStatus, string> = {
  OPEN: "Open",
  DRAFT: "Draft",
  CLOSED: "Closed",
};

export const recruiterJobClass: Record<JobStatus, string> = {
  OPEN: "bg-(--success-bg) text-(--success)",
  DRAFT: "bg-(--border) text-(--text-secondary)",
  CLOSED: "bg-(--danger-bg) text-(--danger)",
};
