import { test as base, expect } from '@playwright/test';
import { BookingApi } from '../../src/api/booking-api';

interface TestFixtures {
  bookingApi: BookingApi;
  createdBookingIds: number[];
}

export const test = base.extend<TestFixtures>({
  bookingApi: async ({ request }, use) => {
    await use(new BookingApi(request));
  },
  createdBookingIds: async ({ bookingApi }, use) => {
    const bookingIds: number[] = [];
    await use(bookingIds);

    if (bookingIds.length === 0) {
      return;
    }

    await bookingApi.authenticate();
    for (const bookingId of bookingIds) {
      const response = await bookingApi.deleteBooking(bookingId);
      if (!response.ok()) {
        throw new Error(`Cleanup failed for booking ${bookingId}: HTTP ${response.status()}.`);
      }
    }
  },
});

export { expect };
