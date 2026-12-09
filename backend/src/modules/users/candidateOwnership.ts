import prisma from "../../lib/prisma.js";
import AppError from "../../utils/AppError.js";

export async function requireCandidateProfile(userId: string) {
  const profile = await prisma.candidateProfile.findUnique({
    where: { userId },
  });

  if (!profile) {
    throw new AppError("Candidate profile not found", 404);
  }

  return profile;
}

export async function requireOwnedEducation(
  educationId: string,
  candidateId: string,
) {
  const education = await prisma.education.findFirst({
    where: {
      id: educationId,
      candidateId,
    },
  });

  if (!education) {
    throw new AppError("Education not found", 404);
  }

  return education;
}

export async function requireOwnedExperience(
  experienceId: string,
  candidateId: string,
) {
  const experience = await prisma.experience.findFirst({
    where: {
      id: experienceId,
      candidateId,
    },
  });

  if (!experience) {
    throw new AppError("Experience not found", 404);
  }

  return experience;
}
