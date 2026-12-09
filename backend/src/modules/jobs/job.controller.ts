import { Request, Response } from "express";
import {
  getPublicJobsService,
  getJobService,
  createJobService,
  deleteJobService,
  updateJobService,
  getRecruiterJobsService,
  updateJobStatusService,
  saveJobService,
  getSavedJobsService,
  getAdminJobsService,
  getCandidateJobsService,
} from "./job.service.js";
import { jobFiltersSchema } from "./job.types.js";
import { parsePagination } from "../../utils/pagination.js";
export const getPublicJobsController = async (req: Request, res: Response) => {
  const { page, limit: pageSize } = parsePagination(req.query, {
    limitKey: "pageSize",
  });
  const search = req.query.search as string | undefined;

  const parsed = jobFiltersSchema.safeParse(req.query);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid filter parameters",
      errors: parsed.error.flatten().fieldErrors,
    });
  }

  const result = await getPublicJobsService(
    page,
    pageSize,
    search,
    parsed.data,
  );

  res.status(200).json({
    success: true,
    message: "Jobs fetched successfully",
    data: result,
  });
};
export const updateJobStatusController = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  const result = await updateJobStatusService(
    req.params.id,
    req.body.status,
    req.user!.id,
    req.user!.role,
  );

  res.status(200).json({
    success: true,
    message: "Job status updated successfully",
    data: result,
  });
};
export const getRecruiterJobsController = async (
  req: Request,
  res: Response,
) => {
  const userId = req.user?.id;
  const userRole = req.user?.role;

  const { page, limit } = parsePagination(req.query, { maxLimit: 100 });

  const search = (req.query.search as string | undefined)?.trim() ?? "";
  const status = req.query.status as string | undefined;
  const employmentType = req.query.employmentType as string | undefined;

  const result = await getRecruiterJobsService(
    userId,
    userRole,
    page,
    limit,
    search,
    status,
    employmentType,
  );

  res.status(200).json({
    success: true,
    message: "Recruiter jobs fetched successfully",
    data: result,
  });
};

export const getJobController = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  const result = await getJobService(req.params.id);

  res.status(200).json({
    success: true,
    message: "Job fetch successfully",
    data: result,
  });
};

export const createJobController = async (req: Request, res: Response) => {
  const job = await createJobService(req.body, req.user!.id);

  res.status(201).json({
    success: true,
    message: "Job create successfully",
    data: job,
  });
};

export const deleteJobController = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  const job = await deleteJobService(
    req.params.id,
    req.user!.id,
    req.user!.role,
  );

  res.status(201).json({
    success: true,
    message: "Job deleted successfully",
    data: job,
  });
};

export const updateJobController = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  const result = await updateJobService(
    req.params.id,
    req.body,
    req.user!.id,
    req.user!.role,
  );

  res.status(200).json({
    success: true,
    message: "Job updated successfully",
    data: result,
  });
};

export const saveJobController = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  const result = await saveJobService(req.user!.id, req.params.id);

  res.status(200).json({
    success: true,
    message: result.saved
      ? "Job saved successfully"
      : "Job removed from saved jobs",
    data: result,
  });
};
export const getSavedJobsController = async (req: Request, res: Response) => {
  console.log("getSavedJobsController called with userId:", req.user?.id);
  const savedJobs = await getSavedJobsService(req.user!.id);
  res.status(200).json({
    success: true,
    data: savedJobs,
  });
};
export const getAdminJobsController = async (req: Request, res: Response) => {
  const { page, limit: pageSize } = parsePagination(req.query, {
    limitKey: "pageSize",
  });
  const search = req.query.search as string | undefined;

  const parsed = jobFiltersSchema.safeParse(req.query);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid filter parameters",
      errors: parsed.error.flatten().fieldErrors,
    });
  }

  const result = await getAdminJobsService(page, pageSize, search, parsed.data);

  res.status(200).json({
    success: true,
    message: "Jobs fetched successfully",
    data: result,
  });
};
export const getCandidateJobsController = async (
  req: Request,
  res: Response,
) => {
  const { page, limit: pageSize } = parsePagination(req.query, {
    limitKey: "pageSize",
  });
  const search = req.query.search as string | undefined;

  const parsed = jobFiltersSchema.safeParse(req.query);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid filter parameters",
      errors: parsed.error.flatten().fieldErrors,
    });
  }

  const result = await getCandidateJobsService(
    page,
    pageSize,
    search,
    parsed.data,
  );

  res.status(200).json({
    success: true,
    message: "Jobs fetched successfully",
    data: result,
  });
};
