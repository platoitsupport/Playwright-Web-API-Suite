import type { APIRequestContext, APIResponse } from '@playwright/test';
import type { BookingRequest, LoginResponse } from '../models/booking';

const apiBaseUrl = (process.env.API_BASE_URL ?? 'https://automationintesting.online').replace(/\/+$/, '');

export class BookingApi {
  private token: string | undefined;

  constructor(private readonly request: APIRequestContext) {}

  async createBooking(payload: BookingRequest): Promise<APIResponse> {
    return this.request.post(`${apiBaseUrl}/api/booking`, {
      data: payload,
      headers: { Accept: 'application/json' },
    });
  }

  async authenticate(): Promise<void> {
    const response = await this.request.post(`${apiBaseUrl}/api/auth/login`, {
      data: {
        username: process.env.ADMIN_USERNAME ?? 'admin',
        password: process.env.ADMIN_PASSWORD ?? 'password',
      },
      headers: { Accept: 'application/json' },
    });

    if (response.status() !== 200) {
      throw new Error(`Admin login failed with HTTP ${response.status()}. Check the configured demo credentials.`);
    }

    const cookieToken = (await this.request.storageState()).cookies
      .find((cookie) => cookie.name === 'token')?.value;

    if (cookieToken) {
      this.token = cookieToken;
      return;
    }

    const body: LoginResponse = await response.json();
    if (typeof body.token !== 'string' || body.token.length === 0) {
      throw new Error('Admin login succeeded but did not return a token cookie or token value.');
    }
    this.token = body.token;
  }

  async getBookingById(bookingId: number): Promise<APIResponse> {
    return this.request.get(`${apiBaseUrl}/api/booking/${bookingId}`, {
      headers: this.authHeaders(),
    });
  }

  async deleteBooking(bookingId: number): Promise<APIResponse> {
    return this.request.delete(`${apiBaseUrl}/api/booking/${bookingId}`, {
      headers: this.authHeaders(),
    });
  }

  private authHeaders(): Record<string, string> {
    if (!this.token) {
      throw new Error('Authenticate before requesting a protected booking endpoint.');
    }
    return { Cookie: `token=${this.token}` };
  }
}
