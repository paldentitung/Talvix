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
