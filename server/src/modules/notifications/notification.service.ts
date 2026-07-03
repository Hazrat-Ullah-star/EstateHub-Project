import { NotificationType } from '@prisma/client';
import { prisma } from '../../config/db';
import { emitToUser } from '../../socket';

export interface CreateNotificationInput {
  userId: string;
  title: string;
  message: string;
  type?: NotificationType;
  link?: string;
}

export async function createNotification(input: CreateNotificationInput) {
  const notification = await prisma.notification.create({
    data: {
      userId: input.userId,
      title: input.title,
      message: input.message,
      type: input.type ?? NotificationType.SYSTEM,
      link: input.link,
    },
  });

  emitToUser(input.userId, 'receive_notification', notification);

  return notification;
}

export async function notifyWishlistPriceChange(
  propertyId: string,
  propertyTitle: string,
  oldPrice: number,
  newPrice: number
) {
  const wishlists = await prisma.wishlist.findMany({
    where: { propertyId },
    select: { userId: true },
  });

  const direction = newPrice < oldPrice ? 'dropped' : 'increased';
  const formattedOld = oldPrice.toLocaleString();
  const formattedNew = newPrice.toLocaleString();

  await Promise.all(
    wishlists.map((entry) =>
      createNotification({
        userId: entry.userId,
        title: 'Price Change Alert',
        message: `The price of "${propertyTitle}" has ${direction} from $${formattedOld} to $${formattedNew}.`,
        type: NotificationType.PRICE,
        link: `/properties/${propertyId}`,
      })
    )
  );
}
