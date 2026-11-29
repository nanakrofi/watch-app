import { Container, Stack } from "@chakra-ui/react";
import { SpyInput } from "./SpyInput";
import { dialog } from "./popover";

export const SpyDashboard = () => {
  return (
    <Container padding={10}>
      <Stack flexDirection="row" justifyContent="center">
        <SpyInput />
      </Stack>
      <dialog.Viewport />
    </Container>
  );
};
