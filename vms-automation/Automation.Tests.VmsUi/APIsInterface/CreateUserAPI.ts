export interface CreateUserRequest {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  phoneNumberCountryId: number | null;
  phoneNumberPrefix: string;
}

export interface CreateUserResponse {
  responseCode: number;
  event_user_id: number;
  user_id: number;
  event_id: number;
  is_checkedIn: boolean;
  full_name: string;
  phone_number: string;
  phone_number_validation_response_code: number;
  phone_number_validation_response_message: string;
  email: string;
}
