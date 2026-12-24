import { BigNumber } from "@prisma/orm-postgres/contract-types";
import type { SpyItem } from "./cheerio.js";
import { prisma } from "./prisma/db.js";
import { randomUUID } from "node:crypto";

export const createSpyItem = (spyItem: SpyItem, userId: string) => {
  return prisma.orm.public.SpyItem.create({
    name: spyItem.name,
    sku: spyItem.productGroupId,
    image: spyItem.image,
    brand: spyItem.brand,
    currency: spyItem.currency,
    startedPrice: spyItem.price,
    url: spyItem.url,
    jobId: randomUUID(),
    userId,
  });
};

export const getSpyItem = (id: number) => {
  return prisma.orm.public.SpyItem.where({ id }).first();
};
export const getSpyItemByUser = (id: number, userId: string) => {
  return prisma.orm.public.SpyItem.where({ userId, id }).first();
};

export const getSpyItems = () => {
  return prisma.orm.public.SpyItem.all();
};

export const createPriceLog = (
  jobId: string,
  price: BigNumber,
  spyItemId: number,
) => {
  return prisma.orm.public.PriceLog.create({
    jobId,
    price,
    spyItemId,
  });
};

export function sum(a: number, b: number) {
  return a + b;
}
