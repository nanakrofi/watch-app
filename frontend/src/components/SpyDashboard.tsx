import { Container, Grid, GridItem, Stack } from "@chakra-ui/react";
import { SpyInput } from "./SpyInput";
import { dialog } from "./popover";
import { getSpyItems } from "@/services/spyService";
import { useQuery } from "@tanstack/react-query";
import { SpyCard } from "./spyCard";

export const SpyDashboard = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["spyItems"],
    queryFn: getSpyItems,
  });

  console.log(data);
  console.log(isLoading);
  console.log(error);
  return (
    <Container padding={10}>
      <Stack flexDirection="row" justifyContent="center">
        <SpyInput />
      </Stack>
      <Grid
        templateColumns="repeat(auto-fit, minmax(200px, 200px))"
        padding={20}
      >
        {data?.map((spyItem, index) => (
          <GridItem key={index}>
            <SpyCard spyItem={spyItem}></SpyCard>
          </GridItem>
        ))}
      </Grid>
      <dialog.Viewport />
    </Container>
  );
};
