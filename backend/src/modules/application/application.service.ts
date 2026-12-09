import prisma from "../../lib/prisma.js";
import AppError from ".././../utils/AppError.js";
import {
  paginatedFind,
  paginationFlags,
  paginationPageCount,
} from "../../utils/pagination.js";
import {
  CreateApplicationInput,
  UpdateApplicationInput,
} from "./application.types.js";
import { ApplicationStatus, Prisma } from "@prisma/client";
import { createNotificationService } from "../notification/notification.service.js";
import { NotificationType } from "@prisma/client";
import { applicantListSelect } from "../users/user.select.js";

export const getApplicationsService = async (page = 1, limit = 10) => {
  const { items: applications, total } = await paginatedFind({
    page,
    limit,
    findMany: ({ skip, take }) =>
      prisma.application.findMany({
        skip,
        take,
        orderBy: {
          appliedAt: "desc",
        },
      }),
    count: () => prisma.application.count(),
  });

  return {
    applications,
    pagination: {
      page,
      limit,
      total,
      totalPages: paginationPageCount(total, limit),
    },
  };
};

export const getRecruiterApplicationsService = async (
  recruiterId: string,
  page = 1,
  limit = 10,
  filters: {
    jobId?: string;
    status?: ApplicationStatus;
    search?: string;
  } = {},
) => {
  const term = filters.search?.trim();

  const where: Prisma.ApplicationWhereInput = {
    job: { recruiterId }, // ownership check, always applied
    ...(filters.jobId && { jobId: filters.jobId }),
    ...(filters.status && { status: filters.status }),
    ...(term && {
      user: {
        OR: [
          { firstName: { contains: term, mode: "insensitive" } },
          { lastName: { contains: term, mode: "insensitive" } },
          { email: { contains: term, mode: "insensitive" } },
        ],
      },
    }),
  };

  const { items: applications, total } = await paginatedFind({
    page,
    limit,
    findMany: ({ skip, take }) =>
      prisma.application.findMany({
        where,
        skip,
        take,
        orderBy: [{ appliedAt: "desc" }, { id: "asc" }],
        select: {
          id: true,
          status: true,
          appliedAt: true,
          resumeUrl: true,
          user: { select: applicantListSelect },
          job: { select: { id: true, title: true } },
        },
      }),
    count: () => prisma.application.count({ where }),
  });

  return {
    applications,
    pagination: {
      page,
      limit,
      total,
      totalPages: paginationPageCount(total, limit),
    },
  };
};
export const getApplicationByIdService = async (
  applicationId: string,
  userId: string,
) => {
  return prisma.application.findFirst({
    where: {
      id: applicationId,
      OR: [{ userId }, { job: { recruiterId: userId } }],
    },
    select: {
      id: true,
      status: true,
      appliedAt: true,
      coverLetter: true,
      resumeUrl: true,
      statusHistory: { orderBy: { createdAt: "asc" } },
      user: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          phone: true,
          avatar: true,
          candidateProfile: {
            select: {
              bio: true,
              location: true,
              title: true,
              resumeUrl: true,
              skills: true,
            },
          },
        },
      },
      job: {
        select: {
          id: true,
          title: true,
          location: true,
          recruiter: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              avatar: true,
              recruiterProfile: {
                select: {
                  companyName: true,
                  companyLogo: true,
                  companyWebsite: true,
                },
              },
            },
          },
        },
      },
    },
  });
};
export const getMyApplicationsService = async (
  userId: string,
  page = 1,
  limit = 10,
) => {
  const where = {
    userId,
  };

  const { items: applications, total } = await paginatedFind({
    page,
    limit,
    findMany: ({ skip, take }) =>
      prisma.application.findMany({
        where,
        skip,
        take,
        orderBy: {
          appliedAt: "desc",
        },
        include: {
          job: {
            include: {
              recruiter: {
                select: {
                  id: true,
                  firstName: true,
                  lastName: true,
                  avatar: true,
                  recruiterProfile: {
                    select: {
                      companyName: true,
                      companyLogo: true,
                      companyWebsite: true,
                    },
                  },
                },
              },
            },
          },
          statusHistory: {
            orderBy: {
              createdAt: "asc",
            },
          },
        },
      }),
    count: () => prisma.application.count({ where }),
  });

  return {
    applications,
    pagination: {
      page,
      limit,
      total,
      totalPages: paginationPageCount(total, limit),
    },
  };
};

export const getJobApplicationsService = async (
  jobId: string,
  recruiterId: string,
  page = 1,
  limit = 10,
  search = "",
  status?: ApplicationStatus,
) => {
  const job = await prisma.job.findFirst({
    where: {
      id: jobId,
      recruiterId,
    },
    select: {
      id: true,
    },
  });

  if (!job) {
    throw new AppError("Job not found", 404);
  }

  const where: Prisma.ApplicationWhereInput = {
    jobId,
    ...(status && { status }),
    ...(search && {
      user: {
        OR: [
          {
            firstName: {
              contains: search,
              mode: "insensitive",
            },
          },
          {
            lastName: {
              contains: search,
              mode: "insensitive",
            },
          },
          {
            email: {
              contains: search,
              mode: "insensitive",
            },
          },
        ],
      },
    }),
  };

  const { items: applications, total } = await paginatedFind({
    page,
    limit,
    findMany: ({ skip, take }) =>
      prisma.application.findMany({
        where,
        include: {
          user: { select: applicantListSelect },
          job: true,
          statusHistory: {
            orderBy: {
              createdAt: "asc",
            },
          },
        },
        orderBy: {
          appliedAt: "desc",
        },
        skip,
        take,
      }),
    count: () => prisma.application.count({ where }),
  });

  const totalPages = paginationPageCount(total, limit);
  const { hasNextPage, hasPreviousPage } = paginationFlags(page, totalPages);

  return {
    applications,
    pagination: {
      page,
      limit,
      total,
      totalPages,
      hasNextPage,
      hasPreviousPage,
    },
  };
};

export const createApplicationService = async (
  userId: string,
  data: CreateApplicationInput,
) => {
  const { jobId, coverLetter, resumeUrl } = data;

  const job = await prisma.job.findUnique({
    where: {
      id: jobId,
    },
  });

  if (!job) {
    throw new AppError("Job not found", 404);
  }

  if (job.status !== "OPEN") {
    throw new AppError("This job is no longer accepting applications", 400);
  }

  if (job.deadline && job.deadline < new Date()) {
    throw new AppError("The application deadline has passed", 400);
  }

  const existingApplication = await prisma.application.findUnique({
    where: {
      userId_jobId: {
        userId,
        jobId,
      },
    },
  });

  if (existingApplication) {
    throw new AppError("You have already applied for this job", 409);
  }

  const application = await prisma.$transaction(async (tx) => {
    const app = await tx.application.create({
      data: {
        userId,
        jobId,
        coverLetter,
        resumeUrl,
      },
    });

    await tx.applicationStatusHistory.create({
      data: {
        applicationId: app.id,
        status: "PENDING",
      },
    });

    return app;
  });

  await createNotificationService({
    userId: job.recruiterId,
    type: NotificationType.APPLICATION_SUBMITTED,
    title: "New application received",
    message: `You received a new application for ${job.title}.`,
    entityId: job.id,
    entityType: "JOB",
  });

  return application;
};
export const withdrawApplicationService = async (
  applicationId: string,
  candidateId: string,
) => {
  const application = await prisma.application.findFirst({
    where: { id: applicationId, userId: candidateId },
  });

  if (!application) {
    throw new AppError("Application not found", 404);
  }

  if (!["PENDING", "REVIEWING"].includes(application.status)) {
    throw new AppError("This application can no longer be withdrawn", 400);
  }

  const [updated] = await prisma.$transaction([
    prisma.application.update({
      where: { id: applicationId },
      data: { status: "WITHDRAWN" },
    }),
    prisma.applicationStatusHistory.create({
      data: {
        applicationId,
        status: "WITHDRAWN",
        changedById: null,
      },
    }),
  ]);

  return updated;
};

const allowedTransitions: Record<ApplicationStatus, ApplicationStatus[]> = {
  PENDING: ["REVIEWING", "REJECTED"],
  REVIEWING: ["SHORTLISTED", "REJECTED"],
  SHORTLISTED: ["ACCEPTED", "REJECTED"],
  ACCEPTED: [],
  REJECTED: [],
  WITHDRAWN: [],
};
const statusLabel: Record<ApplicationStatus, string> = {
  PENDING: "Pending",
  REVIEWING: "Under review",
  SHORTLISTED: "Shortlisted",
  ACCEPTED: "Accepted",
  REJECTED: "Not selected",
  WITHDRAWN: "Withdrawn",
};

export const updateApplicationService = async (
  applicationId: string,
  recruiterId: string,
  data: UpdateApplicationInput,
) => {
  const application = await prisma.application.findFirst({
    where: { id: applicationId, job: { recruiterId } },
  });

  if (!application) {
    throw new AppError("Application not found", 404);
  }

  if (data.status && data.status !== application.status) {
    const allowed = allowedTransitions[application.status];
    if (!allowed.includes(data.status)) {
      throw new AppError(
        `Cannot change status from ${application.status} to ${data.status}`,
        400,
      );
    }
  }
  const statusChanged =
    data.status !== undefined && data.status !== application.status;

  const [updated] = await prisma.$transaction([
    prisma.application.update({
      where: { id: applicationId },
      data,
    }),

    ...(statusChanged
      ? [
          prisma.applicationStatusHistory.create({
            data: {
              applicationId,
              status: data.status!,
              changedById: recruiterId,
              note: data.recruiterNotes,
            },
          }),
        ]
      : []),
  ]);

  if (statusChanged) {
    try {
      await createNotificationService({
        userId: application.userId,
        type: NotificationType.APPLICATION_STATUS_CHANGED,
        title: "Application status updated",
        message: `Your application is now: ${statusLabel[data.status!]}.`,
        entityId: application.id,
        entityType: "APPLICATION",
      });
    } catch (err) {
      console.error("Failed to send status-change notification", {
        applicationId,
        err,
      });
    }
  }

  return updated;
};
