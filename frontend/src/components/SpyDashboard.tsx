import { Box, Container, Grid, GridItem, Stack } from "@chakra-ui/react";
import { SpyInput } from "./SpyInput";
import { dialog } from "./popover";
import { getSpyItems } from "@/services/spyService";
import { useQuery } from "@tanstack/react-query";
import { SpyCard } from "./spyCard";
import { Toaster } from "./toaster";
import { toaster } from "./toaster-instance";
import { socket } from "@/socket";
import { useEffect } from "react";

export const SpyDashboard = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["spies"],
    queryFn: getSpyItems,
  });
  useEffect(() => {
    const onPriceDropEvent = (data: {
      priceDrop: string;
      itemName: string;
    }) => {
      console.log(data);
      toaster.create({
        title: "New price update!!",
        description: `${data.itemName} dropped to ${data.priceDrop}`,
      });
    };
    socket.on("price-drop", onPriceDropEvent);
    return () => {
      socket.off("price-drop", onPriceDropEvent);
    };
  }, []);

  console.log(data);
  console.log(isLoading);
  console.log(error);

  return (
    <>
      <Box
        background="red.600"
        width="100%"
        padding="4"
        color="white"
        textAlign="center"
      >
        SPICE
      </Box>
      <Container padding={10}>
        <Stack flexDirection="row" justifyContent="center">
          <SpyInput />
        </Stack>
        <Grid
          templateColumns="repeat(auto-fit, minmax(220px, 200px))"
          gap={10}
          padding={10}
        >
          {data?.map((spyItem, index) => (
            <GridItem key={index}>
              <SpyCard spyItem={spyItem}></SpyCard>
            </GridItem>
          ))}
        </Grid>
        <dialog.Viewport />
        <Toaster />
      </Container>
    </>
  );
};
