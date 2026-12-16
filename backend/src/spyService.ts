import type { SpyItem } from "./cheerio.js";
import { db } from "./prisma/db.js";
import { randomUUID } from "node:crypto";

export const createSpyItem = async (spyItem: SpyItem) => {
  return db.orm.public.SpyItem.create({
    name: spyItem.name,
    sku: spyItem.productGroupId,
    image: spyItem.image,
    brand: spyItem.brand,
    currency: spyItem.currency,
    startedPrice: spyItem.price,
    url: spyItem.url,
    jobId: randomUUID(),
  });
};

export const getSpyItem = async (id: number) => {
  return db.orm.public.SpyItem.where({ id }).first();
};

export const getSpyItems = async () => {
  return db.orm.public.SpyItem.all();
};
