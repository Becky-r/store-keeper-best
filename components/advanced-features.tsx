"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
import {
  Users,
  Crown,
  Gift,
  Bell,
  Smartphone,
  Cloud,
  Shield,
  Zap,
  Bot,
  TrendingUp,
  Calendar,
  Target,
  MessageSquare,
  Star,
  Settings,
  Plus,
  Edit,
  Send,
  Eye,
  Download,
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  Clock,
  TrendingDown,
  Scan,
} from "lucide-react"
import { mockProducts, mockCustomers } from "@/lib/mock-data"

export function AdvancedFeatures() {
  const [activeTab, setActiveTab] = useState("loyalty")
  const [notifications, setNotifications] = useState([
    { id: 1, type: "low_stock", message: "Milk 1L is running low (8 units left)", time: "2 hours ago", read: false },
    { id: 2, type: "expiry", message: "White Bread expires in 2 days", time: "4 hours ago", read: false },
    { id: 3, type: "sale", message: "Large sale completed: $156.80", time: "6 hours ago", read: true },
    { id: 4, type: "system", message: "Daily backup completed successfully", time: "1 day ago", read: true },
  ])

  const [loyaltyProgram, setLoyaltyProgram] = useState({
    enabled: true,
    pointsPerDollar: 1,
    rewardThreshold: 100,
    discountPercentage: 5,
  })

  const [automationRules, setAutomationRules] = useState([
    { id: 1, name: "Low Stock Alert", trigger: "stock <= minStock", action: "Send notification", enabled: true },
    { id: 2, name: "Auto Reorder", trigger: "stock <= 5", action: "Create purchase order", enabled: false },
    { id: 3, name: "Expiry Warning", trigger: "expiryDate <= 7 days", action: "Mark for discount", enabled: true },
    { id: 4, name: "Daily Backup", trigger: "Every day at 2 AM", action: "Backup database", enabled: true },
  ])

  const [aiInsights, setAiInsights] = useState([
    {
      type: "prediction",
      title: "Sales Forecast",
      content: "Expected 15% increase in beverage sales this weekend",
      confidence: 85,
    },
    {
      type: "recommendation",
      title: "Inventory Optimization",
      content: "Consider reducing Rice 5kg order quantity by 20%",
      confidence: 78,
    },
    { type: "alert", title: "Trend Alert", content: "Dairy products showing declining sales trend", confidence: 92 },
    {
      type: "opportunity",
      title: "Cross-sell Opportunity",
      content: "Customers buying bread often purchase milk",
      confidence: 88,
    },
  ])

  const markNotificationRead = (id: number) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const toggleAutomation = (id: number) => {
    setAutomationRules((rules) => rules.map((rule) => (rule.id === id ? { ...rule, enabled: !rule.enabled } : rule)))
  }

  const saveLoyaltySettings = () => {
    alert("Loyalty program settings saved successfully!")
    console.log("Loyalty settings:", loyaltyProgram)
  }

  const saveNotificationSettings = () => {
    alert("Notification settings saved successfully!")
  }

  const configureSettings = () => {
    alert("Opening advanced configuration panel...")
  }

  const createNewRule = () => {
    const ruleName = prompt("Enter automation rule name:")
    if (ruleName) {
      const newRule = {
        id: automationRules.length + 1,
        name: ruleName,
        trigger: "Custom trigger",
        action: "Custom action",
        enabled: false,
      }
      setAutomationRules([...automationRules, newRule])
      alert(`Created new automation rule: ${ruleName}`)
    }
  }

  const runDailyBackup = () => {
    alert("Running daily backup... This may take a few minutes.")
  }

  const sendLowStockAlerts = () => {
    alert("Sending low stock alerts to all relevant staff members...")
  }

  const generateDailyReport = () => {
    alert("Generating daily report... Report will be available in Downloads.")
  }

  const updatePricingRules = () => {
    alert("Updating pricing rules based on current market conditions...")
  }

  const viewInsightDetails = (insight: any) => {
    alert(`Viewing details for: ${insight.title}\n\n${insight.content}\n\nConfidence: ${insight.confidence}%`)
  }

  const applyInsight = (insight: any) => {
    alert(`Applying recommendation: ${insight.title}\n\nThis action will be implemented automatically.`)
  }

  const downloadMobileApp = (platform: string) => {
    alert(`Redirecting to ${platform} app store to download StoreKeeper mobile app...`)
  }

  const connectIntegration = (service: string) => {
    alert(`Connecting to ${service}... Please follow the authentication steps.`)
  }

  const configureIntegration = (service: string) => {
    alert(`Opening ${service} configuration panel...`)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Advanced Features</h2>
          <p className="text-slate-600">Enhance your store operations with intelligent automation</p>
        </div>
        <Button onClick={configureSettings}>
          <Settings className="h-4 w-4 mr-2" />
          Configure Settings
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="loyalty" className="flex items-center gap-2">
            <Crown className="h-4 w-4" />
            Loyalty
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            Alerts
          </TabsTrigger>
          <TabsTrigger value="automation" className="flex items-center gap-2">
            <Zap className="h-4 w-4" />
            Automation
          </TabsTrigger>
          <TabsTrigger value="ai" className="flex items-center gap-2">
            <Bot className="h-4 w-4" />
            AI Insights
          </TabsTrigger>
          <TabsTrigger value="mobile" className="flex items-center gap-2">
            <Smartphone className="h-4 w-4" />
            Mobile
          </TabsTrigger>
          <TabsTrigger value="integrations" className="flex items-center gap-2">
            <Cloud className="h-4 w-4" />
            Integrations
          </TabsTrigger>
        </TabsList>

        {/* Loyalty Program Tab */}
        <TabsContent value="loyalty" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Crown className="h-5 w-5 text-yellow-500" />
                  Loyalty Program Settings
                </CardTitle>
                <CardDescription>Configure customer rewards and incentives</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="loyalty-enabled">Enable Loyalty Program</Label>
                  <Switch
                    id="loyalty-enabled"
                    checked={loyaltyProgram.enabled}
                    onCheckedChange={(checked) => setLoyaltyProgram({ ...loyaltyProgram, enabled: checked })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="points-per-dollar">Points per Dollar Spent</Label>
                  <Input
                    id="points-per-dollar"
                    type="number"
                    value={loyaltyProgram.pointsPerDollar}
                    onChange={(e) => setLoyaltyProgram({ ...loyaltyProgram, pointsPerDollar: Number(e.target.value) })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reward-threshold">Reward Threshold (Points)</Label>
                  <Input
                    id="reward-threshold"
                    type="number"
                    value={loyaltyProgram.rewardThreshold}
                    onChange={(e) => setLoyaltyProgram({ ...loyaltyProgram, rewardThreshold: Number(e.target.value) })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="discount-percentage">Reward Discount (%)</Label>
                  <Input
                    id="discount-percentage"
                    type="number"
                    value={loyaltyProgram.discountPercentage}
                    onChange={(e) =>
                      setLoyaltyProgram({ ...loyaltyProgram, discountPercentage: Number(e.target.value) })
                    }
                  />
                </div>

                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-2">Program Preview</h4>
                  <div className="text-sm text-slate-600 space-y-1">
                    <p>• Customers earn {loyaltyProgram.pointsPerDollar} point(s) per $1 spent</p>
                    <p>
                      • {loyaltyProgram.rewardThreshold} points = {loyaltyProgram.discountPercentage}% discount
                    </p>
                    <p>
                      • Reward value: $
                      {(
                        ((loyaltyProgram.rewardThreshold / loyaltyProgram.pointsPerDollar) *
                          loyaltyProgram.discountPercentage) /
                        100
                      ).toFixed(2)}
                    </p>
                  </div>
                </div>

                <Button className="w-full" onClick={saveLoyaltySettings}>
                  <Gift className="h-4 w-4 mr-2" />
                  Save Loyalty Settings
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Customer Loyalty Status</CardTitle>
                <CardDescription>Track customer engagement and rewards</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockCustomers.map((customer) => {
                    const points = Math.floor(customer.totalSpent * loyaltyProgram.pointsPerDollar)
                    const progress = ((points % loyaltyProgram.rewardThreshold) / loyaltyProgram.rewardThreshold) * 100
                    const rewardsEarned = Math.floor(points / loyaltyProgram.rewardThreshold)

                    return (
                      <div key={customer.id} className="p-4 border rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p className="font-medium">{customer.name}</p>
                            <p className="text-sm text-slate-600">{customer.totalPurchases} purchases</p>
                          </div>
                          <Badge variant="secondary">{points} points</Badge>
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Progress to next reward</span>
                            <span>
                              {points % loyaltyProgram.rewardThreshold}/{loyaltyProgram.rewardThreshold}
                            </span>
                          </div>
                          <Progress value={progress} className="h-2" />
                        </div>

                        {rewardsEarned > 0 && (
                          <div className="mt-2 flex items-center gap-2">
                            <Gift className="h-4 w-4 text-yellow-500" />
                            <span className="text-sm text-yellow-600">{rewardsEarned} reward(s) available</span>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notification Center
                </CardTitle>
                <CardDescription>Stay updated with real-time alerts and notifications</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        notification.read ? "bg-slate-50" : "bg-blue-50 border-blue-200"
                      }`}
                      onClick={() => markNotificationRead(notification.id)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          {notification.type === "low_stock" && (
                            <AlertTriangle className="h-5 w-5 text-orange-500 mt-0.5" />
                          )}
                          {notification.type === "expiry" && <Clock className="h-5 w-5 text-yellow-500 mt-0.5" />}
                          {notification.type === "sale" && <TrendingUp className="h-5 w-5 text-green-500 mt-0.5" />}
                          {notification.type === "system" && <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5" />}

                          <div>
                            <p
                              className={`text-sm ${notification.read ? "text-slate-600" : "text-slate-900 font-medium"}`}
                            >
                              {notification.message}
                            </p>
                            <p className="text-xs text-slate-500 mt-1">{notification.time}</p>
                          </div>
                        </div>

                        {!notification.read && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
                <CardDescription>Configure alert preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="stock-alerts">Low Stock Alerts</Label>
                    <Switch id="stock-alerts" defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="expiry-alerts">Expiry Warnings</Label>
                    <Switch id="expiry-alerts" defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="sales-alerts">Sales Notifications</Label>
                    <Switch id="sales-alerts" defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="system-alerts">System Updates</Label>
                    <Switch id="system-alerts" defaultChecked />
                  </div>
                </div>

                <div className="pt-4 border-t space-y-3">
                  <h4 className="font-medium">Delivery Methods</h4>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="email-notifications">Email</Label>
                    <Switch id="email-notifications" defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="sms-notifications">SMS</Label>
                    <Switch id="sms-notifications" />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="push-notifications">Push Notifications</Label>
                    <Switch id="push-notifications" defaultChecked />
                  </div>
                </div>

                <Button className="w-full" onClick={saveNotificationSettings}>
                  <Settings className="h-4 w-4 mr-2" />
                  Save Settings
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Automation Tab */}
        <TabsContent value="automation" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-yellow-500" />
                Business Automation Rules
              </CardTitle>
              <CardDescription>Automate repetitive tasks and improve efficiency</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {automationRules.map((rule) => (
                  <div key={rule.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <Switch checked={rule.enabled} onCheckedChange={() => toggleAutomation(rule.id)} />
                      <div>
                        <p className="font-medium">{rule.name}</p>
                        <p className="text-sm text-slate-600">
                          When: {rule.trigger} → Then: {rule.action}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Badge variant={rule.enabled ? "default" : "secondary"}>
                        {rule.enabled ? "Active" : "Inactive"}
                      </Badge>
                      <Button size="sm" variant="ghost">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t">
                <Button onClick={createNewRule}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create New Rule
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Automation Performance</CardTitle>
                <CardDescription>Track automation effectiveness</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Tasks Automated Today</span>
                    <span className="font-bold text-2xl">47</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Time Saved</span>
                    <span className="font-bold text-2xl">2.3h</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Success Rate</span>
                    <span className="font-bold text-2xl text-green-600">98.5%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common automation tasks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent" onClick={runDailyBackup}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Run Daily Backup Now
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" onClick={sendLowStockAlerts}>
                  <Send className="h-4 w-4 mr-2" />
                  Send Low Stock Alerts
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" onClick={generateDailyReport}>
                  <Download className="h-4 w-4 mr-2" />
                  Generate Daily Report
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" onClick={updatePricingRules}>
                  <Target className="h-4 w-4 mr-2" />
                  Update Pricing Rules
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* AI Insights Tab */}
        <TabsContent value="ai" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot className="h-5 w-5 text-purple-500" />
                AI-Powered Business Insights
              </CardTitle>
              <CardDescription>Get intelligent recommendations and predictions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {aiInsights.map((insight, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {insight.type === "prediction" && <TrendingUp className="h-5 w-5 text-blue-500" />}
                        {insight.type === "recommendation" && <Target className="h-5 w-5 text-green-500" />}
                        {insight.type === "alert" && <AlertTriangle className="h-5 w-5 text-orange-500" />}
                        {insight.type === "opportunity" && <Star className="h-5 w-5 text-yellow-500" />}
                        <h4 className="font-medium">{insight.title}</h4>
                      </div>
                      <Badge variant="outline">{insight.confidence}% confidence</Badge>
                    </div>
                    <p className="text-sm text-slate-600 mb-3">{insight.content}</p>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => viewInsightDetails(insight)}>
                        <Eye className="h-3 w-3 mr-1" />
                        Details
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => applyInsight(insight)}>
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Apply
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Demand Forecasting</CardTitle>
                <CardDescription>AI predictions for next week</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockProducts.slice(0, 4).map((product) => {
                    const forecast = Math.floor(Math.random() * 50) + 20
                    const trend = Math.random() > 0.5 ? "up" : "down"
                    const change = Math.floor(Math.random() * 20) + 5

                    return (
                      <div key={product.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <div>
                          <p className="font-medium text-sm">{product.name}</p>
                          <p className="text-xs text-slate-600">Expected demand: {forecast} units</p>
                        </div>
                        <div className="flex items-center gap-2">
                          {trend === "up" ? (
                            <TrendingUp className="h-4 w-4 text-green-500" />
                          ) : (
                            <TrendingDown className="h-4 w-4 text-red-500" />
                          )}
                          <span className={`text-sm ${trend === "up" ? "text-green-600" : "text-red-600"}`}>
                            {trend === "up" ? "+" : "-"}
                            {change}%
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Smart Recommendations</CardTitle>
                <CardDescription>AI-generated action items</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm font-medium text-blue-900">Optimize Pricing</p>
                    <p className="text-xs text-blue-700">Increase Coca Cola price by 5% based on demand</p>
                  </div>
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-sm font-medium text-green-900">Inventory Alert</p>
                    <p className="text-xs text-green-700">Reorder Rice 5kg - predicted stockout in 3 days</p>
                  </div>
                  <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm font-medium text-yellow-900">Promotion Opportunity</p>
                    <p className="text-xs text-yellow-700">Bundle bread + milk for 10% discount</p>
                  </div>
                  <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                    <p className="text-sm font-medium text-purple-900">Customer Insight</p>
                    <p className="text-xs text-purple-700">Weekend shoppers prefer premium brands</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Mobile App Tab */}
        <TabsContent value="mobile" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Smartphone className="h-5 w-5" />
                  Mobile App Features
                </CardTitle>
                <CardDescription>Manage your store on the go</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg text-center">
                    <Scan className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                    <p className="font-medium text-sm">Mobile Scanner</p>
                    <p className="text-xs text-slate-600">Scan products anywhere</p>
                  </div>
                  <div className="p-4 border rounded-lg text-center">
                    <TrendingUp className="h-8 w-8 mx-auto mb-2 text-green-500" />
                    <p className="font-medium text-sm">Live Analytics</p>
                    <p className="text-xs text-slate-600">Real-time insights</p>
                  </div>
                  <div className="p-4 border rounded-lg text-center">
                    <Bell className="h-8 w-8 mx-auto mb-2 text-orange-500" />
                    <p className="font-medium text-sm">Push Alerts</p>
                    <p className="text-xs text-slate-600">Instant notifications</p>
                  </div>
                  <div className="p-4 border rounded-lg text-center">
                    <Users className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                    <p className="font-medium text-sm">Customer Lookup</p>
                    <p className="text-xs text-slate-600">Quick customer info</p>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-3">Download Mobile App</h4>
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      className="flex-1 bg-transparent"
                      onClick={() => downloadMobileApp("iOS")}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      iOS App
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1 bg-transparent"
                      onClick={() => downloadMobileApp("Android")}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Android App
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Mobile Usage Stats</CardTitle>
                <CardDescription>App performance metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Daily Active Users</span>
                    <span className="font-bold">12</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Mobile Sales Today</span>
                    <span className="font-bold">$1,247</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Scans Performed</span>
                    <span className="font-bold">156</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">App Rating</span>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span className="font-bold">4.8</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-2">Recent Mobile Activity</h4>
                  <div className="space-y-2 text-sm">
                    <p className="text-slate-600">• Stock check: Milk 1L (2 min ago)</p>
                    <p className="text-slate-600">• Sale completed: $23.45 (15 min ago)</p>
                    <p className="text-slate-600">• Barcode scan: Rice 5kg (1 hour ago)</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Integrations Tab */}
        <TabsContent value="integrations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Cloud className="h-5 w-5" />
                Third-Party Integrations
              </CardTitle>
              <CardDescription>Connect with external services and platforms</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Cloud className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium">QuickBooks</p>
                        <p className="text-xs text-slate-600">Accounting</p>
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Connected</Badge>
                  </div>
                  <p className="text-sm text-slate-600 mb-3">Sync sales data and manage finances</p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={() => configureIntegration("QuickBooks")}
                  >
                    <Settings className="h-3 w-3 mr-1" />
                    Configure
                  </Button>
                </div>

                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <MessageSquare className="h-5 w-5 text-purple-600" />
                      </div>
                      <div>
                        <p className="font-medium">WhatsApp Business</p>
                        <p className="text-xs text-slate-600">Messaging</p>
                      </div>
                    </div>
                    <Badge variant="secondary">Available</Badge>
                  </div>
                  <p className="text-sm text-slate-600 mb-3">Send receipts and notifications</p>
                  <Button size="sm" className="w-full" onClick={() => connectIntegration("WhatsApp Business")}>
                    <Plus className="h-3 w-3 mr-1" />
                    Connect
                  </Button>
                </div>

                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <Shield className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium">Stripe</p>
                        <p className="text-xs text-slate-600">Payments</p>
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Connected</Badge>
                  </div>
                  <p className="text-sm text-slate-600 mb-3">Process card payments securely</p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={() => configureIntegration("Stripe")}
                  >
                    <Settings className="h-3 w-3 mr-1" />
                    Configure
                  </Button>
                </div>

                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                        <TrendingUp className="h-5 w-5 text-orange-600" />
                      </div>
                      <div>
                        <p className="font-medium">Google Analytics</p>
                        <p className="text-xs text-slate-600">Analytics</p>
                      </div>
                    </div>
                    <Badge variant="secondary">Available</Badge>
                  </div>
                  <p className="text-sm text-slate-600 mb-3">Track customer behavior and sales</p>
                  <Button size="sm" className="w-full" onClick={() => connectIntegration("Google Analytics")}>
                    <Plus className="h-3 w-3 mr-1" />
                    Connect
                  </Button>
                </div>

                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                        <Send className="h-5 w-5 text-red-600" />
                      </div>
                      <div>
                        <p className="font-medium">Mailchimp</p>
                        <p className="text-xs text-slate-600">Email Marketing</p>
                      </div>
                    </div>
                    <Badge variant="secondary">Available</Badge>
                  </div>
                  <p className="text-sm text-slate-600 mb-3">Send promotional emails to customers</p>
                  <Button size="sm" className="w-full" onClick={() => connectIntegration("Mailchimp")}>
                    <Plus className="h-3 w-3 mr-1" />
                    Connect
                  </Button>
                </div>

                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                        <Calendar className="h-5 w-5 text-yellow-600" />
                      </div>
                      <div>
                        <p className="font-medium">Zapier</p>
                        <p className="text-xs text-slate-600">Automation</p>
                      </div>
                    </div>
                    <Badge variant="secondary">Available</Badge>
                  </div>
                  <p className="text-sm text-slate-600 mb-3">Connect with 5000+ apps</p>
                  <Button size="sm" className="w-full" onClick={() => connectIntegration("Zapier")}>
                    <Plus className="h-3 w-3 mr-1" />
                    Connect
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
