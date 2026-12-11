import type { BookingRequest, BookingResponse } from '../src/models/booking';
import { createBookingPayload } from '../src/data/test-data-factory';
import { BookingPage } from '../src/pages/booking-page';
import { expect, test } from './fixtures/test-fixtures';

test('guest completes a room reservation through the UI', async ({ page }) => {
  const guest = createBookingPayload(1, 2);
  const bookingPage = new BookingPage(page);

  await test.step('Submit a room reservation with unique guest details', async () => {
    await bookingPage.createReservation(guest);
  });
});

test('API-created booking can be retrieved with an admin session', async ({
  bookingApi,
  createdBookingIds,
}) => {
  const payload = createBookingPayload(1, 2);
  const createResponse = await bookingApi.createBooking(payload);
  const created: BookingResponse = await createResponse.json();

  if (Number.isInteger(created.bookingid) && created.bookingid > 0) {
    createdBookingIds.push(created.bookingid);
  }

  expect(createResponse.status()).toBe(201);
  expect(created.bookingid).toBeGreaterThan(0);

  await test.step('Authenticate and retrieve the created booking', async () => {
    await bookingApi.authenticate();
    const getResponse = await bookingApi.getBookingById(created.bookingid);

    expect(getResponse.status()).toBe(200);
    const retrieved: BookingRequest = await getResponse.json();
    expect(retrieved).toMatchObject({
      roomid: payload.roomid,
      firstname: payload.firstname,
      lastname: payload.lastname,
      depositpaid: payload.depositpaid,
      bookingdates: payload.bookingdates,
    });
    if (retrieved.email != null) {
      expect(retrieved.email).toBe(payload.email);
    }
    if (retrieved.phone != null) {
      expect(retrieved.phone).toBe(payload.phone);
    }
  });
});
