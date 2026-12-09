export type WorkMode = "REMOTE" | "ONSITE" | "HYBRID";
export type EmploymentType =
  | "FULL_TIME"
  | "PART_TIME"
  | "CONTRACT"
  | "INTERNSHIP";
export type ExperienceLevel = "ENTRY" | "MID" | "SENIOR" | "LEAD";
export type JobStatus = "OPEN" | "DRAFT" | "CLOSED";

export interface Job {
  id: string;

  title: string;
  description: string;

  salaryMin: number | null;
  salaryMax: number | null;
  currency: string;

  location: string;

  workMode: WorkMode;

  employmentType: EmploymentType;

  experienceLevel: ExperienceLevel;

  skills: string[];

  openings: number | null;

  deadline: string | null;

  featured: boolean;

  status: JobStatus;

  recruiterId: string;

  recruiter?: {
    id: string;
    firstName: string;
    lastName: string;
    avatar?: string | null;
    recruiterProfile?: {
      companyName?: string | null;
      companyLogo?: string | null;
      companyWebsite?: string | null;
    } | null;
  };
  applicationsCount?: number;
  createdAt: string;
  updatedAt: string;
}

export type JobFormValues = {
  title: string;
  description: string;
  salaryMin: number | null;
  salaryMax: number | null;
  currency: string;
  location: string;
  workMode: WorkMode;
  employmentType: EmploymentType;
  experienceLevel: ExperienceLevel;
  skills: string[];
  deadline: string;
  openings: number | null;
  featured: boolean;
};

export type UpdateJobStatusPayload = {
  jobId: string;
  status: JobStatus;
};
export interface JobFilters {
  status?: JobStatus;
  location?: string;
  workMode?: WorkMode;
  employmentType?: EmploymentType;
  experienceLevel?: ExperienceLevel;
  skills?: string[];
  minSalary?: number;
  maxSalary?: number;
  currency?: string;
  featuredOnly?: boolean;
  sort?: "relevant" | "newest" | "salary_desc";
}
export interface AdminJobFilters extends JobFilters {
  status?: JobStatus;
}
