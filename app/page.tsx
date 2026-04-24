"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Package, BarChart3, Scan, AlertTriangle, DollarSign, Calendar, Settings } from "lucide-react"
import { mockProducts, mockSales } from "@/lib/mock-data"
import type { DashboardStats } from "@/lib/types"
import { POSSystem } from "@/components/pos-system"
import { InventoryManagement } from "@/components/inventory-management"
import { BarcodeManagement } from "@/components/barcode-management"
import { AnalyticsDashboard } from "@/components/analytics-dashboard"
import { AdvancedFeatures } from "@/components/advanced-features"
import { Sidebar } from "@/components/sidebar"
import { CustomerManagement } from "@/components/customer-management"
import { SupplierPortal } from "@/components/supplier-portal"
import { PaymentGateway } from "@/components/payment-gateway"
import { SecurityAccess } from "@/components/security-access"
import { Integrations } from "@/components/integrations"
import { SettingsComponent } from "@/components/settings"

export default function StorekeeperDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  // Calculate dashboard statistics
  const stats: DashboardStats = {
    todaySales: mockSales.reduce((sum, sale) => sum + sale.total, 0),
    todayTransactions: mockSales.length,
    lowStockItems: mockProducts.filter((p) => p.stock <= p.minStock).length,
    expiringItems: mockProducts.filter(
      (p) => p.expiryDate && new Date(p.expiryDate) <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    ).length,
    totalProducts: mockProducts.length,
    totalRevenue: mockSales.reduce((sum, sale) => sum + sale.total, 0),
    topSellingProducts: [],
    recentSales: mockSales.slice(-5),
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex">
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 shadow-sm">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-4">
                <h1 className="text-2xl font-bold text-slate-900">StoreKeeper Pro</h1>
              </div>
              <div className="flex items-center space-x-4">
                <Button variant="outline" size="sm">
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </Button>
                <div className="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">SK</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8 overflow-y-auto">
          <div className="space-y-6">
            {/* Overview Content */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Today's Sales</CardTitle>
                      <DollarSign className="h-4 w-4" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">${stats.todaySales.toFixed(2)}</div>
                      <p className="text-xs text-blue-100">{stats.todayTransactions} transactions</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Total Products</CardTitle>
                      <Package className="h-4 w-4" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stats.totalProducts}</div>
                      <p className="text-xs text-green-100">Active inventory items</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Low Stock Alert</CardTitle>
                      <AlertTriangle className="h-4 w-4" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stats.lowStockItems}</div>
                      <p className="text-xs text-orange-100">Items need restocking</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-r from-red-500 to-red-600 text-white">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Expiring Soon</CardTitle>
                      <Calendar className="h-4 w-4" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stats.expiringItems}</div>
                      <p className="text-xs text-red-100">Items expire within 7 days</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Quick Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                    <CardDescription>Access frequently used features</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <Button
                        onClick={() => setActiveTab("pos")}
                        className="h-20 flex flex-col items-center justify-center space-y-2"
                      >
                        <ShoppingCart className="h-6 w-6" />
                        <span>New Sale</span>
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => setActiveTab("inventory")}
                        className="h-20 flex flex-col items-center justify-center space-y-2"
                      >
                        <Package className="h-6 w-6" />
                        <span>Add Product</span>
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => setActiveTab("barcode")}
                        className="h-20 flex flex-col items-center justify-center space-y-2"
                      >
                        <Scan className="h-6 w-6" />
                        <span>Scan Barcode</span>
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => setActiveTab("reports")}
                        className="h-20 flex flex-col items-center justify-center space-y-2"
                      >
                        <BarChart3 className="h-6 w-6" />
                        <span>View Reports</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Sales</CardTitle>
                      <CardDescription>Latest transactions</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {stats.recentSales.map((sale) => (
                          <div key={sale.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                            <div>
                              <p className="font-medium">{sale.receiptId}</p>
                              <p className="text-sm text-slate-600">
                                {sale.items.length} items • {sale.paymentMethod}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold">${sale.total.toFixed(2)}</p>
                              <Badge variant="secondary" className="text-xs">
                                {sale.paymentStatus}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Inventory Alerts</CardTitle>
                      <CardDescription>Items requiring attention</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {mockProducts
                          .filter(
                            (p) =>
                              p.stock <= p.minStock ||
                              (p.expiryDate &&
                                new Date(p.expiryDate) <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)),
                          )
                          .map((product) => (
                            <div
                              key={product.id}
                              className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                            >
                              <div>
                                <p className="font-medium">{product.name}</p>
                                <p className="text-sm text-slate-600">
                                  Stock: {product.stock} {product.unit}
                                </p>
                              </div>
                              <div className="flex flex-col items-end space-y-1">
                                {product.stock <= product.minStock && (
                                  <Badge variant="destructive" className="text-xs">
                                    Low Stock
                                  </Badge>
                                )}
                                {product.expiryDate &&
                                  new Date(product.expiryDate) <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) && (
                                    <Badge variant="outline" className="text-xs border-orange-500 text-orange-600">
                                      Expiring Soon
                                    </Badge>
                                  )}
                              </div>
                            </div>
                          ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {/* Other Tab Contents */}
            {activeTab === "pos" && <POSSystem />}
            {activeTab === "inventory" && <InventoryManagement />}
            {activeTab === "barcode" && <BarcodeManagement />}
            {activeTab === "reports" && <AnalyticsDashboard />}
            {activeTab === "advanced" && <AdvancedFeatures />}
            {activeTab === "customers" && <CustomerManagement />}
            {activeTab === "suppliers" && <SupplierPortal />}
            {activeTab === "payments" && <PaymentGateway />}
            {activeTab === "security" && <SecurityAccess />}
            {activeTab === "integrations" && <Integrations />}
            {activeTab === "settings" && <SettingsComponent />}
          </div>
        </main>
      </div>
    </div>
  )
}
