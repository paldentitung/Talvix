import prisma from "../../lib/prisma.js";

const TTL_MS = 5 * 60 * 1000;

type PublicStats = {
  openJobs: number;
  companies: number;
  candidates: number;
  applications: number;
};

let cache: { at: number; data: PublicStats } | null = null;

export const publicStatsService = async (): Promise<PublicStats> => {
  if (cache && Date.now() - cache.at < TTL_MS) return cache.data;

  const [openJobs, candidates, applications, companies] = await Promise.all([
    prisma.job.count({ where: { status: "OPEN" } }),
    prisma.user.count({ where: { role: "CANDIDATE" } }),
    prisma.application.count(),
    prisma.job.groupBy({ by: ["recruiterId"], where: { status: "OPEN" } }),
  ]);

  const data = {
    openJobs,
    candidates,
    applications,
    companies: companies.length,
  };
  cache = { at: Date.now(), data };
  return data;
};
