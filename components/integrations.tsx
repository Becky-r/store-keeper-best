"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Globe, Settings, CheckCircle, AlertCircle, Plus, Mail, BarChart, CreditCard, Truck } from "lucide-react"

interface Integration {
  id: string
  name: string
  description: string
  category: "accounting" | "marketing" | "shipping" | "analytics" | "payment" | "inventory"
  status: "connected" | "available" | "error"
  icon: any
  features: string[]
}

const availableIntegrations: Integration[] = [
  {
    id: "1",
    name: "QuickBooks",
    description: "Sync sales data and manage accounting automatically",
    category: "accounting",
    status: "connected",
    icon: BarChart,
    features: ["Auto sync sales", "Tax reporting", "Financial statements"],
  },
  {
    id: "2",
    name: "Mailchimp",
    description: "Email marketing and customer communication",
    category: "marketing",
    status: "available",
    icon: Mail,
    features: ["Email campaigns", "Customer segmentation", "Analytics"],
  },
  {
    id: "3",
    name: "Stripe",
    description: "Advanced payment processing and analytics",
    category: "payment",
    status: "connected",
    icon: CreditCard,
    features: ["Online payments", "Subscription billing", "Fraud protection"],
  },
  {
    id: "4",
    name: "FedEx",
    description: "Shipping and logistics management",
    category: "shipping",
    status: "available",
    icon: Truck,
    features: ["Shipping rates", "Package tracking", "Label printing"],
  },
  {
    id: "5",
    name: "Google Analytics",
    description: "Website and customer behavior analytics",
    category: "analytics",
    status: "error",
    icon: BarChart,
    features: ["Traffic analysis", "Conversion tracking", "Custom reports"],
  },
  {
    id: "6",
    name: "Shopify",
    description: "E-commerce platform integration",
    category: "inventory",
    status: "available",
    icon: Globe,
    features: ["Product sync", "Order management", "Inventory sync"],
  },
]

export function Integrations() {
  const [integrations, setIntegrations] = useState<Integration[]>(availableIntegrations)

  const toggleIntegration = (id: string) => {
    setIntegrations(
      integrations.map((integration) =>
        integration.id === id
          ? { ...integration, status: integration.status === "connected" ? "available" : "connected" }
          : integration,
      ),
    )
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "connected":
        return "bg-green-100 text-green-800"
      case "available":
        return "bg-gray-100 text-gray-800"
      case "error":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "connected":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "available":
        return <Plus className="h-4 w-4 text-gray-600" />
      case "error":
        return <AlertCircle className="h-4 w-4 text-red-600" />
      default:
        return <Plus className="h-4 w-4 text-gray-600" />
    }
  }

  const browseMarketplace = () => {
    alert("Opening integration marketplace...")
    console.log("Browse marketplace clicked")
  }

  const configureIntegration = (integrationName: string) => {
    alert(`Opening configuration for ${integrationName}...`)
    console.log("Configuring integration:", integrationName)
  }

  const connectedCount = integrations.filter((i) => i.status === "connected").length
  const availableCount = integrations.filter((i) => i.status === "available").length
  const errorCount = integrations.filter((i) => i.status === "error").length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Integrations</h2>
          <p className="text-slate-600">Connect your store with third-party services and tools</p>
        </div>
        <Button onClick={browseMarketplace}>
          <Plus className="h-4 w-4 mr-2" />
          Browse Marketplace
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Connected</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{connectedCount}</div>
            <p className="text-xs text-muted-foreground">Active integrations</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available</CardTitle>
            <Plus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{availableCount}</div>
            <p className="text-xs text-muted-foreground">Ready to connect</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Errors</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{errorCount}</div>
            <p className="text-xs text-muted-foreground">Need attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Categories</CardTitle>
            <Globe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">6</div>
            <p className="text-xs text-muted-foreground">Integration types</p>
          </CardContent>
        </Card>
      </div>

      {/* Integration Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {["accounting", "marketing", "shipping", "analytics", "payment", "inventory"].map((category) => (
          <Card key={category}>
            <CardHeader>
              <CardTitle className="capitalize">{category}</CardTitle>
              <CardDescription>
                {integrations.filter((i) => i.category === category).length} integrations available
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {integrations
                  .filter((i) => i.category === category)
                  .map((integration) => (
                    <div key={integration.id} className="flex items-center justify-between p-2 border rounded">
                      <div className="flex items-center space-x-2">
                        <integration.icon className="h-4 w-4" />
                        <span className="text-sm font-medium">{integration.name}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getStatusColor(integration.status)}>{integration.status}</Badge>
                        {getStatusIcon(integration.status)}
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detailed Integration List */}
      <Card>
        <CardHeader>
          <CardTitle>All Integrations</CardTitle>
          <CardDescription>Manage all your third-party connections</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {integrations.map((integration) => (
              <div key={integration.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <integration.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="font-semibold">{integration.name}</h3>
                      <Badge className={getStatusColor(integration.status)}>{integration.status}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{integration.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {integration.features.map((feature, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {integration.status === "connected" && (
                    <Button variant="outline" size="sm" onClick={() => configureIntegration(integration.name)}>
                      <Settings className="h-4 w-4 mr-1" />
                      Configure
                    </Button>
                  )}
                  <Button
                    variant={integration.status === "connected" ? "destructive" : "default"}
                    size="sm"
                    onClick={() => toggleIntegration(integration.id)}
                  >
                    {integration.status === "connected" ? "Disconnect" : "Connect"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
