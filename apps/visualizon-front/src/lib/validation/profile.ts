import { groupEventPeriods } from "@libs/mobilizon/profile";
import * as z from "zod/mini";
import { pageNumberSchema } from "../pagination";

export const profileUsernameSchema = z.string().check(z.minLength(1));

const period = z.enum(groupEventPeriods);
const maxDateMs = 8_640_000_000_000_000;

export const profileSearchSchema = z.object({
  period: z.catch(z.optional(period), undefined),
});

export const profileEventPageInputSchema = z.object({
  username: profileUsernameSchema,
  period,
  page: pageNumberSchema,
  // The past-events query also uses the millisecond immediately before the cutoff.
  now: z.int().check(z.gte(1 - maxDateMs), z.lte(maxDateMs)),
});

export const profilePostPageInputSchema = z.object({
  username: profileUsernameSchema,
  page: pageNumberSchema,
});
