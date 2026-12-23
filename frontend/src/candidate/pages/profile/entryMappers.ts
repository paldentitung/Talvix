import type {
  CandidateEducation,
  CandidateExperience,
} from "../../../features/users/types/user.types";
import type { Entry } from "./profileShared";

export const toEducationEntry = (e: CandidateEducation): Entry => ({
  id: e.id,
  title: e.degree,
  org: e.school,
  start: e.startDate.slice(0, 7),
  end: e.endDate ? e.endDate.slice(0, 7) : null,
});

export const toExperienceEntry = (e: CandidateExperience): Entry => ({
  id: e.id,
  title: e.title,
  org: e.company,
  start: e.startDate.slice(0, 7),
  end: e.endDate ? e.endDate.slice(0, 7) : null,
  description: e.description ?? "",
});
