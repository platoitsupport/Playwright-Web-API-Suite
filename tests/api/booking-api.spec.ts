import type { BookingResponse } from '../../src/models/booking';
import { createBookingPayload } from '../../src/data/test-data-factory';
import { expect, test } from '../fixtures/test-fixtures';

for (const { roomId, nights } of [
  { roomId: 1, nights: 2 },
  { roomId: 2, nights: 3 },
]) {
  test(`creates and verifies a booking for room ${roomId} staying ${nights} nights`, async ({
    bookingApi,
    createdBookingIds,
  }) => {
    const payload = createBookingPayload(roomId, nights);
    const response = await bookingApi.createBooking(payload);
    const created: BookingResponse = await response.json();

    if (Number.isInteger(created.bookingid) && created.bookingid > 0) {
      createdBookingIds.push(created.bookingid);
    }

    expect(response.status()).toBe(201);
    expect(created.bookingid).toBeGreaterThan(0);
    expect(created.booking).toMatchObject({
      roomid: payload.roomid,
      firstname: payload.firstname,
      lastname: payload.lastname,
      depositpaid: payload.depositpaid,
      bookingdates: payload.bookingdates,
    });

    if (created.booking.email != null) {
      expect(created.booking.email).toBe(payload.email);
    }
    if (created.booking.phone != null) {
      expect(created.booking.phone).toBe(payload.phone);
    }
  });
}
