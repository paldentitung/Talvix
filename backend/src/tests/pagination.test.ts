import { describe, expect, it, vi } from "vitest";
import {
  paginatedFind,
  paginationFlags,
  paginationPageCount,
  paginationSkip,
  parsePagination,
} from "../utils/pagination.js";

describe("parsePagination", () => {
  it("uses defaults when page and limit are missing", () => {
    expect(parsePagination({})).toEqual({ page: 1, limit: 10, skip: 0 });
  });

  it("accepts a valid page and limit and calculates skip", () => {
    expect(parsePagination({ page: "3", limit: "20" })).toEqual({
      page: 3,
      limit: 20,
      skip: 40,
    });
  });

  it("raises negative page and limit to 1", () => {
    expect(parsePagination({ page: "-4", limit: "-8" })).toEqual({
      page: 1,
      limit: 1,
      skip: 0,
    });
  });

  it("treats zero page as the first page and zero limit as the default", () => {
    expect(parsePagination({ page: "0", limit: "0" })).toEqual({
      page: 1,
      limit: 10,
      skip: 0,
    });
  });

  it("falls back when page or limit is not numeric", () => {
    expect(parsePagination({ page: "abc", limit: "10abc" })).toEqual({
      page: 1,
      limit: 10,
      skip: 0,
    });
  });

  it("truncates decimal page and limit", () => {
    expect(parsePagination({ page: "2.9", limit: "15.8" })).toEqual({
      page: 2,
      limit: 15,
      skip: 15,
    });
  });

  it("caps limit at the endpoint maximum", () => {
    expect(parsePagination({ page: "2", limit: "500" }, { maxLimit: 100 })).toEqual({
      page: 2,
      limit: 100,
      skip: 100,
    });
  });

  it("reads pageSize and a custom default when that is the endpoint contract", () => {
    expect(
      parsePagination(
        { page: "2", pageSize: "5" },
        { limitKey: "pageSize", defaultLimit: 12 },
      ),
    ).toEqual({ page: 2, limit: 5, skip: 5 });

    expect(
      parsePagination({}, { limitKey: "pageSize", defaultLimit: 12 }),
    ).toEqual({ page: 1, limit: 12, skip: 0 });
  });

  it("does not cap limit when the endpoint has no maximum", () => {
    expect(parsePagination({ limit: "250" }).limit).toBe(250);
  });
});

describe("paginated query metadata", () => {
  it("uses the same skip as parsePagination", () => {
    const parsed = parsePagination({ page: "3", limit: "20" });
    expect(paginationSkip(parsed.page, parsed.limit)).toBe(parsed.skip);
  });

  it("counts pages from the total and page size", () => {
    expect(paginationPageCount(0, 10)).toBe(0);
    expect(paginationPageCount(20, 10)).toBe(2);
    expect(paginationPageCount(25, 10)).toBe(3);
  });

  it("sets next and previous flags from the current page", () => {
    expect(paginationFlags(1, 3)).toEqual({
      hasNextPage: true,
      hasPreviousPage: false,
    });
    expect(paginationFlags(3, 3)).toEqual({
      hasNextPage: false,
      hasPreviousPage: true,
    });
    expect(paginationFlags(1, 0)).toEqual({
      hasNextPage: false,
      hasPreviousPage: false,
    });
  });

  it("runs the page query and count with skip and take", async () => {
    const findMany = vi.fn(async () => ["a", "b"]);
    const count = vi.fn(async () => 25);

    await expect(
      paginatedFind({ page: 3, limit: 10, findMany, count }),
    ).resolves.toEqual({ items: ["a", "b"], total: 25 });

    expect(findMany).toHaveBeenCalledWith({ skip: 20, take: 10 });
    expect(count).toHaveBeenCalledOnce();
  });
});
