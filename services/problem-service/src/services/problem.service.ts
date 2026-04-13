// services/problem.service.ts

import { prisma } from "../prisma/client.js";


export const createProblemService = async (data: any) => {
  const { title, description, difficulty, tags, testCases } = data;

  const slug = title.toLowerCase().replace(/\s+/g, "-");

  return await prisma.problem.create({
    data: {
      title,
      slug,
      description,
      difficulty,
      tags: {
        create: tags.map((tag: string) => ({
          tag: {
            connectOrCreate: {
              where: { name: tag },
              create: { name: tag },
            },
          },
        })),
      },
      testCases: {
        create: testCases,
      },
    },
    include: {
      tags: true,
      testCases: true,
    },
  });
};