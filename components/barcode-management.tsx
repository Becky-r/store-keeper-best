"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Scan, QrCode, Printer, Download, Upload, Search, Eye, Copy, RefreshCw } from "lucide-react"
import { mockProducts } from "@/lib/mock-data"
import type { Product } from "@/lib/types"

export function BarcodeManagement() {
  const [activeTab, setActiveTab] = useState("scanner")
  const [scannedCode, setScannedCode] = useState("")
  const [scanResult, setScanResult] = useState<Product | null>(null)
  const [selectedProducts, setSelectedProducts] = useState<string[]>([])
  const [labelSettings, setLabelSettings] = useState({
    format: "code128",
    size: "standard",
    includePrice: true,
    includeName: true,
    includeSKU: true,
    copies: 1,
  })
  const [generatedBarcode, setGeneratedBarcode] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Simulate barcode scanning
  const handleScan = () => {
    if (!scannedCode) return

    const product = mockProducts.find(
      (p) => p.barcode === scannedCode || p.sku.toLowerCase() === scannedCode.toLowerCase(),
    )

    if (product) {
      setScanResult(product)
    } else {
      setScanResult(null)
      alert("Product not found!")
    }
  }

  // Generate barcode for product
  const generateBarcode = (product: Product) => {
    setIsGenerating(true)
    // Simulate barcode generation
    setTimeout(() => {
      // In real implementation, this would generate actual barcode using a library like JsBarcode
      const barcodeData = `data:image/svg+xml;base64,${btoa(`
        <svg xmlns="http://www.w3.org/2000/svg" width="200" height="80">
          <rect width="200" height="80" fill="white"/>
          <g transform="translate(10,10)">
            ${generateBarcodePattern(product.barcode)}
          </g>
          <text x="100" y="70" textAnchor="middle" fontFamily="Arial" fontSize="10">${product.barcode}</text>
        </svg>
      `)}`
      setGeneratedBarcode(barcodeData)
      setIsGenerating(false)
    }, 1000)
  }

  // Generate barcode pattern (simplified)
  const generateBarcodePattern = (code: string) => {
    let pattern = ""
    let x = 0
    for (let i = 0; i < code.length; i++) {
      const digit = Number.parseInt(code[i]) || 0
      const width = (digit % 3) + 1
      pattern += `<rect x="${x}" y="0" width="${width}" height="50" fill="black"/>`
      x += width + 1
    }
    return pattern
  }

  // Print labels
  const printLabels = () => {
    if (selectedProducts.length === 0) {
      alert("Please select products to print labels for")
      return
    }

    // In real implementation, this would send to printer
    console.log("Printing labels for:", selectedProducts)
    alert(`Printing ${selectedProducts.length * labelSettings.copies} labels...`)
  }

  // Bulk barcode generation
  const generateBulkBarcodes = () => {
    const products = mockProducts.filter((p) => selectedProducts.includes(p.id))
    console.log("Generating barcodes for:", products)
    alert(`Generated barcodes for ${products.length} products`)
  }

  // Import barcodes from CSV
  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      // In real implementation, parse CSV and update product barcodes
      console.log("Importing barcodes from:", file.name)
      alert("Barcode import functionality would be implemented here")
    }
  }

  const downloadBarcode = () => {
    if (!generatedBarcode) return

    const link = document.createElement("a")
    link.href = generatedBarcode
    link.download = `barcode-${new Date().getTime()}.svg`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const downloadTemplate = () => {
    const csvContent =
      "SKU,Barcode,Product Name,Price\nSKU001,1234567890123,Sample Product 1,9.99\nSKU002,1234567890124,Sample Product 2,14.99"
    const dataBlob = new Blob([csvContent], { type: "text/csv" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = "barcode-import-template.csv"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="scanner" className="flex items-center gap-2">
            <Scan className="h-4 w-4" />
            Scanner
          </TabsTrigger>
          <TabsTrigger value="generator" className="flex items-center gap-2">
            <QrCode className="h-4 w-4" />
            Generator
          </TabsTrigger>
          <TabsTrigger value="labels" className="flex items-center gap-2">
            <Printer className="h-4 w-4" />
            Labels
          </TabsTrigger>
          <TabsTrigger value="bulk" className="flex items-center gap-2">
            <Upload className="h-4 w-4" />
            Bulk Operations
          </TabsTrigger>
        </TabsList>

        {/* Barcode Scanner Tab */}
        <TabsContent value="scanner" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Scan className="h-5 w-5" />
                  Barcode Scanner
                </CardTitle>
                <CardDescription>Scan product barcodes to lookup items</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="barcode-input">Enter or Scan Barcode</Label>
                  <div className="flex gap-2">
                    <Input
                      id="barcode-input"
                      placeholder="Scan or type barcode..."
                      value={scannedCode}
                      onChange={(e) => setScannedCode(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleScan()}
                    />
                    <Button onClick={handleScan}>
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center">
                  <Scan className="h-12 w-12 mx-auto text-slate-400 mb-4" />
                  <p className="text-slate-600 mb-2">Position barcode in scanner view</p>
                  <p className="text-sm text-slate-500">Or use the input field above</p>
                </div>

                <Button
                  className="w-full bg-transparent"
                  variant="outline"
                  onClick={() => {
                    // Simulate camera access for barcode scanning
                    alert("Camera barcode scanning would be implemented here using a library like QuaggaJS")
                  }}
                >
                  <Scan className="h-4 w-4 mr-2" />
                  Use Camera Scanner
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Scan Result</CardTitle>
                <CardDescription>Product information from scanned barcode</CardDescription>
              </CardHeader>
              <CardContent>
                {scanResult ? (
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-lg">{scanResult.name}</h3>
                        <p className="text-slate-600">{scanResult.brand}</p>
                      </div>
                      <Badge variant="secondary">${scanResult.price}</Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-slate-600">SKU</p>
                        <p className="font-medium">{scanResult.sku}</p>
                      </div>
                      <div>
                        <p className="text-slate-600">Barcode</p>
                        <p className="font-medium font-mono">{scanResult.barcode}</p>
                      </div>
                      <div>
                        <p className="text-slate-600">Stock</p>
                        <p className="font-medium">
                          {scanResult.stock} {scanResult.unit}
                        </p>
                      </div>
                      <div>
                        <p className="text-slate-600">Category</p>
                        <p className="font-medium">{scanResult.category}</p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1">
                        Add to Cart
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        Edit Product
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <QrCode className="h-12 w-12 mx-auto text-slate-400 mb-4" />
                    <p className="text-slate-600">Scan a barcode to see product details</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Barcode Generator Tab */}
        <TabsContent value="generator" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <QrCode className="h-5 w-5" />
                  Barcode Generator
                </CardTitle>
                <CardDescription>Generate barcodes for products</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="product-select">Select Product</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a product" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockProducts.map((product) => (
                        <SelectItem key={product.id} value={product.id}>
                          {product.name} - {product.sku}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="barcode-format">Barcode Format</Label>
                  <Select
                    value={labelSettings.format}
                    onValueChange={(value) => setLabelSettings({ ...labelSettings, format: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="code128">Code 128</SelectItem>
                      <SelectItem value="ean13">EAN-13</SelectItem>
                      <SelectItem value="upc">UPC-A</SelectItem>
                      <SelectItem value="qr">QR Code</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="custom-code">Custom Barcode (Optional)</Label>
                  <Input id="custom-code" placeholder="Enter custom barcode number" />
                </div>

                <Button className="w-full" onClick={() => generateBarcode(mockProducts[0])} disabled={isGenerating}>
                  {isGenerating ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <QrCode className="h-4 w-4 mr-2" />
                      Generate Barcode
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Generated Barcode</CardTitle>
                <CardDescription>Preview and download your barcode</CardDescription>
              </CardHeader>
              <CardContent>
                {generatedBarcode ? (
                  <div className="space-y-4">
                    <div className="border rounded-lg p-4 bg-white text-center">
                      <img
                        src={generatedBarcode || "/placeholder.svg"}
                        alt="Generated Barcode"
                        className="mx-auto mb-2"
                      />
                      <p className="text-sm text-slate-600">Sample Product - 1234567890123</p>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1" onClick={downloadBarcode}>
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        <Copy className="h-4 w-4 mr-2" />
                        Copy
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        <Printer className="h-4 w-4 mr-2" />
                        Print
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <QrCode className="h-12 w-12 mx-auto text-slate-400 mb-4" />
                    <p className="text-slate-600">Generate a barcode to see preview</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Label Printing Tab */}
        <TabsContent value="labels" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Printer className="h-5 w-5" />
                  Product Selection
                </CardTitle>
                <CardDescription>Choose products to print labels for</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <Input placeholder="Search products..." className="flex-1" />
                    <Button variant="outline">
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="max-h-96 overflow-y-auto space-y-2">
                    {mockProducts.map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center justify-between p-3 border rounded-lg hover:bg-slate-50"
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={selectedProducts.includes(product.id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedProducts([...selectedProducts, product.id])
                              } else {
                                setSelectedProducts(selectedProducts.filter((id) => id !== product.id))
                              }
                            }}
                            className="rounded"
                          />
                          <div>
                            <p className="font-medium">{product.name}</p>
                            <p className="text-sm text-slate-600">
                              {product.sku} • ${product.price}
                            </p>
                          </div>
                        </div>
                        <Badge variant="secondary">{product.stock} in stock</Badge>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t">
                    <p className="text-sm text-slate-600">{selectedProducts.length} products selected</p>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => setSelectedProducts([])}>
                        Clear All
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedProducts(mockProducts.map((p) => p.id))}
                      >
                        Select All
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Label Settings</CardTitle>
                <CardDescription>Configure label format and content</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Label Size</Label>
                  <Select
                    value={labelSettings.size}
                    onValueChange={(value) => setLabelSettings({ ...labelSettings, size: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="small">Small (1" x 2")</SelectItem>
                      <SelectItem value="standard">Standard (2" x 3")</SelectItem>
                      <SelectItem value="large">Large (3" x 4")</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Barcode Format</Label>
                  <Select
                    value={labelSettings.format}
                    onValueChange={(value) => setLabelSettings({ ...labelSettings, format: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="code128">Code 128</SelectItem>
                      <SelectItem value="ean13">EAN-13</SelectItem>
                      <SelectItem value="upc">UPC-A</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Include on Label</Label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={labelSettings.includeName}
                        onChange={(e) => setLabelSettings({ ...labelSettings, includeName: e.target.checked })}
                      />
                      <span className="text-sm">Product Name</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={labelSettings.includePrice}
                        onChange={(e) => setLabelSettings({ ...labelSettings, includePrice: e.target.checked })}
                      />
                      <span className="text-sm">Price</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={labelSettings.includeSKU}
                        onChange={(e) => setLabelSettings({ ...labelSettings, includeSKU: e.target.checked })}
                      />
                      <span className="text-sm">SKU</span>
                    </label>
                  </div>
                </div>

                <div>
                  <Label htmlFor="copies">Copies per Product</Label>
                  <Input
                    id="copies"
                    type="number"
                    min="1"
                    max="10"
                    value={labelSettings.copies}
                    onChange={(e) => setLabelSettings({ ...labelSettings, copies: Number(e.target.value) })}
                  />
                </div>

                <div className="space-y-2">
                  <Button className="w-full" onClick={printLabels}>
                    <Printer className="h-4 w-4 mr-2" />
                    Print Labels ({selectedProducts.length * labelSettings.copies})
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Eye className="h-4 w-4 mr-2" />
                    Preview Labels
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Bulk Operations Tab */}
        <TabsContent value="bulk" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5" />
                  Bulk Import
                </CardTitle>
                <CardDescription>Import barcodes from CSV file</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center">
                  <Upload className="h-12 w-12 mx-auto text-slate-400 mb-4" />
                  <p className="text-slate-600 mb-2">Drop CSV file here or click to browse</p>
                  <p className="text-sm text-slate-500 mb-4">File should contain: SKU, Barcode, Product Name</p>
                  <input ref={fileInputRef} type="file" accept=".csv" onChange={handleImport} className="hidden" />
                  <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
                    Choose File
                  </Button>
                </div>

                <div className="space-y-2">
                  <Button className="w-full" onClick={downloadTemplate}>
                    <Download className="h-4 w-4 mr-2" />
                    Download Template
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Upload className="h-4 w-4 mr-2" />
                    Import Barcodes
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <QrCode className="h-5 w-5" />
                  Bulk Generation
                </CardTitle>
                <CardDescription>Generate barcodes for multiple products</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Generation Options</Label>
                  <div className="space-y-2 mt-2">
                    <label className="flex items-center gap-2">
                      <input type="radio" name="bulk-option" value="missing" defaultChecked />
                      <span className="text-sm">Products without barcodes</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="radio" name="bulk-option" value="all" />
                      <span className="text-sm">All products</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="radio" name="bulk-option" value="category" />
                      <span className="text-sm">Specific category</span>
                    </label>
                  </div>
                </div>

                <div>
                  <Label>Barcode Format</Label>
                  <Select defaultValue="code128">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="code128">Code 128</SelectItem>
                      <SelectItem value="ean13">EAN-13</SelectItem>
                      <SelectItem value="upc">UPC-A</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Starting Number</Label>
                  <Input placeholder="e.g., 1000000000000" />
                </div>

                <Button className="w-full" onClick={generateBulkBarcodes}>
                  <QrCode className="h-4 w-4 mr-2" />
                  Generate Barcodes
                </Button>

                <div className="text-sm text-slate-600 p-3 bg-slate-50 rounded-lg">
                  <p className="font-medium mb-1">Preview:</p>
                  <p>5 products will get new barcodes</p>
                  <p>Format: Code 128</p>
                  <p>Range: 1000000000000 - 1000000000004</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
