import * as z from "zod/mini";

export const firstPage = 1;
const maxPage = 2_147_483_647;

export const pageNumberSchema = z.int().check(z.gte(firstPage), z.lte(maxPage));

export const paginationSearchSchema = z.object({
  page: z.catch(z.optional(pageNumberSchema.check(z.gt(firstPage))), undefined),
});

export function paginationLinks(page: number, hasNext: boolean) {
  const previous = page - 1;

  return {
    previous:
      previous >= firstPage ? { page: previous === firstPage ? undefined : previous } : undefined,
    next: hasNext && page < maxPage ? { page: page + 1 } : undefined,
  };
}
