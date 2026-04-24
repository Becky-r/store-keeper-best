"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import {
  CreditCard,
  Smartphone,
  Banknote,
  Settings,
  TrendingUp,
  Shield,
  Zap,
  CheckCircle,
  AlertCircle,
  DollarSign,
} from "lucide-react"

interface PaymentMethod {
  id: string
  name: string
  type: "card" | "mobile" | "cash" | "crypto"
  enabled: boolean
  fees: number
  processingTime: string
  icon: any
}

const paymentMethods: PaymentMethod[] = [
  {
    id: "1",
    name: "Credit/Debit Cards",
    type: "card",
    enabled: true,
    fees: 2.9,
    processingTime: "Instant",
    icon: CreditCard,
  },
  {
    id: "2",
    name: "Mobile Money",
    type: "mobile",
    enabled: true,
    fees: 1.5,
    processingTime: "1-2 minutes",
    icon: Smartphone,
  },
  {
    id: "3",
    name: "Cash",
    type: "cash",
    enabled: true,
    fees: 0,
    processingTime: "Instant",
    icon: Banknote,
  },
]

export function PaymentGateway() {
  const [methods, setMethods] = useState<PaymentMethod[]>(paymentMethods)

  const toggleMethod = (id: string) => {
    setMethods(methods.map((method) => (method.id === id ? { ...method, enabled: !method.enabled } : method)))
  }

  const openGatewaySettings = () => {
    alert("Opening payment gateway configuration panel...")
    console.log("Gateway settings opened")
  }

  const configurePaymentMethod = (methodName: string) => {
    alert(`Opening configuration for ${methodName}...`)
    console.log("Configuring payment method:", methodName)
  }

  const totalTransactions = 1247
  const totalRevenue = 45678.9
  const avgTransactionValue = totalRevenue / totalTransactions

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Payment Gateway</h2>
          <p className="text-slate-600">Manage payment methods and transaction processing</p>
        </div>
        <Button onClick={openGatewaySettings}>
          <Settings className="h-4 w-4 mr-2" />
          Gateway Settings
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+12% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Transactions</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTransactions.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Transaction</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${avgTransactionValue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">Per transaction</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">99.2%</div>
            <p className="text-xs text-muted-foreground">Payment success</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="methods" className="space-y-4">
        <TabsList>
          <TabsTrigger value="methods">Payment Methods</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        <TabsContent value="methods" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Payment Methods Configuration</CardTitle>
              <CardDescription>Enable and configure payment options for your store</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {methods.map((method) => (
                  <div key={method.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <method.icon className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold">{method.name}</h3>
                          <Badge variant={method.enabled ? "default" : "secondary"}>
                            {method.enabled ? "Active" : "Inactive"}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span>Fee: {method.fees}%</span>
                          <span>Processing: {method.processingTime}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <Switch checked={method.enabled} onCheckedChange={() => toggleMethod(method.id)} />
                      <Button variant="outline" size="sm" onClick={() => configurePaymentMethod(method.name)}>
                        Configure
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>Monitor payment processing and transaction history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { id: "TXN001", amount: 45.99, method: "Credit Card", status: "completed", time: "2 minutes ago" },
                  { id: "TXN002", amount: 23.5, method: "Mobile Money", status: "completed", time: "5 minutes ago" },
                  { id: "TXN003", amount: 67.25, method: "Cash", status: "completed", time: "8 minutes ago" },
                  { id: "TXN004", amount: 12.99, method: "Credit Card", status: "pending", time: "12 minutes ago" },
                  { id: "TXN005", amount: 89.0, method: "Mobile Money", status: "failed", time: "15 minutes ago" },
                ].map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div
                        className={`h-2 w-2 rounded-full ${
                          transaction.status === "completed"
                            ? "bg-green-500"
                            : transaction.status === "pending"
                              ? "bg-yellow-500"
                              : "bg-red-500"
                        }`}
                      />
                      <div>
                        <div className="font-medium">{transaction.id}</div>
                        <div className="text-sm text-muted-foreground">
                          {transaction.method} • {transaction.time}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">${transaction.amount}</div>
                      <Badge
                        variant={
                          transaction.status === "completed"
                            ? "default"
                            : transaction.status === "pending"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {transaction.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Security & Compliance</CardTitle>
              <CardDescription>Payment security settings and compliance status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold flex items-center">
                      <Shield className="h-4 w-4 mr-2" />
                      Security Features
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">SSL Encryption</span>
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">PCI DSS Compliance</span>
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Fraud Detection</span>
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">3D Secure</span>
                        <AlertCircle className="h-4 w-4 text-yellow-600" />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold flex items-center">
                      <Zap className="h-4 w-4 mr-2" />
                      Performance
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Average Response Time</span>
                        <span className="text-sm font-medium">1.2s</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Uptime</span>
                        <span className="text-sm font-medium">99.9%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Failed Transactions</span>
                        <span className="text-sm font-medium">0.8%</span>
                      </div>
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
