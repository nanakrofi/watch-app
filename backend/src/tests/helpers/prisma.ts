import "dotenv/config";
import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";

import type { Contract } from "../../prisma/contract.d.js";
import contractJson from "../../prisma/contract.json" with { type: "json" };

const contract = contractFromJson<Contract>(contractJson);

const prisma = postgres({
  url: process.env.DATABASE_URL!,
  contract,
});

export default prisma;
