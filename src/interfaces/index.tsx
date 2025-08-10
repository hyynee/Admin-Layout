export interface Account {
    account_id: number;
    full_name: string;
    email: string;
    password: string;
    role_id: string;
    role: Role;
    bill: Bill[];
    goodsreceipt: GoodsReceipt[];
    order: Order[];
    cart: Cart[];
    reviews: Review[];
    invoices: Invoice[];
}

export interface Bill {
    bill_id: number;
    account_id: number;
    date: Date;
    total_price: number;
    address: string;
    customer_id: number;
    discount_code: string;
    discounted_price?: string;
    account: Account;
    customer: Customer;
    discount: Discount;
}

export interface Brand {
    brand_id: number;
    brand_name: string;
    description?: string;
    createdAt: Date;
    updatedAt: Date;
    product: Product[];
}

export interface Category {
    category_id: number;
    category_name: string;
    description?: string;
    createdAt: Date;
    updatedAt: Date;
    product: Product[];
}

export interface Customer {
    customer_id: number;
    customer_name: string;
    phone_number: string;
    bill: Bill[];
}

export interface Cart {
    cart_id: number;
    account_id: number;
    product_id: number;
    quantity: number;
    price: number;
    account: Account;
    product: Product;
}

export interface Discount {
    discount_code: string;
    condition: string;
    discount: string;
    start_date: Date;
    end_date: Date;
    active: string;
    bill: Bill[];
}

export interface Order {
    order_id: number;
    account_id: number;
    stripe_session_id?: string;
    order_date: Date;
    total_price: number;
    delivery_status: string;
    payment_status: string;
    payment_method: string;
    account: Account;
    order_items: OrderItem[];
    shipping_address: string;
}

export interface OrderItem {
    order_item_id: number;
    order_id: number;
    product_id: number;
    quantity: number;
    price: number;
    order: Order;
    product: Product;
}

export interface GoodsReceipt {
    receipt_id: number;
    goodsreceipt_name: string;
    date: Date;
    total_price: number;
    supplier_id: number;
    account_id: number;
    account: Account;
    supplier: Supplier;
    goodsreceipt_detail: GoodsReceiptDetail[];
}

export interface GoodsReceiptDetail {
    receiptdetail_id: number;
    product_id: number;
    quantity: number;
    receipt_id: number;
    input_price: number;
    product: Product;
    goodsreceipt: GoodsReceipt;
}

export interface ResetToken {
    id: string;
    token: string;
    userId: number;
    expiryDate: Date;
    createdAt: Date;
    updatedAt: Date;
}

export interface KhuyenMai {
    STT: number;
    TEN: string;
    MA: string;
    DIEUKIEN: string;
    GIAMGIA: string;
    NGAYBD: Date;
    NGAYKT: Date;
    TRANGTHAI: string;
}

export interface Product {
    product_id: number;
    category_id: number;
    brand_id: number;
    product_name: string;
    output_price: number;
    input_price: number;
    country: string;
    year_of_product: number;
    discount_percent: number;
    quantity: number;
    image_path: string;
    description?: string;
    original_price?: number;
    goodsreceipt_detail: GoodsReceiptDetail[];
    brand: Brand;
    category: Category;
    Renamedreturn: RenamedReturn[];
    warrantydetail: WarrantyDetail[];
    order_items: OrderItem[];
    cart: Cart[];
    reviews: Review[];
    supplier_id?: number;
    supplier?: Supplier;
    rating?: number;
    review_count?: number;
    product_entry: ProductEntry[];
}

export interface ProductEntry {
    entry_id: number;
    product_id: number;
    supplier_id: number;
    quantity_added: number;
    entry_date: Date;
    product: Product;
    supplier: Supplier;
}

export interface ProductGroup {
    product_group_id: number;
    product_group_name: string;
}

export interface RenamedReturn {
    return_id: number;
    product_id: number;
    date_return: Date;
    reason: string;
    product: Product;
}

export interface Role {
    role_id: string;
    role_name: string;
    account: Account[];
}
export interface AppSession {
    email: string;
    token: string;
    role_id: string | number;
    isActive: boolean;
    [key: string]: any;
}

export interface Supplier {
    supplier_id: number;
    supplier_name: string;
    address: string;
    phone_number: string;
    products: Product[];
    product_entries: ProductEntry[];
    goodsreceipt: GoodsReceipt[];
}

export interface WarrantyDetail {
    warranty_detai_id: number;
    product_id: number;
    start_date: Date;
    end_date: Date;
    warranty_date: Date;
    reason: string;
    warranty_status: string;
    product: Product;
}

export interface Review {
    review_id: number;
    product_id: number;
    account_id: number;
    rating: number;
    comment: string;
    created_at: Date;
    updated_at: Date;
    product: Product;
    account: Account;
}

export enum InvoiceStatus {
    PAID = "PAID",
    PENDING = "PENDING",
}

export interface Invoice {
    id: string;
    invoiceName: string;
    total: number;
    status: InvoiceStatus;
    date: Date;
    dueDate: number;
    fromName: string;
    fromEmail: string;
    formAddress: string;
    toName: string;
    toEmail: string;
    toAddress: string;
    currency: string;
    invoiceNumber: number;
    note?: string;
    invoiceItemDesc: string;
    invoiceItemQuantity: number;
    invoiceItemRate: number;
    accountId?: number;
    createdAt: Date;
    updatedAt: Date;
    account?: Account;
}

export interface TotalPriceItem {
    date: string;
    totalPrice: number;
}

export interface BestSellingProduct {
    productId: number;
    name: string;
    soldQuantity: number;
    totalRevenue: number;
}

export interface TotalProfit {
    revenue: number;
    cost: number;
    profit: number;
}

export interface TopCustomer {
    customerId: number;
    name: string;
    totalSpent: number;
    orderCount: number;
}

export interface MonthlyRevenue {
    current_month: number;
    current_year: number;
    current_revenue: number;
    previous_month: number;
    previous_year: number;
    previous_revenue: number;
    growth_rate: number;
}


export interface MonthlySalesData {
    month: number;
    year: number;
    revenue: number;
}