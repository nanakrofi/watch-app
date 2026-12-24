import { prisma } from "../../prisma/db.js";
import { all } from "@prisma/orm-postgres/orm-client";

export default async () => {
  await prisma.transaction(async (tx) => {
    await tx.orm.public.PriceLog.where(all()).deleteAll();

    await tx.orm.public.SpyItem.where(all()).deleteAll();
  });
};
