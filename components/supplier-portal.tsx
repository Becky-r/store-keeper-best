"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Truck, Plus, Search, Mail, DollarSign, Package, Clock, CheckCircle, AlertCircle } from "lucide-react"

interface Supplier {
  id: string
  name: string
  email: string
  phone: string
  address: string
  category: string
  rating: number
  totalOrders: number
  totalValue: number
  lastOrder: string
  status: "active" | "inactive" | "pending"
  deliveryTime: string
}

const mockSuppliers: Supplier[] = [
  {
    id: "1",
    name: "Fresh Foods Wholesale",
    email: "orders@freshfoods.com",
    phone: "+1 555-0101",
    address: "123 Wholesale Blvd, City, State",
    category: "Food & Beverages",
    rating: 4.8,
    totalOrders: 45,
    totalValue: 15750.0,
    lastOrder: "2024-01-15",
    status: "active",
    deliveryTime: "2-3 days",
  },
  {
    id: "2",
    name: "Tech Supplies Co.",
    email: "sales@techsupplies.com",
    phone: "+1 555-0102",
    address: "456 Tech Park, City, State",
    category: "Electronics",
    rating: 4.5,
    totalOrders: 28,
    totalValue: 8900.0,
    lastOrder: "2024-01-12",
    status: "active",
    deliveryTime: "1-2 days",
  },
  {
    id: "3",
    name: "Office Essentials Ltd",
    email: "info@officeessentials.com",
    phone: "+1 555-0103",
    address: "789 Business Ave, City, State",
    category: "Office Supplies",
    rating: 4.2,
    totalOrders: 32,
    totalValue: 5600.0,
    lastOrder: "2024-01-10",
    status: "pending",
    deliveryTime: "3-5 days",
  },
]

export function SupplierPortal() {
  const [suppliers] = useState<Supplier[]>(mockSuppliers)
  const [searchTerm, setSearchTerm] = useState("")

  const filteredSuppliers = suppliers.filter(
    (supplier) =>
      supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      supplier.category.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "inactive":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-600" />
      case "inactive":
        return <AlertCircle className="h-4 w-4 text-gray-600" />
      default:
        return <AlertCircle className="h-4 w-4 text-gray-600" />
    }
  }

  const addSupplier = () => {
    const name = prompt("Enter supplier name:")
    if (name) {
      alert(`Adding new supplier: ${name}`)
      console.log("Adding supplier:", name)
    }
  }

  const createPurchaseOrder = () => {
    alert("Opening purchase order creation form...")
    console.log("Creating new purchase order")
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Supplier Portal</h2>
          <p className="text-slate-600">Manage supplier relationships and procurement</p>
        </div>
        <Button onClick={addSupplier}>
          <Plus className="h-4 w-4 mr-2" />
          Add Supplier
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Suppliers</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{suppliers.length}</div>
            <p className="text-xs text-muted-foreground">Active partnerships</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{suppliers.reduce((sum, s) => sum + s.totalOrders, 0)}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${suppliers.reduce((sum, s) => sum + s.totalValue, 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Procurement value</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Rating</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(suppliers.reduce((sum, s) => sum + s.rating, 0) / suppliers.length).toFixed(1)}
            </div>
            <p className="text-xs text-muted-foreground">Supplier performance</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="suppliers" className="space-y-4">
        <TabsList>
          <TabsTrigger value="suppliers">All Suppliers</TabsTrigger>
          <TabsTrigger value="orders">Purchase Orders</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="suppliers" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Supplier Directory</CardTitle>
                  <CardDescription>Manage supplier information and contacts</CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search suppliers..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-8 w-64"
                    />
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredSuppliers.map((supplier) => (
                  <div key={supplier.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Truck className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold">{supplier.name}</h3>
                          <Badge className={getStatusColor(supplier.status)}>{supplier.status.toUpperCase()}</Badge>
                          {getStatusIcon(supplier.status)}
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span>{supplier.category}</span>
                          <div className="flex items-center">
                            <Mail className="h-3 w-3 mr-1" />
                            {supplier.email}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            {supplier.deliveryTime}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">${supplier.totalValue.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">
                        {supplier.totalOrders} orders • ⭐ {supplier.rating}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="orders" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Purchase Orders</CardTitle>
              <CardDescription>Track and manage purchase orders</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Purchase Orders</h3>
                <p className="text-muted-foreground mb-4">Create your first purchase order to get started</p>
                <Button onClick={createPurchaseOrder}>Create Purchase Order</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Supplier Performance</CardTitle>
              <CardDescription>Analyze supplier delivery and quality metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {suppliers.map((supplier) => (
                  <div key={supplier.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">{supplier.name}</h4>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">⭐ {supplier.rating}</span>
                        <Badge variant="outline">{supplier.category}</Badge>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">On-time Delivery</span>
                        <div className="font-semibold">95%</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Quality Score</span>
                        <div className="font-semibold">{supplier.rating}/5.0</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Response Time</span>
                        <div className="font-semibold">{supplier.deliveryTime}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
