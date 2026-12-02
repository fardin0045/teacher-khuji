import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { asyncHandler } from "../utils/async-handler";

const router = Router();
const querySchema = z.object({ locale: z.enum(["bn", "en"]).default("bn") });

router.get("/subjects", asyncHandler(async (request, response) => {
  const { locale } = querySchema.parse(request.query);
  const subjects = await prisma.subject.findMany({
    where: { isActive: true },
    orderBy: [{ sortOrder: "asc" }, { nameEn: "asc" }],
    select: { id: true, slug: true, nameBn: true, nameEn: true },
  });

  response.setHeader("Cache-Control", "public, max-age=300, stale-while-revalidate=600");
  response.json({ data: subjects.map((subject) => ({ id: subject.id, slug: subject.slug, name: locale === "bn" ? subject.nameBn : subject.nameEn })) });
}));

router.get("/areas", asyncHandler(async (request, response) => {
  const { locale } = querySchema.parse(request.query);
  const areas = await prisma.area.findMany({
    where: { isActive: true },
    orderBy: [{ sortOrder: "asc" }, { nameEn: "asc" }],
    select: { id: true, slug: true, nameBn: true, nameEn: true },
  });

  response.setHeader("Cache-Control", "public, max-age=300, stale-while-revalidate=600");
  response.json({ data: areas.map((area) => ({ id: area.id, slug: area.slug, name: locale === "bn" ? area.nameBn : area.nameEn })) });
}));

router.get("/institutions", asyncHandler(async (request, response) => {
  const { locale } = querySchema.parse(request.query);
  const institutions = await prisma.institution.findMany({
    where: { isActive: true },
    orderBy: [{ sortOrder: "asc" }, { nameEn: "asc" }],
    select: { id: true, slug: true, nameBn: true, nameEn: true },
  });

  response.setHeader("Cache-Control", "public, max-age=300, stale-while-revalidate=600");
  response.json({ data: institutions.map((institution) => ({ id: institution.id, slug: institution.slug, name: locale === "bn" ? institution.nameBn : institution.nameEn })) });
}));

export { router as catalogRouter };
