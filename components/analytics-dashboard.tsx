"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart,
} from "recharts"
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Package,
  Download,
  Star,
  AlertTriangle,
} from "lucide-react"
import { mockProducts, mockSuppliers } from "@/lib/mock-data"

export function AnalyticsDashboard() {
  const [dateRange, setDateRange] = useState("7d")
  const [activeTab, setActiveTab] = useState("overview")

  // Generate mock analytics data
  const salesData = [
    { date: "Mon", sales: 1200, transactions: 45, profit: 360 },
    { date: "Tue", sales: 1800, transactions: 62, profit: 540 },
    { date: "Wed", sales: 1400, transactions: 38, profit: 420 },
    { date: "Thu", sales: 2200, transactions: 78, profit: 660 },
    { date: "Fri", sales: 2800, transactions: 95, profit: 840 },
    { date: "Sat", sales: 3200, transactions: 112, profit: 960 },
    { date: "Sun", sales: 2600, transactions: 89, profit: 780 },
  ]

  const categoryData = [
    { name: "Beverages", value: 35, sales: 4200, color: "#3b82f6" },
    { name: "Bakery", value: 25, sales: 3000, color: "#10b981" },
    { name: "Dairy", value: 20, sales: 2400, color: "#f59e0b" },
    { name: "Grains", value: 15, sales: 1800, color: "#ef4444" },
    { name: "Cooking", value: 5, sales: 600, color: "#8b5cf6" },
  ]

  const topProducts = [
    { id: "1", name: "Coca Cola 500ml", sold: 156, revenue: 390, profit: 187.2, trend: "up" },
    { id: "2", name: "White Bread Loaf", sold: 89, revenue: 160.2, profit: 80.1, trend: "up" },
    { id: "3", name: "Milk 1L", sold: 67, revenue: 214.4, profit: 80.4, trend: "down" },
    { id: "4", name: "Rice 5kg", sold: 34, revenue: 425, profit: 153, trend: "up" },
    { id: "5", name: "Cooking Oil 1L", sold: 28, revenue: 134.4, profit: 44.8, trend: "stable" },
  ]

  const supplierPerformance = mockSuppliers.map((supplier) => ({
    ...supplier,
    avgDeliveryTime: Math.floor(Math.random() * 5) + 2,
    qualityScore: (Math.random() * 2 + 3).toFixed(1),
    costEfficiency: Math.floor(Math.random() * 30) + 70,
  }))

  const monthlyTrends = [
    { month: "Jan", revenue: 15000, profit: 4500, customers: 450 },
    { month: "Feb", revenue: 18000, profit: 5400, customers: 520 },
    { month: "Mar", revenue: 22000, profit: 6600, customers: 610 },
    { month: "Apr", revenue: 19000, profit: 5700, customers: 580 },
    { month: "May", revenue: 25000, profit: 7500, customers: 680 },
    { month: "Jun", revenue: 28000, profit: 8400, customers: 750 },
  ]

  // Calculate key metrics
  const totalRevenue = salesData.reduce((sum, day) => sum + day.sales, 0)
  const totalTransactions = salesData.reduce((sum, day) => sum + day.transactions, 0)
  const totalProfit = salesData.reduce((sum, day) => sum + day.profit, 0)
  const avgOrderValue = totalRevenue / totalTransactions
  const profitMargin = (totalProfit / totalRevenue) * 100

  const exportAnalyticsData = () => {
    const exportData = {
      dateRange,
      totalRevenue,
      totalTransactions,
      totalProfit,
      avgOrderValue,
      profitMargin,
      salesData,
      categoryData,
      topProducts,
      supplierPerformance,
      monthlyTrends,
      generatedAt: new Date().toISOString(),
    }

    const dataStr = JSON.stringify(exportData, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `analytics-report-${dateRange}-${new Date().toISOString().split("T")[0]}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      {/* Header with Date Range Selector */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Analytics Dashboard</h2>
          <p className="text-slate-600">Track your business performance and insights</p>
        </div>
        <div className="flex gap-2">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 3 months</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm" onClick={exportAnalyticsData}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="sales">Sales Analysis</TabsTrigger>
          <TabsTrigger value="products">Product Performance</TabsTrigger>
          <TabsTrigger value="suppliers">Supplier Analytics</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Key Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600">Total Revenue</p>
                    <p className="text-2xl font-bold">${totalRevenue.toLocaleString()}</p>
                    <p className="text-xs text-green-600 flex items-center mt-1">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      +12.5% vs last week
                    </p>
                  </div>
                  <DollarSign className="h-8 w-8 text-green-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600">Transactions</p>
                    <p className="text-2xl font-bold">{totalTransactions}</p>
                    <p className="text-xs text-green-600 flex items-center mt-1">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      +8.2% vs last week
                    </p>
                  </div>
                  <ShoppingCart className="h-8 w-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600">Avg Order Value</p>
                    <p className="text-2xl font-bold">${avgOrderValue.toFixed(2)}</p>
                    <p className="text-xs text-red-600 flex items-center mt-1">
                      <TrendingDown className="h-3 w-3 mr-1" />
                      -2.1% vs last week
                    </p>
                  </div>
                  <Package className="h-8 w-8 text-orange-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600">Profit Margin</p>
                    <p className="text-2xl font-bold">{profitMargin.toFixed(1)}%</p>
                    <p className="text-xs text-green-600 flex items-center mt-1">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      +1.8% vs last week
                    </p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-purple-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Sales Trend</CardTitle>
                <CardDescription>Daily sales performance over the last week</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip formatter={(value, name) => [`$${value}`, name === "sales" ? "Sales" : "Profit"]} />
                    <Area
                      type="monotone"
                      dataKey="sales"
                      stackId="1"
                      stroke="#3b82f6"
                      fill="#3b82f6"
                      fillOpacity={0.6}
                    />
                    <Area
                      type="monotone"
                      dataKey="profit"
                      stackId="2"
                      stroke="#10b981"
                      fill="#10b981"
                      fillOpacity={0.6}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Sales by Category</CardTitle>
                <CardDescription>Revenue distribution across product categories</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`${value}%`, "Share"]} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Top Products Table */}
          <Card>
            <CardHeader>
              <CardTitle>Top Performing Products</CardTitle>
              <CardDescription>Best selling products in the selected period</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>Units Sold</TableHead>
                    <TableHead>Revenue</TableHead>
                    <TableHead>Profit</TableHead>
                    <TableHead>Trend</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {topProducts.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell className="font-medium">{product.name}</TableCell>
                      <TableCell>{product.sold}</TableCell>
                      <TableCell>${product.revenue}</TableCell>
                      <TableCell>${product.profit}</TableCell>
                      <TableCell>
                        {product.trend === "up" && (
                          <Badge variant="secondary" className="bg-green-100 text-green-800">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            Up
                          </Badge>
                        )}
                        {product.trend === "down" && (
                          <Badge variant="secondary" className="bg-red-100 text-red-800">
                            <TrendingDown className="h-3 w-3 mr-1" />
                            Down
                          </Badge>
                        )}
                        {product.trend === "stable" && <Badge variant="secondary">Stable</Badge>}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Sales Analysis Tab */}
        <TabsContent value="sales" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Monthly Revenue Trend</CardTitle>
                <CardDescription>Revenue and profit trends over the last 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={monthlyTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value, name) => [`$${value}`, name === "revenue" ? "Revenue" : "Profit"]} />
                    <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} />
                    <Line type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Sales Insights</CardTitle>
                <CardDescription>Key performance indicators</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Peak Sales Day</span>
                    <span className="font-medium">Saturday</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Best Category</span>
                    <span className="font-medium">Beverages</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Growth Rate</span>
                    <span className="font-medium text-green-600">+15.2%</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Daily Target</span>
                      <span>85%</span>
                    </div>
                    <Progress value={85} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Monthly Target</span>
                      <span>92%</span>
                    </div>
                    <Progress value={92} className="h-2" />
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-2">Recommendations</h4>
                  <ul className="text-sm space-y-1 text-slate-600">
                    <li>• Focus on weekend promotions</li>
                    <li>• Expand beverage inventory</li>
                    <li>• Consider loyalty program</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Hourly Sales Pattern</CardTitle>
              <CardDescription>Average sales by hour of the day</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={[
                    { hour: "9AM", sales: 120 },
                    { hour: "10AM", sales: 180 },
                    { hour: "11AM", sales: 240 },
                    { hour: "12PM", sales: 320 },
                    { hour: "1PM", sales: 380 },
                    { hour: "2PM", sales: 290 },
                    { hour: "3PM", sales: 220 },
                    { hour: "4PM", sales: 260 },
                    { hour: "5PM", sales: 340 },
                    { hour: "6PM", sales: 420 },
                    { hour: "7PM", sales: 380 },
                    { hour: "8PM", sales: 180 },
                  ]}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="hour" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`$${value}`, "Sales"]} />
                  <Bar dataKey="sales" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Product Performance Tab */}
        <TabsContent value="products" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Product Performance Matrix</CardTitle>
                <CardDescription>Sales volume vs profit margin analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockProducts.slice(0, 5).map((product, index) => (
                    <div key={product.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-blue-600">{index + 1}</span>
                        </div>
                        <div>
                          <p className="font-medium">{product.name}</p>
                          <p className="text-sm text-slate-600">
                            Margin: {(((product.price - product.cost) / product.price) * 100).toFixed(1)}%
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">${(Math.random() * 1000 + 500).toFixed(0)}</p>
                        <p className="text-sm text-slate-600">Revenue</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Inventory Turnover</CardTitle>
                <CardDescription>How quickly products are selling</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockProducts.slice(0, 5).map((product) => {
                    const turnoverRate = Math.random() * 10 + 2
                    return (
                      <div key={product.id} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>{product.name}</span>
                          <span className="font-medium">{turnoverRate.toFixed(1)}x</span>
                        </div>
                        <Progress value={(turnoverRate / 12) * 100} className="h-2" />
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Product Categories Performance</CardTitle>
              <CardDescription>Revenue and profit by category</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip formatter={(value, name) => [`$${value}`, "Sales"]} />
                  <Bar dataKey="sales" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Supplier Analytics Tab */}
        <TabsContent value="suppliers" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Supplier Performance Dashboard</CardTitle>
              <CardDescription>Evaluate supplier reliability and cost efficiency</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Supplier</TableHead>
                    <TableHead>On-Time Delivery</TableHead>
                    <TableHead>Avg Delivery Time</TableHead>
                    <TableHead>Quality Score</TableHead>
                    <TableHead>Cost Efficiency</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {supplierPerformance.map((supplier) => (
                    <TableRow key={supplier.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{supplier.name}</p>
                          <p className="text-sm text-slate-600">{supplier.contact}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress
                            value={(supplier.onTimeDeliveries / supplier.totalOrders) * 100}
                            className="h-2 w-16"
                          />
                          <span className="text-sm">
                            {Math.round((supplier.onTimeDeliveries / supplier.totalOrders) * 100)}%
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>{supplier.avgDeliveryTime} days</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span>{supplier.qualityScore}</span>
                        </div>
                      </TableCell>
                      <TableCell>{supplier.costEfficiency}%</TableCell>
                      <TableCell>
                        {supplier.rating >= 4.5 ? (
                          <Badge className="bg-green-100 text-green-800">Excellent</Badge>
                        ) : supplier.rating >= 4.0 ? (
                          <Badge className="bg-blue-100 text-blue-800">Good</Badge>
                        ) : (
                          <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                            <AlertTriangle className="h-3 w-3 mr-1" />
                            Review
                          </Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Supplier Reliability</CardTitle>
                <CardDescription>On-time delivery performance</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={supplierPerformance}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${value}%`, "On-Time Delivery"]} />
                    <Bar
                      dataKey={(supplier) => Math.round((supplier.onTimeDeliveries / supplier.totalOrders) * 100)}
                      fill="#10b981"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Cost Analysis</CardTitle>
                <CardDescription>Supplier cost efficiency comparison</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {supplierPerformance.map((supplier) => (
                    <div key={supplier.id} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{supplier.name}</span>
                        <span className="font-medium">{supplier.costEfficiency}%</span>
                      </div>
                      <Progress value={supplier.costEfficiency} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
