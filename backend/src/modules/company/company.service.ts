import { Prisma } from "@prisma/client";
import prisma from "../../lib/prisma.js";
import { paginatedFind, paginationPageCount } from "../../utils/pagination.js";
import { companySelect } from "./company.select.js";
import { jobSelect } from "../jobs/job.select.js";

export const getCompaniesService = async (
  page = 1,
  pageSize = 10,
  search?: string,
  isVerified?: boolean,
) => {
  const term = search?.trim();

  const where: Prisma.UserWhereInput = {
    role: "RECRUITER",
    ...(isVerified !== undefined && { isVerified }),
    ...(term && {
      recruiterProfile: {
        companyName: { contains: term, mode: "insensitive" },
      },
    }),
  };

  const { items: companies, total } = await paginatedFind({
    page,
    limit: pageSize,
    findMany: ({ skip, take }) =>
      prisma.user.findMany({
        where,
        select: companySelect,
        skip,
        take,
        orderBy: [{ recruiterProfile: { companyName: "asc" } }, { id: "asc" }],
      }),
    count: () => prisma.user.count({ where }),
  });

  return {
    companies,
    total,
    page,
    totalPages: paginationPageCount(total, pageSize),
  };
};
export const getCompanyByIdService = async (recruiterId: string) => {
  const company = await prisma.user.findFirst({
    where: { id: recruiterId, role: "RECRUITER" },
    select: {
      ...companySelect,
      jobs: {
        where: { status: "OPEN" },
        select: {
          ...jobSelect,
        },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  return company;
};
