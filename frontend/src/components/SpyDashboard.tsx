import { Container } from "@chakra-ui/react";
import { SpyInput } from "./SpyInput";
import { dialog } from "./popover";

export const SpyDashboard = () => {
  return (
    <Container padding={10}>
      <SpyInput />
      <dialog.Viewport />
    </Container>
  );
};
