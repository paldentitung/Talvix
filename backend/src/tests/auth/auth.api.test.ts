import request from "supertest";
import { describe, expect, it } from "vitest";
import app from "../../app.js";

describe("POST /api/auth/login", () => {
  it("should login a user and set auth cookie", async () => {
    const response = await request(app).post("/api/auth/login").send({
      email: process.env.TEST_RECRUITER_EMAIL,
      password: process.env.TEST_RECRUITER_PASSWORD,
    });
    console.log(response.body);
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.headers["set-cookie"]).toBeDefined();
  });
});

describe("GET /api/users/me", () => {
  it("returns 401 when the request has no session", async () => {
    const response = await request(app).get("/api/users/me");

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Not authenticated");
  });

  it("returns the same user payload as login for the authenticated session", async () => {
    const loginResponse = await request(app).post("/api/auth/login").send({
      email: process.env.TEST_RECRUITER_EMAIL,
      password: process.env.TEST_RECRUITER_PASSWORD,
    });

    expect(loginResponse.status).toBe(200);

    const response = await request(app)
      .get("/api/users/me")
      .set("Cookie", loginResponse.headers["set-cookie"]);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toMatchObject({
      id: loginResponse.body.data.id,
      email: loginResponse.body.data.email,
      role: loginResponse.body.data.role,
    });
    expect(response.body.data.password).toBeUndefined();
  });
});

const weakPasswords = [
  ["Ab1", "at least 8"],
  ["alllowercase1", "uppercase"],
  ["ALLUPPERCASE1", "lowercase"],
  ["NoNumbersHere", "number"],
  [`Aa1${"a".repeat(98)}`, "too long"],
] as const;

describe("password policy", () => {
  it.each(weakPasswords)(
    "rejects registration password %s",
    async (password, fragment) => {
      const response = await request(app).post("/api/auth/register").send({
        firstName: "Test",
        lastName: "User",
        email: "policy-check@example.com",
        password,
        role: "CANDIDATE",
      });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain(fragment);
    },
  );

  it("lets a compliant registration password reach the existing-account check", async () => {
    const response = await request(app).post("/api/auth/register").send({
      firstName: "Test",
      lastName: "User",
      email: process.env.TEST_RECRUITER_EMAIL,
      password: "ValidPass1",
      role: "RECRUITER",
    });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("User already exists");
  });

  it.each(weakPasswords)(
    "rejects reset password %s before looking up the token",
    async (password, fragment) => {
      const response = await request(app).post("/api/auth/reset-password").send({
        token: "not-a-real-token",
        newPassword: password,
      });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain(fragment);
    },
  );

  it("lets a compliant reset password reach the token check", async () => {
    const response = await request(app).post("/api/auth/reset-password").send({
      token: "not-a-real-token",
      newPassword: "ValidPass1",
    });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Invalid or expired reset token");
  });

  it("rejects a weak change-password value for an authenticated user", async () => {
    const loginResponse = await request(app).post("/api/auth/login").send({
      email: process.env.TEST_RECRUITER_EMAIL,
      password: process.env.TEST_RECRUITER_PASSWORD,
    });

    const response = await request(app)
      .patch("/api/users/change-password")
      .set("Cookie", loginResponse.headers["set-cookie"])
      .send({
        currentPassword: process.env.TEST_RECRUITER_PASSWORD,
        newPassword: "alllowercase1",
      });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toContain("uppercase");
  });

  it("rejects a change-password request with no session", async () => {
    const response = await request(app).patch("/api/users/change-password").send({
      currentPassword: "ValidPass1",
      newPassword: "OtherPass1",
    });

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("Not authenticated");
  });

  it("does not update the password when the current password is wrong", async () => {
    const loginResponse = await request(app).post("/api/auth/login").send({
      email: process.env.TEST_RECRUITER_EMAIL,
      password: process.env.TEST_RECRUITER_PASSWORD,
    });

    const response = await request(app)
      .patch("/api/users/change-password")
      .set("Cookie", loginResponse.headers["set-cookie"])
      .send({
        currentPassword: "WrongPass1",
        newPassword: "ValidPass1",
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Current password is incorrect");

    const loginAgain = await request(app).post("/api/auth/login").send({
      email: process.env.TEST_RECRUITER_EMAIL,
      password: process.env.TEST_RECRUITER_PASSWORD,
    });

    expect(loginAgain.status).toBe(200);
  });
});

describe("GET /api/auth/me", () => {
  it("is not a current-user route", async () => {
    const loginResponse = await request(app).post("/api/auth/login").send({
      email: process.env.TEST_RECRUITER_EMAIL,
      password: process.env.TEST_RECRUITER_PASSWORD,
    });

    const response = await request(app)
      .get("/api/auth/me")
      .set("Cookie", loginResponse.headers["set-cookie"]);

    expect(response.status).toBe(404);
  });
});
