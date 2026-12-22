export interface TebexCategory {
  id: number;
  name: string;
  slug: string | null;
  description: string;
  order: number;
  display_type?: string;
  packages?: TebexPackage[];
  parent?: TebexCategory | null;
}

export interface TebexPackageMedia {
  type: string;
  name?: string | null;
  url: string;
  primary?: boolean;
  featured?: boolean;
}

export interface TebexPackage {
  id: number;
  name: string;
  description: string;
  image: string | null;
  media?: TebexPackageMedia[] | null;
  type: string;
  category: { id: number; name: string };
  base_price: number;
  sales_tax: number;
  total_price: number;
  currency: string;
  discount: number;
  disable_quantity: boolean;
  disable_gifting: boolean;
  expiration_date: string | null;
  created_at: string;
  updated_at: string;
  order: number;
  sale?: {
    active: boolean;
    discount: number;
  } | null;
}

export interface TebexBasketPackage {
  qty: number;
  type: string;
  package?: TebexPackage;
}

export interface TebexBasket {
  ident: string;
  complete: boolean;
  id: number;
  email: string;
  country: string;
  ip: string;
  username_id: string | number | null;
  username: string | null;
  cancel_url: string;
  complete_url: string;
  complete_auto_redirect: boolean;
  base_price: number;
  sales_tax: number;
  total_price: number;
  currency: string;
  packages: TebexBasketPackage[];
  coupons?: { coupon_code: string }[];
  giftcards?: { card_number: string }[];
  creator_code?: string | null;
  links?: {
    checkout?: string;
    payment?: string;
  };
}

export interface TebexRecentPayment {
  username: string;
  username_id?: string | number;
  avatar_url?: string | null;
  package?: { name: string } | null;
  price?: number | null;
  currency?: string | null;
}

/** Sidebar modules the store owner has switched on in the Tebex panel. */
export type TebexSidebarModule =
  | { id: number; type: "featured_package"; data: { header: string; package?: TebexPackage | null } }
  | {
      id: number;
      type: "recent_payments";
      data: { header: string; payments?: TebexRecentPayment[] | null };
    }
  | {
      id: number;
      type: "top_customer";
      data: { header: string; username?: string | null; total?: number | null };
    };

export interface TebexAuthProvider {
  name: string;
  url: string;
}

export interface TebexApiResponse<T> {
  data: T;
}
