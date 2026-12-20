export const isPriceDrop = (fetchedPrice: string | null, spyPrice: string) => {
  return fetchedPrice && Number(fetchedPrice) < Number(spyPrice);
};
