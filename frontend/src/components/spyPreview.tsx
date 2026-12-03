import { Button, Card, Image, Text } from "@chakra-ui/react";
import type { SpyItem } from "@/types/SpyItem";
import { dialog } from "./popover";
import { useQueryClient } from "@tanstack/react-query";

interface SpyPreviewProps {
  spyItem: SpyItem;
}
const queryClient = useQueryClient();

export const SpyPreview = ({ spyItem }: SpyPreviewProps) => {
  const handleSpy = () => {
    console.log("spy");
    dialog.close("a", "");
    queryClient.invalidateQueries({ queryKey: ["spies"] });
  };

  const handleCancel = () => {
    dialog.close("a", "");
  };

  return (
    <Card.Root overflow="hidden">
      <Image src={spyItem.image} alt={spyItem.name} />
      <Card.Body gap="2">
        <Card.Title>{spyItem.name}</Card.Title>
        <Card.Description>{spyItem.brand}</Card.Description>
        <Text textStyle="2xl" fontWeight="medium" letterSpacing="tight" mt="2">
          {spyItem.price} {spyItem.currency}
        </Text>
      </Card.Body>
      <Card.Footer gap="2">
        <Button variant="solid" onClick={handleSpy}>
          Yes, start spying!
        </Button>
        <Button variant="ghost" onClick={handleCancel}>
          Cancel
        </Button>
      </Card.Footer>
    </Card.Root>
  );
};
