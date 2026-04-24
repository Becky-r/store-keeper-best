export interface Product {
  id: string
  name: string
  description?: string
  barcode: string
  price: number
  cost: number
  category: string
  brand?: string
  sku: string
  stock: number
  minStock: number
  maxStock: number
  unit: string // 'piece', 'kg', 'liter', etc.
  expiryDate?: Date
  supplier: string
  createdAt: Date
  updatedAt: Date
  isActive: boolean
}

export interface Sale {
  id: string
  receiptId: string
  items: SaleItem[]
  subtotal: number
  tax: number
  discount: number
  total: number
  paymentMethod: "cash" | "card" | "mobile_money"
  paymentStatus: "completed" | "pending" | "failed"
  cashierId: string
  customerId?: string
  createdAt: Date
  notes?: string
}

export interface SaleItem {
  productId: string
  product: Product
  quantity: number
  unitPrice: number
  discount: number
  total: number
}

export interface StockMovement {
  id: string
  productId: string
  type: "sale" | "purchase" | "adjustment" | "return" | "damage" | "expired"
  quantity: number
  previousStock: number
  newStock: number
  reason?: string
  reference?: string // sale ID, purchase order, etc.
  createdAt: Date
  createdBy: string
}

export interface Supplier {
  id: string
  name: string
  contact: string
  email?: string
  phone?: string
  address?: string
  rating: number
  totalOrders: number
  onTimeDeliveries: number
  createdAt: Date
}

export interface Customer {
  id: string
  name: string
  email?: string
  phone?: string
  address?: string
  totalPurchases: number
  totalSpent: number
  lastVisit?: Date
  createdAt: Date
}

export interface DashboardStats {
  todaySales: number
  todayTransactions: number
  lowStockItems: number
  expiringItems: number
  totalProducts: number
  totalRevenue: number
  topSellingProducts: Array<{
    product: Product
    quantitySold: number
    revenue: number
  }>
  recentSales: Sale[]
}

export interface CartItem {
  product: Product
  quantity: number
  discount: number
}

export interface BarcodeLabel {
  productId: string
  barcode: string
  productName: string
  price: number
  sku: string
}
