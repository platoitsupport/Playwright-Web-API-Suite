export interface BookingDates {
  checkin: string;
  checkout: string;
}

export interface BookingRequest {
  roomid: number;
  firstname: string;
  lastname: string;
  depositpaid: boolean;
  email: string;
  phone: string;
  bookingdates: BookingDates;
}

export interface BookingResponse {
  bookingid: number;
  booking: Partial<BookingRequest> & Pick<
    BookingRequest,
    'roomid' | 'firstname' | 'lastname' | 'depositpaid' | 'bookingdates'
  >;
}

export interface LoginResponse {
  token?: unknown;
}
