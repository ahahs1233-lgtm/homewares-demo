export type CategoryName =
  | 'أطباق وسفرة'
  | 'أكواب وشاي'
  | 'أواني مطبخ'
  | 'ديكور وشموع'
  | 'مفارش ومناشف';

export type RoomName = 'مطبخ' | 'غرفة نوم' | 'صالة';

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: CategoryName;
  room: RoomName;
  description: string;
  material: string;
  isCustom?: boolean;
  createdAt?: number;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export type AppRoute =
  | { page: 'home' }
  | { page: 'catalog'; category?: CategoryName; room?: RoomName }
  | { page: 'product'; productId: string }
  | { page: 'favorites' }
  | { page: 'admin' };
