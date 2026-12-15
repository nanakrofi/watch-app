import { Badge } from "@chakra-ui/react";

interface BadgeProps {
  notifications: string;
}
export const RoundBadge = ({ notifications = "1" }: BadgeProps) => {
  return (
    <Badge borderRadius="full" colorPalette="green" variant="subtle">
      {notifications}
    </Badge>
  );
};
