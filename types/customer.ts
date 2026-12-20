export interface CustomerProfile {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email?: string;
  nationalCode?: string;
  joinedAt: string;
}

export interface Address {
  id: string;
  title: string;
  recipientName: string;
  phone: string;
  province: string;
  city: string;
  fullAddress: string;
  postalCode: string;
  isDefault: boolean;
}

export interface AddressFormValues {
  title: string;
  recipientName: string;
  phone: string;
  province: string;
  city: string;
  fullAddress: string;
  postalCode: string;
  isDefault: boolean;
}
