import type { DefaultResponse } from './sharedApiTypes';

export interface AddressFields {
  city: string;
  country: string;
  name: string;
  street: string;
  zipCode: string;
}

export type StandardAddress = 'addressBilling' | 'addressDelivery';

export interface AddressResponse extends DefaultResponse {
  city: string;
  country: string;
  name: string;
  standardAddress: StandardAddress[];
  street: string;
  zipCode: string;
}

export interface BaseAddress extends AddressFields {
  standardAddress: StandardAddress[];
}

export interface Address extends BaseAddress {
  id: string;
  label: string;
  name: string;
}

export interface AddressInput extends BaseAddress {
  id: string | null;
}

export interface AddAddressRequest {
  address: AddressInput;
}

export interface UpdateAddressRequest {
  address: AddressInput;
  id: string;
}
