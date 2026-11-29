import * as cheerio from "cheerio";
import type { ProductGroup } from "schema-dts";

type ExtendedProductGroup = ProductGroup & {
  productGroupId?: string;
};

interface WatchItem {
  image: string;
  name: string;
  brand: string | null;
  productGroupId: string;
  price: string;
}

const testUrl: string =
  "https://www.na-kd.com/dk/alle-kategorier/vid-maxitubekjole-offwhite-1100-012368-0260?utm_source=google&utm_source=google&utm_source=google&utm_medium=cpc&utm_medium=cpc&utm_medium=cpc&utm_campaign=dk-css-shopping-smart-GS1100-012368-0260-930&utm_campaign=dk-css-shopping-ss-br-pmax-GS&utm_campaign=dk-css-shopping-ss-br-pmax-GS&ssr=on&shopping_id_click=1100-012368-0260-930&gad_source=1&gad_campaignid=22037743374&gbraid=0AAAAAq16GPbMO-fjrh2SpIiAU5Gv-NjNE&gclid=CjwKCAiAquDXBhApEiwAoyNqBI9QdCuYbrLTC3gyHihVwSGmRzKBtMG7pszyt0_s_5UB86vsBa_MFhoCYukQAvD_BwE";

const allowedContext = "https://schema.org";

const getPage = async (url: string) => {
  return await cheerio.fromURL(url);
};

const validateContext = (context: string, allowedContext: string) => {
  if (context !== allowedContext) {
    throw Error(`Not supported yet, ${context}`);
  }
};

const extractProductGroup = async (): Promise<ExtendedProductGroup | null> => {
  const page = await getPage(testUrl);
  const extraction = page('script[type="application/ld+json"]');

  let productGroup: ExtendedProductGroup | null = null;

  extraction.each((_, element) => {
    try {
      const data = JSON.parse(page(element).text());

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
): WatchItem | null => {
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
  };
};

export const getWatchItem = async () => {
  const result = await extractProductGroup();
  const watchItem = mapToWatchItem(result);

  return watchItem;
};

getWatchItem();
