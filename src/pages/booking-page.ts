import { expect, type Page } from '@playwright/test';
import type { BookingRequest } from '../models/booking';

export class BookingPage {
  constructor(private readonly page: Page) {}

  async createReservation(guest: BookingRequest): Promise<void> {
    await this.page.goto('/');
    await expect(this.page.locator('h1, .hero h1, .display-4').first()).toBeVisible();

    const bookNowButton = this.page.getByRole('link', { name: 'Book now', exact: true }).first();
    await expect(bookNowButton).toBeVisible();
    await bookNowButton.click();
    await expect(this.page).toHaveURL(/\/reservation\//);

    const reservationUrl = new URL(this.page.url());
    reservationUrl.searchParams.set('checkin', guest.bookingdates.checkin);
    reservationUrl.searchParams.set('checkout', guest.bookingdates.checkout);
    await this.page.goto(reservationUrl.toString());

    const reserveButton = this.page.getByRole('button', { name: /reserve now/i });
    await expect(reserveButton).toBeVisible();
    await reserveButton.click();

    await this.page.getByRole('textbox', { name: 'Firstname' }).fill(guest.firstname);
    await this.page.getByRole('textbox', { name: 'Lastname' }).fill(guest.lastname);
    await this.page.getByRole('textbox', { name: 'Email' }).fill(guest.email);
    await this.page.getByRole('textbox', { name: 'Phone' }).fill(guest.phone);
    await reserveButton.click();

    await expect(
      this.page.getByText(/booking confirmed|booking successful|reservation confirmed/i).first(),
    ).toBeVisible({ timeout: 30_000 });
  }
}
