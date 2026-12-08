import { Button, Card, Image, Text } from "@chakra-ui/react";
import type { SpyItem } from "@/types/SpyItem";
import { dialog } from "./popover";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createSpy } from "@/services/spyService";

interface SpyPreviewProps {
  spyItem: SpyItem;
}

export const SpyPreview = ({ spyItem }: SpyPreviewProps) => {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: createSpy,
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["spies"] });
    },
  });

  const handleSpy = (spyItem: SpyItem) => {
    mutation.mutate({ ...spyItem });
    console.log("spy");
    dialog.close("a", "");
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
        <Button variant="solid" onClick={() => handleSpy(spyItem)}>
          Yes, start spying!
        </Button>
        <Button variant="ghost" onClick={handleCancel}>
          Cancel
        </Button>
      </Card.Footer>
    </Card.Root>
  );
};
