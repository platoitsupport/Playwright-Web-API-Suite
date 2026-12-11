import { randomInt } from 'node:crypto';
import type { BookingRequest } from '../models/booking';

function dateFromToday(daysFromNow: number): string {
  const date = new Date();
  date.setUTCHours(0, 0, 0, 0);
  date.setUTCDate(date.getUTCDate() + daysFromNow);
  return date.toISOString().slice(0, 10);
}

export function createBookingPayload(roomId: number, nights: number): BookingRequest {
  if (!Number.isInteger(roomId) || roomId < 1) {
    throw new RangeError(`roomId must be a positive integer; received ${roomId}`);
  }
  if (!Number.isInteger(nights) || nights < 1) {
    throw new RangeError(`nights must be a positive integer; received ${nights}`);
  }

  const suffix = randomInt(1000, 10_000);
  const checkInOffset = randomInt(45, 210);

  return {
    roomid: roomId,
    firstname: `PlatoGuest${suffix}`,
    lastname: `Test${randomInt(1000, 10_000)}`,
    depositpaid: true,
    email: `qa${suffix}@pm.me`,
    phone: String(randomInt(10_000_000_000, 99_999_999_999)),
    bookingdates: {
      checkin: dateFromToday(checkInOffset),
      checkout: dateFromToday(checkInOffset + nights),
    },
  };
}
