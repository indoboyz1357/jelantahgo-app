
// From the user's spec:
// Form Registrasi (nama, no HP, alamat lengkap, kecamatan, kota, share lokasi (Google Maps Pin), bank/no rekening, referral).
// Data di Firestore: nama, no HP, alamat, total liter, jumlah downline.
export interface Customer {
  id: string; // Document ID
  name: string;
  phoneNumber: string;
  address: string;
  district: string;
  city: string;
  location: { // Google Maps Pin
    latitude: number;
    longitude: number;
  };
  bank?: {
    name: string;
    accountNumber: string;
  };
  referralCode?: string;
  totalLiters: number;
  downlineCount: number;
}

// from the user's spec:
// Setelah registrasi → buat pickup_request di Firestore.
export interface PickupRequest {
    id: string; // Document ID
    customerId: string;
    requestTime: Date;
    status: 'pending' | 'accepted';
}


// From the user's spec:
// Card Pick Up (Order List)
// List dari Firestore collection orders.
// Data: nama, no HP, kecamatan, kota, liter.
// Assign kurir manual/otomatis (field assigned_courier).
// Tracking order real-time (status: Siap → On Process → Selesai).
export interface Order {
  id: string; // Document ID
  customer: {
    name: string;
    phoneNumber: string;
    district: string;
    city: string;
  };
  liters: number;
  assignedCourierId?: string;
  status: 'ready' | 'in_process' | 'completed' | 'cancelled';
  cancellationReason?: string;
  pickupPhotoUrl?: string; // from firebase storage
  createdAt: Date;
  updatedAt: Date;
}

// From the user's spec:
// Role-based auth pakai Firebase Authentication + Custom Claims.
// Bisa tambah/edit/hapus user: Admin, Kurir, Warehouse.
export type UserRole = 'admin' | 'courier' | 'warehouse';

export interface User {
    id: string; // Firebase Auth UID
    email: string;
    role: UserRole;
    displayName?: string;
}

// From the user's spec:
// Collection settings untuk harga range liter.
export interface PriceRange {
    minLiters: number;
    maxLiters: number;
    pricePerLiter: number;
}

export interface Settings {
    id: 'pricing'; // Singleton document
    priceRanges: PriceRange[];
}

// From the user's spec:
// Customer Billing = liter × harga range.
// Fee Kurir = liter × Rp1.000.
// Komisi Referral = liter × Rp200.
// Semua data tersimpan di Firestore collection billing.
export interface Billing {
    id: string; // Document ID, maybe same as order ID?
    orderId: string;
    customerId: string;
    customerBilling: number;
    courierFee: number;
    referralFee: number;
    paymentProofUrl?: string; // from firebase storage
    status: 'unpaid' | 'paid';
    invoiceGeneratedAt?: Date;
    paidAt?: Date;
}

// From the user's spec:
// Collection courier_locations simpan koordinat real-time.
export interface CourierLocation {
    id: string; // Courier's UID
    location: {
        latitude: number;
        longitude: number;
    };
    lastUpdated: Date;
}
