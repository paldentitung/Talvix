import { Request, Response } from "express";
import {
  getCompaniesService,
  getCompanyByIdService,
} from "./company.service.js";
import { parsePagination } from "../../utils/pagination.js";

export const getCompaniesController = async (req: Request, res: Response) => {
  const { page, limit: pageSize } = parsePagination(req.query, {
    limitKey: "pageSize",
    defaultLimit: 12,
  });
  const search = req.query.search as string | undefined;

  const isVerified =
    req.query.isVerified === "true"
      ? true
      : req.query.isVerified === "false"
        ? false
        : undefined;

  const result = await getCompaniesService(page, pageSize, search, isVerified);

  res.status(200).json({
    success: true,
    message: "Companies fetched successfully",
    data: result,
  });
};

export const getCompanyByIdController = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  const { id } = req.params;

  const company = await getCompanyByIdService(id);

  if (!company) {
    return res.status(404).json({
      success: false,
      message: "Company not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Company fetched successfully",
    data: company,
  });
};
