import { randomUUID } from "node:crypto";
import bcrypt from "bcrypt";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import app from "../../app.js";
import prisma from "../../lib/prisma.js";

const password = "TestPassword123!";
const missingId = "missing-candidate-resource";

async function createCandidate(label: string) {
  return prisma.user.create({
    data: {
      email: `ownership-${label}-${randomUUID()}@example.com`,
      password: await bcrypt.hash(password, 10),
      firstName: label,
      lastName: "Candidate",
      role: "CANDIDATE",
      isVerified: true,
      candidateProfile: {
        create: {
          educations: {
            create: {
              school: "Owner School",
              degree: "BSc",
              startDate: new Date("2020-01-01"),
            },
          },
          experiences: {
            create: {
              title: "Engineer",
              company: "Owner Co",
              startDate: new Date("2021-01-01"),
            },
          },
        },
      },
    },
    include: {
      candidateProfile: {
        include: {
          educations: true,
          experiences: true,
        },
      },
    },
  });
}

async function login(email: string) {
  const response = await request(app)
    .post("/api/auth/login")
    .send({ email, password });

  expect(response.status).toBe(200);
  const cookie = response.headers["set-cookie"];
  return Array.isArray(cookie) ? cookie.join("; ") : cookie;
}

describe("candidate profile ownership", () => {
  let owner: Awaited<ReturnType<typeof createCandidate>>;
  let other: Awaited<ReturnType<typeof createCandidate>>;
  let ownerCookie: string;
  let otherCookie: string;

  beforeAll(async () => {
    owner = await createCandidate("owner");
    other = await createCandidate("other");
    ownerCookie = await login(owner.email);
    otherCookie = await login(other.email);
  });

  afterAll(async () => {
    const ids = [owner, other].filter(Boolean).map((user) => user.id);
    if (ids.length === 0) return;

    await prisma.user.deleteMany({
      where: { id: { in: ids } },
    });
  });

  it("lets a candidate update their own education", async () => {
    const educationId = owner.candidateProfile!.educations[0].id;

    const response = await request(app)
      .put(`/api/users/candidate/education/${educationId}`)
      .set("Cookie", ownerCookie)
      .send({
        school: "Updated School",
        degree: "BSc",
        startDate: "2020-01-01",
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.school).toBe("Updated School");
  });

  it("rejects a candidate updating another candidate's education", async () => {
    const educationId = owner.candidateProfile!.educations[0].id;

    const response = await request(app)
      .put(`/api/users/candidate/education/${educationId}`)
      .set("Cookie", otherCookie)
      .send({
        school: "Stolen School",
        degree: "BSc",
        startDate: "2020-01-01",
      });

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      success: false,
      message: "Education not found",
    });

    const education = await prisma.education.findUnique({
      where: { id: educationId },
    });
    expect(education?.school).toBe("Updated School");
  });

  it("rejects an education id that does not exist", async () => {
    const response = await request(app)
      .put(`/api/users/candidate/education/${missingId}`)
      .set("Cookie", ownerCookie)
      .send({
        school: "Missing School",
        degree: "BSc",
        startDate: "2020-01-01",
      });

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      success: false,
      message: "Education not found",
    });
  });

  it("lets a candidate update their own experience", async () => {
    const experienceId = owner.candidateProfile!.experiences[0].id;

    const response = await request(app)
      .put(`/api/users/candidate/experience/${experienceId}`)
      .set("Cookie", ownerCookie)
      .send({
        title: "Updated Engineer",
        company: "Owner Co",
        startDate: "2021-01-01",
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.title).toBe("Updated Engineer");
  });

  it("rejects a candidate updating another candidate's experience", async () => {
    const experienceId = owner.candidateProfile!.experiences[0].id;

    const response = await request(app)
      .put(`/api/users/candidate/experience/${experienceId}`)
      .set("Cookie", otherCookie)
      .send({
        title: "Stolen Title",
        company: "Owner Co",
        startDate: "2021-01-01",
      });

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      success: false,
      message: "Experience not found",
    });

    const experience = await prisma.experience.findUnique({
      where: { id: experienceId },
    });
    expect(experience?.title).toBe("Updated Engineer");
  });

  it("rejects an experience id that does not exist", async () => {
    const response = await request(app)
      .put(`/api/users/candidate/experience/${missingId}`)
      .set("Cookie", ownerCookie)
      .send({
        title: "Missing Title",
        company: "Owner Co",
        startDate: "2021-01-01",
      });

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      success: false,
      message: "Experience not found",
    });
  });
});
