import { Card, Image, Text } from "@chakra-ui/react";
import type { SpyItem } from "@/types/SpyItem";

interface SpyCardProps {
  spyItem: SpyItem;
}

export const SpyCard = ({ spyItem }: SpyCardProps) => {
  return (
    <Card.Root width="100%" overflow="hidden">
      <Image src={spyItem.image} alt={spyItem.name} objectFit="contain" />
      <Card.Body gap="2">
        <Card.Title>{spyItem.name}</Card.Title>
        {spyItem.brand && <Card.Description>{spyItem.brand}</Card.Description>}
        <Text textStyle="lg" fontWeight="medium" letterSpacing="tight" mt="2">
          {spyItem.startedPrice} {spyItem.currency}
        </Text>
      </Card.Body>
    </Card.Root>
  );
};
