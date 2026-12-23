import { BigNumber } from "@prisma/orm-postgres/contract-types";
import * as cheerio from "cheerio";
import type { ProductGroup } from "schema-dts";

type ExtendedProductGroup = ProductGroup & {
  productGroupId?: string;
};

export interface SpyItem {
  image: string;
  name: string;
  brand: string | null;
  productGroupId: string;
  price: BigNumber;
  currency: string;
  url: string;
}

const getPage = async (url: string) => {
  return await cheerio.fromURL(url);
};

const validateContext = (context: string, allowedContext: string) => {
  if (context !== allowedContext) {
    throw Error(`Not supported yet, ${context}`);
  }
};

const extractProductGroup = async (
  url: string,
): Promise<ExtendedProductGroup | null> => {
  const page = await getPage(url);
  // collection of all <script type="application/ld+json"> elements on the page.
  const extraction = page('script[type="application/ld+json"]');

  let productGroup: ExtendedProductGroup | null = null;

  extraction.each((_, element) => {
    try {
      const data = JSON.parse(page(element).text());
      console.log(data);

      validateContext(data["@context"], allowedContext);

      if (data["@type"] === "ProductGroup") {
        productGroup = data;
      }
    } catch (error: any) {
      return;
    }
  });

  return productGroup;
};

const mapToWatchItem = (
  productGroup: ExtendedProductGroup | null,
  url: string,
): SpyItem | null => {
  if (!Array.isArray(productGroup?.hasVariant)) {
    return null;
  }

  const variants = productGroup.hasVariant.filter(
    (variant) => "sku" in variant,
  );

  const firstVariant = variants.find((variant) => "offers" in variant);

  const offers = firstVariant?.offers;
  const offer = Array.isArray(offers) ? offers[0] : offers;

  const image = variants.find(
    (variant) => "image" in variant && typeof variant.image === "string",
  );

  return {
    name: typeof productGroup.name === "string" ? productGroup.name : "",
    brand:
      productGroup.brand &&
      typeof productGroup.brand === "object" &&
      "name" in productGroup.brand &&
      typeof productGroup.brand.name === "string"
        ? productGroup.brand.name
        : null,
    image:
      image && "image" in image && typeof image.image === "string"
        ? image.image
        : "",
    productGroupId: productGroup.productGroupId ?? "",
    price: offer?.price?.toString() ?? "",
    currency:
      offer &&
      "priceCurrency" in offer &&
      typeof offer.priceCurrency === "string"
        ? offer.priceCurrency
        : "",
    url,
  };
};

const getPrice = (productGroup: ExtendedProductGroup | null): string | null => {
  if (!Array.isArray(productGroup?.hasVariant)) {
    return null;
  }

  const variants = productGroup.hasVariant.filter(
    (variant) => "sku" in variant,
  );

  const firstVariant = variants.find((variant) => "offers" in variant);

  const offers = firstVariant?.offers;
  const offer = Array.isArray(offers) ? offers[0] : offers;
  return offer?.price?.toString() ?? "";
};

const allowedContext = "https://schema.org";

export const getSpyExtraction = async (url: string) => {
  const result = await extractProductGroup(url);
  const spyItem = mapToWatchItem(result, url);

  return spyItem;
};

export const getPriceExtraction = async (url: string) => {
  const result = await extractProductGroup(url);
  const extractedPrice = getPrice(result);
  return extractedPrice;
};
