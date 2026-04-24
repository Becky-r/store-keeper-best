"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Search,
  Scan,
  Plus,
  Minus,
  Trash2,
  CreditCard,
  Banknote,
  Smartphone,
  Receipt,
  ShoppingCart,
} from "lucide-react"
import { mockProducts } from "@/lib/mock-data"
import type { Product, CartItem, Sale } from "@/lib/types"

export function POSSystem() {
  const [searchTerm, setSearchTerm] = useState("")
  const [cart, setCart] = useState<CartItem[]>([])
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "card" | "mobile_money">("cash")
  const [cashReceived, setCashReceived] = useState("")
  const [customerDiscount, setCustomerDiscount] = useState(0)

  // Filter products based on search
  const filteredProducts = mockProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.barcode.includes(searchTerm) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  // Calculate totals
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity - item.discount, 0)
  const taxRate = 0.1 // 10% tax
  const tax = subtotal * taxRate
  const totalDiscount = cart.reduce((sum, item) => sum + item.discount, 0) + customerDiscount
  const total = subtotal + tax - customerDiscount

  // Add product to cart
  const addToCart = (product: Product) => {
    const existingItem = cart.find((item) => item.product.id === product.id)
    if (existingItem) {
      setCart(cart.map((item) => (item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)))
    } else {
      setCart([...cart, { product, quantity: 1, discount: 0 }])
    }
    setSearchTerm("")
  }

  // Update cart item quantity
  const updateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(productId)
    } else {
      setCart(cart.map((item) => (item.product.id === productId ? { ...item, quantity: newQuantity } : item)))
    }
  }

  // Remove item from cart
  const removeFromCart = (productId: string) => {
    setCart(cart.filter((item) => item.product.id !== productId))
  }

  // Apply discount to item
  const applyItemDiscount = (productId: string, discount: number) => {
    setCart(cart.map((item) => (item.product.id === productId ? { ...item, discount } : item)))
  }

  // Process sale
  const processSale = () => {
    if (cart.length === 0) return

    const receiptId = `RCP-${Date.now()}`
    const sale: Partial<Sale> = {
      receiptId,
      items: cart.map((item) => ({
        productId: item.product.id,
        product: item.product,
        quantity: item.quantity,
        unitPrice: item.product.price,
        discount: item.discount,
        total: item.product.price * item.quantity - item.discount,
      })),
      subtotal,
      tax,
      discount: totalDiscount,
      total,
      paymentMethod,
      paymentStatus: "completed",
      cashierId: "cashier-1",
      createdAt: new Date(),
    }

    // Here you would normally save to database
    console.log("Sale processed:", sale)

    // Clear cart and reset form
    setCart([])
    setCashReceived("")
    setCustomerDiscount(0)
    setPaymentMethod("cash")

    // Show success message or print receipt
    alert(`Sale completed! Receipt ID: ${receiptId}`)
  }

  // Handle barcode scan (simulated)
  const handleBarcodeScan = () => {
    // In real implementation, this would interface with barcode scanner
    const barcode = prompt("Enter barcode:")
    if (barcode) {
      const product = mockProducts.find((p) => p.barcode === barcode)
      if (product) {
        addToCart(product)
      } else {
        alert("Product not found!")
      }
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
      {/* Product Search & Selection */}
      <div className="lg:col-span-2 space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Product Search
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2 mb-4">
              <Input
                placeholder="Search by name, barcode, or SKU..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1"
              />
              <Button onClick={handleBarcodeScan} variant="outline">
                <Scan className="h-4 w-4 mr-2" />
                Scan
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-96 overflow-y-auto">
              {filteredProducts.map((product) => (
                <Card
                  key={product.id}
                  className="cursor-pointer hover:bg-slate-50 transition-colors"
                  onClick={() => addToCart(product)}
                >
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium text-sm">{product.name}</h4>
                      <Badge variant="secondary" className="text-xs">
                        ${product.price}
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-600 mb-2">{product.sku}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-500">Stock: {product.stock}</span>
                      <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Shopping Cart & Checkout */}
      <div className="space-y-4">
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Shopping Cart ({cart.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {cart.length === 0 ? (
              <p className="text-slate-500 text-center py-8">Cart is empty</p>
            ) : (
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.product.id} className="border rounded-lg p-3">
                    <div className="flex justify-between items-start mb-2">
                      <h5 className="font-medium text-sm">{item.product.name}</h5>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => removeFromCart(item.product.id)}
                        className="h-6 w-6 p-0 text-red-500"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>

                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="h-6 w-6 p-0"
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="h-6 w-6 p-0"
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <span className="text-sm font-medium">
                        ${(item.product.price * item.quantity - item.discount).toFixed(2)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        placeholder="Discount"
                        value={item.discount}
                        onChange={(e) => applyItemDiscount(item.product.id, Number(e.target.value) || 0)}
                        className="h-6 text-xs"
                        step="0.01"
                      />
                      <span className="text-xs text-slate-500">discount</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Checkout */}
        {cart.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Checkout</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Totals */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Tax (10%):</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Total Discount:</span>
                  <span>-${totalDiscount.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold">
                  <span>Total:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Customer Discount */}
              <div>
                <Label htmlFor="customer-discount" className="text-sm">
                  Customer Discount
                </Label>
                <Input
                  id="customer-discount"
                  type="number"
                  placeholder="0.00"
                  value={customerDiscount}
                  onChange={(e) => setCustomerDiscount(Number(e.target.value) || 0)}
                  step="0.01"
                />
              </div>

              {/* Payment Method */}
              <div>
                <Label className="text-sm">Payment Method</Label>
                <Select value={paymentMethod} onValueChange={(value: any) => setPaymentMethod(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cash">
                      <div className="flex items-center gap-2">
                        <Banknote className="h-4 w-4" />
                        Cash
                      </div>
                    </SelectItem>
                    <SelectItem value="card">
                      <div className="flex items-center gap-2">
                        <CreditCard className="h-4 w-4" />
                        Card
                      </div>
                    </SelectItem>
                    <SelectItem value="mobile_money">
                      <div className="flex items-center gap-2">
                        <Smartphone className="h-4 w-4" />
                        Mobile Money
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Cash Payment */}
              {paymentMethod === "cash" && (
                <div>
                  <Label htmlFor="cash-received" className="text-sm">
                    Cash Received
                  </Label>
                  <Input
                    id="cash-received"
                    type="number"
                    placeholder="0.00"
                    value={cashReceived}
                    onChange={(e) => setCashReceived(e.target.value)}
                    step="0.01"
                  />
                  {cashReceived && Number(cashReceived) >= total && (
                    <p className="text-sm text-green-600 mt-1">Change: ${(Number(cashReceived) - total).toFixed(2)}</p>
                  )}
                </div>
              )}

              {/* Process Sale Button */}
              <Button
                onClick={processSale}
                className="w-full"
                disabled={
                  cart.length === 0 || (paymentMethod === "cash" && (!cashReceived || Number(cashReceived) < total))
                }
              >
                <Receipt className="h-4 w-4 mr-2" />
                Process Sale
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
