"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { SettingsIcon, Store, Bell, Palette, Database, Shield, Download, Upload, Trash2 } from "lucide-react"

const mockProducts = [
  { id: 1, name: "Product A", category: "Beverages", price: 10.99 },
  { id: 2, name: "Product B", category: "Bakery", price: 5.49 },
  { id: 3, name: "Product C", category: "Dairy", price: 3.99 },
  // ... more products
]

export function Settings() {
  const [storeSettings, setStoreSettings] = useState({
    storeName: "StoreKeeper Pro",
    storeAddress: "123 Business Street, City, State 12345",
    storePhone: "+1 (555) 123-4567",
    storeEmail: "contact@storekeeper.com",
    currency: "USD",
    taxRate: "8.5",
    timezone: "America/New_York",
  })

  const [notifications, setNotifications] = useState({
    lowStock: true,
    expiryAlerts: true,
    salesReports: true,
    systemUpdates: false,
    emailNotifications: true,
    smsNotifications: false,
  })

  const [appearance, setAppearance] = useState({
    darkMode: false,
    compactView: false,
    showAnimations: true,
    colorScheme: "blue",
  })

  const exportSettings = () => {
    const settings = { storeSettings, notifications, appearance }
    const dataStr = JSON.stringify(settings, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `storekeeper-settings-${new Date().toISOString().split("T")[0]}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const saveStoreSettings = () => {
    alert("Store settings saved successfully!")
    console.log("Store settings saved:", storeSettings)
  }

  const saveNotificationSettings = () => {
    alert("Notification settings saved successfully!")
    console.log("Notification settings saved:", notifications)
  }

  const saveAppearanceSettings = () => {
    alert("Appearance settings saved successfully!")
    console.log("Appearance settings saved:", appearance)
  }

  const exportData = (dataType: string) => {
    let data: any = {}
    let filename = ""

    switch (dataType) {
      case "Products":
        data = mockProducts
        filename = "products-export"
        break
      case "Sales Data":
        data = {
          totalSales: 15420,
          transactions: 342,
          averageOrderValue: 45.12,
          topProducts: mockProducts.slice(0, 5),
          salesByCategory: [
            { category: "Beverages", sales: 4200 },
            { category: "Bakery", sales: 3000 },
            { category: "Dairy", sales: 2400 },
          ],
        }
        filename = "sales-data-export"
        break
      case "Customers":
        data = [
          { id: 1, name: "John Doe", email: "john@example.com", totalSpent: 450.2, visits: 12 },
          { id: 2, name: "Jane Smith", email: "jane@example.com", totalSpent: 320.15, visits: 8 },
          { id: 3, name: "Bob Johnson", email: "bob@example.com", totalSpent: 180.5, visits: 5 },
        ]
        filename = "customers-export"
        break
      default:
        data = { message: "No data available for export" }
        filename = "export"
    }

    const dataStr = JSON.stringify(data, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `${filename}-${new Date().toISOString().split("T")[0]}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const importData = (dataType: string) => {
    alert(`Opening file picker to import ${dataType}...`)
    console.log("Importing data:", dataType)
  }

  const clearData = (dataType: string) => {
    const confirmed = confirm(`Are you sure you want to clear all ${dataType}? This action cannot be undone.`)
    if (confirmed) {
      alert(`${dataType} cleared successfully.`)
      console.log("Cleared data:", dataType)
    }
  }

  const goToSecurity = () => {
    alert("Redirecting to Security & Access section...")
  }

  const saveAdvancedSettings = () => {
    alert("Advanced settings saved successfully!")
    console.log("Advanced settings saved")
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Settings</h2>
          <p className="text-slate-600">Configure your store settings and preferences</p>
        </div>
        <Button onClick={exportSettings}>
          <Download className="h-4 w-4 mr-2" />
          Export Settings
        </Button>
      </div>

      <Tabs defaultValue="store" className="space-y-4">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="store">Store</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="data">Data</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="advanced">Advanced</TabsTrigger>
        </TabsList>

        <TabsContent value="store" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Store className="h-5 w-5 mr-2" />
                Store Information
              </CardTitle>
              <CardDescription>Basic information about your store</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="storeName">Store Name</Label>
                  <Input
                    id="storeName"
                    value={storeSettings.storeName}
                    onChange={(e) => setStoreSettings({ ...storeSettings, storeName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currency">Currency</Label>
                  <Input
                    id="currency"
                    value={storeSettings.currency}
                    onChange={(e) => setStoreSettings({ ...storeSettings, currency: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="storeAddress">Store Address</Label>
                <Textarea
                  id="storeAddress"
                  value={storeSettings.storeAddress}
                  onChange={(e) => setStoreSettings({ ...storeSettings, storeAddress: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="storePhone">Phone Number</Label>
                  <Input
                    id="storePhone"
                    value={storeSettings.storePhone}
                    onChange={(e) => setStoreSettings({ ...storeSettings, storePhone: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="storeEmail">Email Address</Label>
                  <Input
                    id="storeEmail"
                    type="email"
                    value={storeSettings.storeEmail}
                    onChange={(e) => setStoreSettings({ ...storeSettings, storeEmail: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="taxRate">Tax Rate (%)</Label>
                  <Input
                    id="taxRate"
                    value={storeSettings.taxRate}
                    onChange={(e) => setStoreSettings({ ...storeSettings, taxRate: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Input
                    id="timezone"
                    value={storeSettings.timezone}
                    onChange={(e) => setStoreSettings({ ...storeSettings, timezone: e.target.value })}
                  />
                </div>
              </div>

              <Button onClick={saveStoreSettings}>Save Store Settings</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bell className="h-5 w-5 mr-2" />
                Notification Preferences
              </CardTitle>
              <CardDescription>Configure when and how you receive notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Low Stock Alerts</h4>
                    <p className="text-sm text-muted-foreground">Get notified when products are running low</p>
                  </div>
                  <Switch
                    checked={notifications.lowStock}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, lowStock: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Expiry Alerts</h4>
                    <p className="text-sm text-muted-foreground">Alerts for products nearing expiration</p>
                  </div>
                  <Switch
                    checked={notifications.expiryAlerts}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, expiryAlerts: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Sales Reports</h4>
                    <p className="text-sm text-muted-foreground">Daily and weekly sales summaries</p>
                  </div>
                  <Switch
                    checked={notifications.salesReports}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, salesReports: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">System Updates</h4>
                    <p className="text-sm text-muted-foreground">Notifications about system updates and maintenance</p>
                  </div>
                  <Switch
                    checked={notifications.systemUpdates}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, systemUpdates: checked })}
                  />
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-medium mb-4">Delivery Methods</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h5 className="font-medium">Email Notifications</h5>
                      <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                    </div>
                    <Switch
                      checked={notifications.emailNotifications}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, emailNotifications: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h5 className="font-medium">SMS Notifications</h5>
                      <p className="text-sm text-muted-foreground">Receive urgent alerts via SMS</p>
                    </div>
                    <Switch
                      checked={notifications.smsNotifications}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, smsNotifications: checked })}
                    />
                  </div>
                </div>
              </div>

              <Button onClick={saveNotificationSettings}>Save Notification Settings</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appearance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Palette className="h-5 w-5 mr-2" />
                Appearance & Theme
              </CardTitle>
              <CardDescription>Customize the look and feel of your dashboard</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Dark Mode</h4>
                    <p className="text-sm text-muted-foreground">Switch to dark theme</p>
                  </div>
                  <Switch
                    checked={appearance.darkMode}
                    onCheckedChange={(checked) => setAppearance({ ...appearance, darkMode: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Compact View</h4>
                    <p className="text-sm text-muted-foreground">Reduce spacing for more content</p>
                  </div>
                  <Switch
                    checked={appearance.compactView}
                    onCheckedChange={(checked) => setAppearance({ ...appearance, compactView: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Animations</h4>
                    <p className="text-sm text-muted-foreground">Enable smooth transitions and animations</p>
                  </div>
                  <Switch
                    checked={appearance.showAnimations}
                    onCheckedChange={(checked) => setAppearance({ ...appearance, showAnimations: checked })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Color Scheme</Label>
                <div className="grid grid-cols-4 gap-2">
                  {["blue", "green", "purple", "orange"].map((color) => (
                    <Button
                      key={color}
                      variant={appearance.colorScheme === color ? "default" : "outline"}
                      className="capitalize"
                      onClick={() => setAppearance({ ...appearance, colorScheme: color })}
                    >
                      {color}
                    </Button>
                  ))}
                </div>
              </div>

              <Button onClick={saveAppearanceSettings}>Save Appearance Settings</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="data" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Database className="h-5 w-5 mr-2" />
                Data Management
              </CardTitle>
              <CardDescription>Import, export, and manage your store data</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Export Data</CardTitle>
                    <CardDescription>Download your store data for backup</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button className="w-full" onClick={() => exportData("Products")}>
                      <Download className="h-4 w-4 mr-2" />
                      Export Products
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full bg-transparent"
                      onClick={() => exportData("Sales Data")}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Export Sales Data
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent" onClick={() => exportData("Customers")}>
                      <Download className="h-4 w-4 mr-2" />
                      Export Customers
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Import Data</CardTitle>
                    <CardDescription>Upload data from CSV files</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button variant="outline" className="w-full bg-transparent" onClick={() => importData("Products")}>
                      <Upload className="h-4 w-4 mr-2" />
                      Import Products
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent" onClick={() => importData("Customers")}>
                      <Upload className="h-4 w-4 mr-2" />
                      Import Customers
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent" onClick={() => importData("Suppliers")}>
                      <Upload className="h-4 w-4 mr-2" />
                      Import Suppliers
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-red-200">
                <CardHeader>
                  <CardTitle className="text-lg text-red-600">Danger Zone</CardTitle>
                  <CardDescription>Irreversible actions that affect your data</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button variant="destructive" className="w-full" onClick={() => clearData("Sales Data")}>
                    <Trash2 className="h-4 w-4 mr-2" />
                    Clear All Sales Data
                  </Button>
                  <Button variant="destructive" className="w-full" onClick={() => clearData("Settings")}>
                    <Trash2 className="h-4 w-4 mr-2" />
                    Reset All Settings
                  </Button>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-5 w-5 mr-2" />
                Security Settings
              </CardTitle>
              <CardDescription>Manage security and access controls</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center py-8">
                <Shield className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Advanced Security</h3>
                <p className="text-muted-foreground mb-4">
                  Security settings are managed in the Security & Access section
                </p>
                <Button onClick={goToSecurity}>Go to Security & Access</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="advanced" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <SettingsIcon className="h-5 w-5 mr-2" />
                Advanced Settings
              </CardTitle>
              <CardDescription>Advanced configuration options</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="apiEndpoint">API Endpoint</Label>
                  <Input id="apiEndpoint" value="https://api.storekeeper.com/v1" disabled />
                  <p className="text-xs text-muted-foreground">API endpoint for integrations</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="webhookUrl">Webhook URL</Label>
                  <Input id="webhookUrl" placeholder="https://your-app.com/webhook" />
                  <p className="text-xs text-muted-foreground">Receive real-time updates</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="debugMode">Debug Mode</Label>
                  <Switch id="debugMode" />
                  <p className="text-xs text-muted-foreground">Enable detailed logging for troubleshooting</p>
                </div>
              </div>

              <Button onClick={saveAdvancedSettings}>Save Advanced Settings</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export { Settings as SettingsComponent }
