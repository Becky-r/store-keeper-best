"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  ShoppingCart,
  Package,
  BarChart3,
  Scan,
  Settings,
  Zap,
  Users,
  CreditCard,
  Menu,
  X,
  Home,
  FileText,
  Truck,
  Shield,
  Smartphone,
  Globe,
  ChevronDown,
  ChevronRight,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface SidebarProps {
  activeTab: string
  onTabChange: (tab: string) => void
  isCollapsed: boolean
  onToggleCollapse: () => void
}

export function Sidebar({ activeTab, onTabChange, isCollapsed, onToggleCollapse }: SidebarProps) {
  const [expandedSections, setExpandedSections] = useState<string[]>(["main", "advanced"])

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => (prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]))
  }

  const mainNavItems = [
    { id: "overview", label: "Dashboard", icon: Home, badge: null },
    { id: "pos", label: "Point of Sale", icon: ShoppingCart, badge: "Live" },
    { id: "inventory", label: "Inventory", icon: Package, badge: "3" },
    { id: "barcode", label: "Barcode Scanner", icon: Scan, badge: null },
    { id: "reports", label: "Analytics", icon: BarChart3, badge: null },
  ]

  const advancedNavItems = [
    { id: "advanced", label: "Advanced Features", icon: Zap, badge: "New" },
    { id: "customers", label: "Customer Management", icon: Users, badge: null },
    { id: "suppliers", label: "Supplier Portal", icon: Truck, badge: null },
    { id: "payments", label: "Payment Gateway", icon: CreditCard, badge: null },
    { id: "security", label: "Security & Access", icon: Shield, badge: null },
    { id: "mobile", label: "Mobile App", icon: Smartphone, badge: "Beta" },
    { id: "integrations", label: "Integrations", icon: Globe, badge: "5" },
  ]

  const quickActions = [
    { label: "New Sale", icon: ShoppingCart, action: () => onTabChange("pos") },
    { label: "Add Product", icon: Package, action: () => onTabChange("inventory") },
    { label: "Scan Item", icon: Scan, action: () => onTabChange("barcode") },
    { label: "View Reports", icon: FileText, action: () => onTabChange("reports") },
  ]

  return (
    <div
      className={cn(
        "bg-white border-r border-slate-200 shadow-sm transition-all duration-300 flex flex-col",
        isCollapsed ? "w-16" : "w-64",
      )}
    >
      {/* Sidebar Header */}
      <div className="p-4 border-b border-slate-200">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center space-x-2">
              <Package className="h-6 w-6 text-blue-600" />
              <span className="font-semibold text-slate-900">StoreKeeper</span>
            </div>
          )}
          <Button variant="ghost" size="sm" onClick={onToggleCollapse} className="h-8 w-8 p-0">
            {isCollapsed ? <Menu className="h-4 w-4" /> : <X className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto p-2">
        {/* Main Navigation */}
        <div className="mb-6">
          {!isCollapsed && (
            <div className="flex items-center justify-between px-2 mb-2">
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Main</h3>
              <Button variant="ghost" size="sm" onClick={() => toggleSection("main")} className="h-6 w-6 p-0">
                {expandedSections.includes("main") ? (
                  <ChevronDown className="h-3 w-3" />
                ) : (
                  <ChevronRight className="h-3 w-3" />
                )}
              </Button>
            </div>
          )}

          {(isCollapsed || expandedSections.includes("main")) && (
            <div className="space-y-1">
              {mainNavItems.map((item) => (
                <Button
                  key={item.id}
                  variant={activeTab === item.id ? "default" : "ghost"}
                  className={cn(
                    "w-full justify-start",
                    isCollapsed ? "px-2" : "px-3",
                    activeTab === item.id && "bg-blue-600 text-white hover:bg-blue-700",
                  )}
                  onClick={() => onTabChange(item.id)}
                >
                  <item.icon className={cn("h-4 w-4", !isCollapsed && "mr-2")} />
                  {!isCollapsed && (
                    <>
                      <span className="flex-1 text-left">{item.label}</span>
                      {item.badge && (
                        <Badge variant="secondary" className="ml-2 text-xs">
                          {item.badge}
                        </Badge>
                      )}
                    </>
                  )}
                </Button>
              ))}
            </div>
          )}
        </div>

        {/* Advanced Features */}
        <div className="mb-6">
          {!isCollapsed && (
            <div className="flex items-center justify-between px-2 mb-2">
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Advanced</h3>
              <Button variant="ghost" size="sm" onClick={() => toggleSection("advanced")} className="h-6 w-6 p-0">
                {expandedSections.includes("advanced") ? (
                  <ChevronDown className="h-3 w-3" />
                ) : (
                  <ChevronRight className="h-3 w-3" />
                )}
              </Button>
            </div>
          )}

          {(isCollapsed || expandedSections.includes("advanced")) && (
            <div className="space-y-1">
              {advancedNavItems.map((item) => (
                <Button
                  key={item.id}
                  variant={activeTab === item.id ? "default" : "ghost"}
                  className={cn(
                    "w-full justify-start",
                    isCollapsed ? "px-2" : "px-3",
                    activeTab === item.id && "bg-blue-600 text-white hover:bg-blue-700",
                  )}
                  onClick={() => onTabChange(item.id)}
                >
                  <item.icon className={cn("h-4 w-4", !isCollapsed && "mr-2")} />
                  {!isCollapsed && (
                    <>
                      <span className="flex-1 text-left">{item.label}</span>
                      {item.badge && (
                        <Badge
                          variant={item.badge === "New" || item.badge === "Beta" ? "default" : "secondary"}
                          className="ml-2 text-xs"
                        >
                          {item.badge}
                        </Badge>
                      )}
                    </>
                  )}
                </Button>
              ))}
            </div>
          )}
        </div>

        {!isCollapsed && (
          <>
            <Separator className="my-4" />

            {/* Quick Actions */}
            <div className="mb-6">
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-2 mb-2">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-2">
                {quickActions.map((action, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={action.action}
                    className="h-12 flex flex-col items-center justify-center space-y-1 text-xs bg-transparent"
                  >
                    <action.icon className="h-4 w-4" />
                    <span>{action.label}</span>
                  </Button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Sidebar Footer */}
      {!isCollapsed && (
        <div className="p-4 border-t border-slate-200">
          <div className="flex items-center space-x-3">
            <div className="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">SK</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900 truncate">Store Manager</p>
              <p className="text-xs text-slate-500 truncate">admin@store.com</p>
            </div>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
