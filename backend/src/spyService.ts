import type { SpyItem } from "./cheerio.js";
import { db } from "./prisma/db.js";

export const createSpyItem = async (spyItem: SpyItem) => {
  try {
    const createdSpyItem = await db.orm.public.SpyItem.create({
      name: spyItem.name,
      sku: spyItem.productGroupId,
      image: spyItem.image,
      brand: spyItem.brand,
      currency: spyItem.currency,
      startedPrice: spyItem.price,
    });
    await db.close();
    return createdSpyItem;
  } catch (error) {
    throw error;
  }
};

export const getSpyItem = async (id: number) => {
  try {
    const spyItem = await db.orm.public.SpyItem.where({ id: id }).first();
    db.close();
    return spyItem;
  } catch (error) {
    throw error;
  }
};
