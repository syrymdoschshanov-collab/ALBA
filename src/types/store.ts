export type BrandName =
  | 'Caterpillar'
  | 'Perkins'
  | 'Manitou'
  | 'Liebherr'
  | 'Daewoo'
  | 'Komatsu'
  | 'JCB';

export interface SampleCategory {
  id: string;
  title: string;
  brands: BrandName[];
  exampleCodes: string;
  description: string;
  leadTime: string;
  imageUrl: string;
}

export interface BrandProfile {
  name: BrandName;
  focus: string;
  popularLines: string;
}

export interface InquiryPayload {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  companyName?: string;
  brand: BrandName | 'Несколько брендов';
  machineModel?: string;
  partDetails: string;
  deliveryPreference: 'air_express' | 'auto_consolidated' | 'standard_china';
}

export interface InquiryRecord extends InquiryPayload {
  id: string;
  createdAt: string;
  targetEmail: string;
}
