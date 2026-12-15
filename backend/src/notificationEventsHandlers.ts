import { io } from "./server";

export const handleNotification = (notificationData: any) => {
  io.emit("price-reduction", notificationData);
};
