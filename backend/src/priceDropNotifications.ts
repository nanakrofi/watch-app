import { io } from "./server";

export const emitPriceDropNotification = (notificationData: any) => {
  io.emit("price-reduction", notificationData);
};
