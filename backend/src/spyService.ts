import type { SpyItem } from "./cheerio.js";
import { db } from "./prisma/db.js";
import { randomUUID } from "node:crypto";
import { io } from "./server.js";
import { it } from "node:test";

export const createSpyItem = (spyItem: SpyItem, userId: string) => {
  return db.orm.public.SpyItem.create({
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
  return db.orm.public.SpyItem.where({ id }).first();
};
export const getSpyItemByUser = (id: number, userId: string) => {
  return db.orm.public.SpyItem.where({ userId, id }).first();
};

export const getSpyItems = () => {
  return db.orm.public.SpyItem.all();
};

export const createPriceLog = (
  spyItemId: number,
  price: string,
  jobId: string,
) => {
  return db.orm.public.PriceLog.createAll([{ jobId, price, spyItemId }], {
    onConflict: "skip",
    conflictOn: ["jobId"],
  });
};
