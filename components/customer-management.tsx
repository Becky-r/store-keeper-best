"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Users, UserPlus, Search, Mail, Phone, DollarSign, Star, Gift } from "lucide-react"

interface Customer {
  id: string
  name: string
  email: string
  phone: string
  address: string
  joinDate: string
  totalSpent: number
  totalOrders: number
  loyaltyPoints: number
  status: "active" | "inactive" | "vip"
}

const mockCustomers: Customer[] = [
  {
    id: "1",
    name: "John Smith",
    email: "john@example.com",
    phone: "+1 234-567-8900",
    address: "123 Main St, City, State",
    joinDate: "2024-01-15",
    totalSpent: 1250.0,
    totalOrders: 15,
    loyaltyPoints: 125,
    status: "vip",
  },
  {
    id: "2",
    name: "Sarah Johnson",
    email: "sarah@example.com",
    phone: "+1 234-567-8901",
    address: "456 Oak Ave, City, State",
    joinDate: "2024-02-20",
    totalSpent: 850.0,
    totalOrders: 8,
    loyaltyPoints: 85,
    status: "active",
  },
  {
    id: "3",
    name: "Mike Davis",
    email: "mike@example.com",
    phone: "+1 234-567-8902",
    address: "789 Pine St, City, State",
    joinDate: "2024-03-10",
    totalSpent: 450.0,
    totalOrders: 5,
    loyaltyPoints: 45,
    status: "active",
  },
]

export function CustomerManagement() {
  const [customers] = useState<Customer[]>(mockCustomers)
  const [searchTerm, setSearchTerm] = useState("")

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "vip":
        return "bg-purple-100 text-purple-800"
      case "active":
        return "bg-green-100 text-green-800"
      case "inactive":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const addCustomer = () => {
    const name = prompt("Enter customer name:")
    if (name) {
      alert(`Adding new customer: ${name}`)
      console.log("Adding customer:", name)
    }
  }

  const editLoyaltyRule = (rule: string) => {
    const newValue = prompt(`Edit rule: ${rule}`)
    if (newValue) {
      alert(`Updated rule: ${rule} to ${newValue}`)
      console.log("Updated loyalty rule:", rule, "to", newValue)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Customer Management</h2>
          <p className="text-slate-600">Manage your customer relationships and loyalty programs</p>
        </div>
        <Button onClick={addCustomer}>
          <UserPlus className="h-4 w-4 mr-2" />
          Add Customer
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{customers.length}</div>
            <p className="text-xs text-muted-foreground">+12% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">VIP Customers</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{customers.filter((c) => c.status === "vip").length}</div>
            <p className="text-xs text-muted-foreground">High-value customers</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Order Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$85.50</div>
            <p className="text-xs text-muted-foreground">+5% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Loyalty Points</CardTitle>
            <Gift className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{customers.reduce((sum, c) => sum + c.loyaltyPoints, 0)}</div>
            <p className="text-xs text-muted-foreground">Total points issued</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="customers" className="space-y-4">
        <TabsList>
          <TabsTrigger value="customers">All Customers</TabsTrigger>
          <TabsTrigger value="vip">VIP Customers</TabsTrigger>
          <TabsTrigger value="loyalty">Loyalty Program</TabsTrigger>
        </TabsList>

        <TabsContent value="customers" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Customer Directory</CardTitle>
                  <CardDescription>Manage and view all customer information</CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search customers..."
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
                {filteredCustomers.map((customer) => (
                  <div key={customer.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <Avatar>
                        <AvatarFallback>
                          {customer.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold">{customer.name}</h3>
                          <Badge className={getStatusColor(customer.status)}>{customer.status.toUpperCase()}</Badge>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center">
                            <Mail className="h-3 w-3 mr-1" />
                            {customer.email}
                          </div>
                          <div className="flex items-center">
                            <Phone className="h-3 w-3 mr-1" />
                            {customer.phone}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">${customer.totalSpent.toFixed(2)}</div>
                      <div className="text-sm text-muted-foreground">
                        {customer.totalOrders} orders • {customer.loyaltyPoints} points
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="vip" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>VIP Customer Program</CardTitle>
              <CardDescription>Manage high-value customer relationships</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {customers
                  .filter((c) => c.status === "vip")
                  .map((customer) => (
                    <div
                      key={customer.id}
                      className="flex items-center justify-between p-4 border rounded-lg bg-purple-50"
                    >
                      <div className="flex items-center space-x-4">
                        <Avatar>
                          <AvatarFallback className="bg-purple-600 text-white">
                            {customer.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="font-semibold">{customer.name}</h3>
                            <Star className="h-4 w-4 text-purple-600" />
                          </div>
                          <p className="text-sm text-muted-foreground">VIP since {customer.joinDate}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-purple-600">${customer.totalSpent.toFixed(2)}</div>
                        <div className="text-sm text-muted-foreground">Lifetime value</div>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="loyalty" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Loyalty Program Settings</CardTitle>
              <CardDescription>Configure rewards and point systems</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Point Earning Rules</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between p-2 bg-slate-50 rounded">
                      <span>$1 spent = 1 point</span>
                      <Button variant="ghost" size="sm" onClick={() => editLoyaltyRule("$1 spent = 1 point")}>
                        Edit
                      </Button>
                    </div>
                    <div className="flex justify-between p-2 bg-slate-50 rounded">
                      <span>Birthday bonus = 50 points</span>
                      <Button variant="ghost" size="sm" onClick={() => editLoyaltyRule("Birthday bonus = 50 points")}>
                        Edit
                      </Button>
                    </div>
                    <div className="flex justify-between p-2 bg-slate-50 rounded">
                      <span>Referral bonus = 100 points</span>
                      <Button variant="ghost" size="sm" onClick={() => editLoyaltyRule("Referral bonus = 100 points")}>
                        Edit
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="font-semibold">Redemption Options</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between p-2 bg-slate-50 rounded">
                      <span>100 points = $5 discount</span>
                      <Button variant="ghost" size="sm" onClick={() => editLoyaltyRule("100 points = $5 discount")}>
                        Edit
                      </Button>
                    </div>
                    <div className="flex justify-between p-2 bg-slate-50 rounded">
                      <span>500 points = Free item</span>
                      <Button variant="ghost" size="sm" onClick={() => editLoyaltyRule("500 points = Free item")}>
                        Edit
                      </Button>
                    </div>
                    <div className="flex justify-between p-2 bg-slate-50 rounded">
                      <span>1000 points = VIP status</span>
                      <Button variant="ghost" size="sm" onClick={() => editLoyaltyRule("1000 points = VIP status")}>
                        Edit
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
