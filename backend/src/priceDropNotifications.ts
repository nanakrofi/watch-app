import { io } from "./server.js";

export interface PriceDropNotificationDTO {
  priceDrop: string;
  itemName: string;
}

export const emitPriceDropNotificationTest = (notificationData: unknown) => {
  io.emit("price-reduction", notificationData);
};

export const emitPriceDropNotification = (
  userId: string,
  data: PriceDropNotificationDTO,
) => {
  io.to(userId).emit("price-drop", {
    data,
  });
};
