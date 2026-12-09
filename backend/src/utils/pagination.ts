export type PaginationOptions = {
  defaultPage?: number;
  defaultLimit?: number;
  maxLimit?: number;
  pageKey?: string;
  limitKey?: string;
};

const INTEGER_PATTERN = /^[+-]?\d+(\.\d+)?$/;

function firstValue(value: unknown): unknown {
  return Array.isArray(value) ? value[0] : value;
}

function readInteger(value: unknown): number | null {
  const raw = firstValue(value);

  if (typeof raw === "number") {
    if (!Number.isFinite(raw)) return null;
    return Math.trunc(raw);
  }

  if (typeof raw !== "string") return null;

  const trimmed = raw.trim();
  if (!INTEGER_PATTERN.test(trimmed)) return null;

  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed)) return null;
  return Math.trunc(parsed);
}

function clamp(value: number, min: number, max?: number): number {
  const bounded = Math.max(min, value);
  return max === undefined ? bounded : Math.min(max, bounded);
}

function parsePage(value: unknown, fallback: number): number {
  const parsed = readInteger(value);
  if (parsed === null || parsed < 1) return Math.max(1, fallback);
  return parsed;
}

function parseLimit(
  value: unknown,
  fallback: number,
  maxLimit?: number,
): number {
  const parsed = readInteger(value);

  if (parsed === null || parsed === 0) return clamp(fallback, 1, maxLimit);
  if (parsed < 1) return 1;
  return clamp(parsed, 1, maxLimit);
}

export function paginationSkip(page: number, limit: number) {
  return (page - 1) * limit;
}

export function paginationPageCount(total: number, limit: number) {
  return Math.ceil(total / limit);
}

export function paginationFlags(page: number, totalPages: number) {
  return {
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1,
  };
}

export function parsePagination(
  query: object,
  options: PaginationOptions = {},
) {
  const source = query as Record<string, unknown>;
  const defaultPage = options.defaultPage ?? 1;
  const defaultLimit = options.defaultLimit ?? 10;

  const page = parsePage(source[options.pageKey ?? "page"], defaultPage);
  const limit = parseLimit(
    source[options.limitKey ?? "limit"],
    defaultLimit,
    options.maxLimit,
  );

  return {
    page,
    limit,
    skip: paginationSkip(page, limit),
  };
}

export async function paginatedFind<T>(options: {
  page: number;
  limit: number;
  findMany: (range: { skip: number; take: number }) => Promise<T[]>;
  count: () => Promise<number>;
}) {
  const [items, total] = await Promise.all([
    options.findMany({
      skip: paginationSkip(options.page, options.limit),
      take: options.limit,
    }),
    options.count(),
  ]);

  return { items, total };
}
