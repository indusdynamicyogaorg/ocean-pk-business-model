"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Download, TrendingUp, Package, DollarSign, Target, Sparkles } from "lucide-react"

const productData = [
  {
    name: "Ocean Pearl",
    bottleCost: 200,
    stickerCost: 70,
    ingredientCost: 699,
    giftBoxCost: 230,
    adCost: 300,
    retailCost: 2499,
    tax: 100,
    netProfit: 900,
  },
  {
    name: "Ocean Shadow",
    bottleCost: 300,
    stickerCost: 70,
    ingredientCost: 749,
    giftBoxCost: 230,
    adCost: 300,
    retailCost: 2649,
    tax: 106,
    netProfit: 894,
  },
  {
    name: "Beautiful",
    bottleCost: 270,
    stickerCost: 70,
    ingredientCost: 799,
    giftBoxCost: 230,
    adCost: 300,
    retailCost: 2699,
    tax: 108,
    netProfit: 922,
  },
  {
    name: "Exclusive",
    bottleCost: 180,
    stickerCost: 70,
    ingredientCost: 899,
    giftBoxCost: 230,
    adCost: 300,
    retailCost: 2699,
    tax: 108,
    netProfit: 912,
  },
  {
    name: "White Oud",
    bottleCost: 350,
    stickerCost: 70,
    ingredientCost: 699,
    giftBoxCost: 230,
    adCost: 300,
    retailCost: 2649,
    tax: 106,
    netProfit: 894,
  },
  {
    name: "Royal Legend",
    bottleCost: 230,
    stickerCost: 70,
    ingredientCost: 749,
    giftBoxCost: 230,
    adCost: 300,
    retailCost: 2599,
    tax: 104,
    netProfit: 916,
  },
  {
    name: "Vision",
    bottleCost: 200,
    stickerCost: 70,
    ingredientCost: 699,
    giftBoxCost: 230,
    adCost: 300,
    retailCost: 2599,
    tax: 104,
    netProfit: 996,
  },
  {
    name: "Millionaire",
    bottleCost: 200,
    stickerCost: 70,
    ingredientCost: 899,
    giftBoxCost: 230,
    adCost: 300,
    retailCost: 2799,
    tax: 112,
    netProfit: 988,
  },
]

const profitMarginData = productData.map((p) => ({
  name: p.name,
  profit: p.netProfit,
  revenue: p.retailCost,
  margin: ((p.netProfit / p.retailCost) * 100).toFixed(1),
}))

const costBreakdownData = [
  { name: "Ingredients", value: productData.reduce((acc, p) => acc + p.ingredientCost, 0) / productData.length },
  {
    name: "Packaging",
    value: productData.reduce((acc, p) => acc + p.bottleCost + p.giftBoxCost, 0) / productData.length,
  },
  { name: "Marketing", value: 300 },
  { name: "Stickers", value: 70 },
]

const COLORS = ["#0c4a6e", "#0e7490", "#fbbf24", "#f59e0b"]

export default function BusinessModelPresentation() {
  const [currentPage, setCurrentPage] = useState(0)

  const totalRevenue = productData.reduce((acc, p) => acc + p.retailCost, 0)
  const totalProfit = productData.reduce((acc, p) => acc + p.netProfit, 0)
  const avgMargin = ((totalProfit / totalRevenue) * 100).toFixed(1)
  const avgRetailPrice = (totalRevenue / productData.length).toFixed(0)

  const handlePrint = () => {
    window.print()
  }

  const pages = [
    // Cover Page
    <div
      key="cover"
      className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-ocean to-ocean-deep text-white p-8 print:p-12"
    >
      <div className="text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-7xl font-serif font-bold tracking-tight text-balance">Ocean.pk</h1>
          <div className="h-1 w-32 bg-gold mx-auto" />
        </div>
        <h2 className="text-4xl font-light tracking-wide">Business Model Canvas</h2>
        <p className="text-xl text-ocean-light max-w-2xl mx-auto leading-relaxed">Premium Luxury Fragrances</p>
        <div className="pt-8">
          <p className="text-sm tracking-widest uppercase text-ocean-light">Presented {new Date().getFullYear()}</p>
        </div>
      </div>
    </div>,

    // Executive Summary
    <div key="summary" className="min-h-screen bg-background p-8 print:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="border-l-4 border-ocean pl-6">
          <h2 className="text-5xl font-serif font-bold text-foreground mb-4">Executive Summary</h2>
          <p className="text-muted-foreground text-lg">Ocean.pk Premium Fragrance Collection</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-ocean text-white border-none">
            <CardHeader className="pb-3">
              <Package className="h-8 w-8 mb-2 opacity-90" />
              <CardTitle className="text-3xl font-bold">8</CardTitle>
              <CardDescription className="text-ocean-light">Product Lines</CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-gold text-white border-none">
            <CardHeader className="pb-3">
              <DollarSign className="h-8 w-8 mb-2 opacity-90" />
              <CardTitle className="text-3xl font-bold">PKR {avgRetailPrice}</CardTitle>
              <CardDescription className="text-amber-100">Avg. Retail Price</CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-ocean-deep text-white border-none">
            <CardHeader className="pb-3">
              <TrendingUp className="h-8 w-8 mb-2 opacity-90" />
              <CardTitle className="text-3xl font-bold">{avgMargin}%</CardTitle>
              <CardDescription className="text-sky-200">Profit Margin</CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-slate-900 text-white border-none">
            <CardHeader className="pb-3">
              <Target className="h-8 w-8 mb-2 opacity-90" />
              <CardTitle className="text-3xl font-bold">PKR {(totalProfit / 1000).toFixed(1)}K</CardTitle>
              <CardDescription className="text-slate-300">Total Net Profit</CardDescription>
            </CardHeader>
          </Card>
        </div>

        <Card className="border-2 border-ocean/20">
          <CardHeader>
            <CardTitle className="text-2xl font-serif">Business Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-foreground leading-relaxed">
            <p>
              <span className="font-semibold text-ocean">Ocean.pk</span> is a premium luxury fragrance brand
              specializing in high-quality perfumes that capture the essence of sophistication and elegance. Our
              collection features eight distinctive fragrance lines, each meticulously crafted to appeal to discerning
              customers seeking exceptional quality.
            </p>
            <p>
              With an average retail price of <span className="font-semibold">PKR {avgRetailPrice}</span> and a healthy
              profit margin of <span className="font-semibold text-gold">{avgMargin}%</span>, our business model
              demonstrates strong commercial viability in the premium fragrance market.
            </p>
            <div className="grid md:grid-cols-3 gap-4 pt-4">
              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-semibold text-ocean mb-2">Quality First</h4>
                <p className="text-sm text-muted-foreground">Premium ingredients and luxury packaging</p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-semibold text-ocean mb-2">Market Positioning</h4>
                <p className="text-sm text-muted-foreground">Targeting affluent consumers aged 25-45</p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-semibold text-ocean mb-2">Growth Strategy</h4>
                <p className="text-sm text-muted-foreground">E-commerce and retail partnerships</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>,

    // Product Portfolio
    <div key="portfolio" className="min-h-screen bg-background p-8 print:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="border-l-4 border-ocean pl-6">
          <h2 className="text-5xl font-serif font-bold text-foreground mb-4">Product Portfolio</h2>
          <p className="text-muted-foreground text-lg">8 Signature Fragrance Lines</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {productData.map((product, index) => (
            <Card key={index} className="border-2 hover:border-ocean transition-colors">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-xl font-serif flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-gold" />
                      {product.name}
                    </CardTitle>
                    <CardDescription>Premium Fragrance Collection</CardDescription>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-ocean">PKR {product.retailCost}</p>
                    <p className="text-sm text-muted-foreground">Retail Price</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Total Cost:</span>
                    <span className="font-semibold">
                      PKR{" "}
                      {product.bottleCost +
                        product.stickerCost +
                        product.ingredientCost +
                        product.giftBoxCost +
                        product.adCost}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tax (4%):</span>
                    <span className="font-semibold">PKR {product.tax}</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between">
                    <span className="font-semibold text-ocean">Net Profit:</span>
                    <span className="text-xl font-bold text-gold">PKR {product.netProfit}</span>
                  </div>
                  <div className="pt-2">
                    <div className="text-xs text-muted-foreground mb-1">Profit Margin</div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-ocean to-gold h-2 rounded-full"
                        style={{ width: `${(product.netProfit / product.retailCost) * 100}%` }}
                      />
                    </div>
                    <div className="text-right text-xs text-ocean font-semibold mt-1">
                      {((product.netProfit / product.retailCost) * 100).toFixed(1)}%
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>,

    // Financial Analysis - Profit Margins
    <div key="analysis" className="min-h-screen bg-background p-8 print:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="border-l-4 border-ocean pl-6">
          <h2 className="text-5xl font-serif font-bold text-foreground mb-4">Financial Analysis</h2>
          <p className="text-muted-foreground text-lg">Profitability & Revenue Breakdown</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">Profit Comparison by Product</CardTitle>
              <CardDescription>Net profit in PKR for each fragrance line</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  profit: {
                    label: "Net Profit (PKR)",
                    color: "hsl(var(--chart-1))",
                  },
                }}
                className="h-[400px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={profitMarginData} margin={{ top: 20, right: 30, left: 20, bottom: 80 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="profit" fill="#0c4a6e" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">Average Cost Breakdown</CardTitle>
              <CardDescription>Distribution of expenses per unit</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  value: {
                    label: "Cost (PKR)",
                    color: "hsl(var(--chart-2))",
                  },
                }}
                className="h-[400px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={costBreakdownData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={120}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {costBreakdownData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </PieChart>
                </ResponsiveContainer>
              </ChartContainer>
              <div className="grid grid-cols-2 gap-3 mt-6">
                {costBreakdownData.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: COLORS[idx] }} />
                    <span className="text-sm text-muted-foreground">{item.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-2 bg-gradient-to-br from-ocean/5 to-gold/5">
          <CardHeader>
            <CardTitle className="text-2xl font-serif">Revenue & Profit Overview</CardTitle>
            <CardDescription>Comparison across all product lines</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                revenue: {
                  label: "Retail Price (PKR)",
                  color: "#0e7490",
                },
                profit: {
                  label: "Net Profit (PKR)",
                  color: "#fbbf24",
                },
              }}
              className="h-[400px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={profitMarginData} margin={{ top: 20, right: 30, left: 20, bottom: 80 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Legend />
                  <Line type="monotone" dataKey="revenue" stroke="#0e7490" strokeWidth={3} dot={{ r: 6 }} />
                  <Line type="monotone" dataKey="profit" stroke="#fbbf24" strokeWidth={3} dot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>,

    // Business Model Canvas
    <div key="canvas" className="min-h-screen bg-background p-8 print:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="border-l-4 border-ocean pl-6">
          <h2 className="text-5xl font-serif font-bold text-foreground mb-4">Business Model Canvas</h2>
          <p className="text-muted-foreground text-lg">Strategic Framework</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="border-2 border-ocean/30 bg-ocean/5">
            <CardHeader>
              <CardTitle className="text-xl font-serif text-ocean">Key Partners</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>• Fragrance ingredient suppliers</p>
              <p>• Premium packaging manufacturers</p>
              <p>• Logistics & distribution partners</p>
              <p>• E-commerce platforms</p>
              <p>• Retail store chains</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-ocean/30 bg-ocean/5">
            <CardHeader>
              <CardTitle className="text-xl font-serif text-ocean">Key Activities</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>• Fragrance formulation & development</p>
              <p>• Quality control & testing</p>
              <p>• Brand marketing & promotion</p>
              <p>• Customer relationship management</p>
              <p>• Inventory management</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-gold/30 bg-gold/5">
            <CardHeader>
              <CardTitle className="text-xl font-serif text-amber-900">Value Propositions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>• Premium luxury fragrances</p>
              <p>• Long-lasting scent profiles</p>
              <p>• Elegant packaging & presentation</p>
              <p>• Affordable luxury pricing</p>
              <p>• Diverse fragrance collection</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-ocean/30 bg-ocean/5">
            <CardHeader>
              <CardTitle className="text-xl font-serif text-ocean">Key Resources</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>• Proprietary fragrance formulas</p>
              <p>• Brand identity & reputation</p>
              <p>• Quality ingredients</p>
              <p>• Skilled perfumers & staff</p>
              <p>• Distribution network</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-gold/30 bg-gold/5">
            <CardHeader>
              <CardTitle className="text-xl font-serif text-amber-900">Customer Relationships</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>• Personalized customer service</p>
              <p>• Social media engagement</p>
              <p>• Loyalty rewards program</p>
              <p>• Email marketing campaigns</p>
              <p>• Customer feedback loops</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-gold/30 bg-gold/5">
            <CardHeader>
              <CardTitle className="text-xl font-serif text-amber-900">Customer Segments</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>• Affluent individuals (25-45 years)</p>
              <p>• Gift buyers for special occasions</p>
              <p>• Fragrance enthusiasts</p>
              <p>• Fashion-conscious consumers</p>
              <p>• Corporate gifting clients</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-ocean/30 bg-ocean/5">
            <CardHeader>
              <CardTitle className="text-xl font-serif text-ocean">Channels</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>• Official e-commerce website</p>
              <p>• Social media platforms</p>
              <p>• Retail partner stores</p>
              <p>• Pop-up shops & events</p>
              <p>• Third-party marketplaces</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-destructive/30 bg-destructive/5">
            <CardHeader>
              <CardTitle className="text-xl font-serif text-destructive">Cost Structure</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>• Raw materials & ingredients</p>
              <p>• Packaging & gift boxes</p>
              <p>• Marketing & advertising</p>
              <p>• Operational overhead</p>
              <p>• Distribution & logistics</p>
            </CardContent>
          </Card>

          <Card className="border-2 col-span-2 border-emerald-300 bg-emerald-50">
            <CardHeader>
              <CardTitle className="text-xl font-serif text-emerald-900">Revenue Streams</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>
                • <span className="font-semibold">Direct Sales:</span> E-commerce platform (Ocean.pk)
              </p>
              <p>
                • <span className="font-semibold">Retail Partnerships:</span> Commission-based sales through partner
                stores
              </p>
              <p>
                • <span className="font-semibold">Bulk Orders:</span> Corporate gifting & special occasions
              </p>
              <p>
                • <span className="font-semibold">Subscription Model:</span> Monthly fragrance subscription boxes
                (future plan)
              </p>
              <p>
                • <span className="font-semibold">Limited Editions:</span> Premium pricing for exclusive releases
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>,

    // Financial Projections
    <div key="projections" className="min-h-screen bg-background p-8 print:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="border-l-4 border-ocean pl-6">
          <h2 className="text-5xl font-serif font-bold text-foreground mb-4">Financial Projections</h2>
          <p className="text-muted-foreground text-lg">12-Month Revenue Forecast</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-ocean to-ocean-deep text-white border-none">
            <CardHeader>
              <CardTitle className="text-lg opacity-90">Year 1 Revenue Target</CardTitle>
              <p className="text-4xl font-bold mt-2">PKR 2.4M</p>
              <CardDescription className="text-ocean-light">Based on 100 units/month</CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-gradient-to-br from-gold to-amber-600 text-white border-none">
            <CardHeader>
              <CardTitle className="text-lg opacity-90">Projected Annual Profit</CardTitle>
              <p className="text-4xl font-bold mt-2">PKR 900K</p>
              <CardDescription className="text-amber-100">Average 37.5% margin</CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-gradient-to-br from-emerald-600 to-emerald-700 text-white border-none">
            <CardHeader>
              <CardTitle className="text-lg opacity-90">Break-even Point</CardTitle>
              <p className="text-4xl font-bold mt-2">3-4 Months</p>
              <CardDescription className="text-emerald-100">With steady sales growth</CardDescription>
            </CardHeader>
          </Card>
        </div>

        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-2xl font-serif">Detailed Product Financials</CardTitle>
            <CardDescription>Complete cost and profit breakdown per unit</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-ocean">
                    <th className="text-left p-3 font-semibold text-ocean">Product</th>
                    <th className="text-right p-3 font-semibold text-ocean">Bottle</th>
                    <th className="text-right p-3 font-semibold text-ocean">Ingredients</th>
                    <th className="text-right p-3 font-semibold text-ocean">Packaging</th>
                    <th className="text-right p-3 font-semibold text-ocean">Marketing</th>
                    <th className="text-right p-3 font-semibold text-ocean">Total Cost</th>
                    <th className="text-right p-3 font-semibold text-gold">Retail Price</th>
                    <th className="text-right p-3 font-semibold text-emerald-700">Net Profit</th>
                  </tr>
                </thead>
                <tbody>
                  {productData.map((product, idx) => (
                    <tr key={idx} className="border-b hover:bg-muted/50">
                      <td className="p-3 font-medium">{product.name}</td>
                      <td className="text-right p-3 text-muted-foreground">{product.bottleCost}</td>
                      <td className="text-right p-3 text-muted-foreground">{product.ingredientCost}</td>
                      <td className="text-right p-3 text-muted-foreground">
                        {product.giftBoxCost + product.stickerCost}
                      </td>
                      <td className="text-right p-3 text-muted-foreground">{product.adCost}</td>
                      <td className="text-right p-3 font-semibold">
                        {product.bottleCost +
                          product.stickerCost +
                          product.ingredientCost +
                          product.giftBoxCost +
                          product.adCost}
                      </td>
                      <td className="text-right p-3 font-semibold text-gold">{product.retailCost}</td>
                      <td className="text-right p-3 font-bold text-emerald-700">{product.netProfit}</td>
                    </tr>
                  ))}
                  <tr className="bg-ocean text-white font-bold">
                    <td className="p-3">AVERAGE</td>
                    <td className="text-right p-3">
                      {Math.round(productData.reduce((acc, p) => acc + p.bottleCost, 0) / productData.length)}
                    </td>
                    <td className="text-right p-3">
                      {Math.round(productData.reduce((acc, p) => acc + p.ingredientCost, 0) / productData.length)}
                    </td>
                    <td className="text-right p-3">
                      {Math.round(
                        productData.reduce((acc, p) => acc + p.giftBoxCost + p.stickerCost, 0) / productData.length,
                      )}
                    </td>
                    <td className="text-right p-3">300</td>
                    <td className="text-right p-3">
                      {Math.round(
                        productData.reduce(
                          (acc, p) => acc + p.bottleCost + p.stickerCost + p.ingredientCost + p.giftBoxCost + p.adCost,
                          0,
                        ) / productData.length,
                      )}
                    </td>
                    <td className="text-right p-3">{Math.round(totalRevenue / productData.length)}</td>
                    <td className="text-right p-3">{Math.round(totalProfit / productData.length)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="border-2 border-ocean/20">
            <CardHeader>
              <CardTitle className="text-xl font-serif">Investment Requirements</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between pb-2 border-b">
                <span>Initial Inventory (500 units)</span>
                <span className="font-semibold">PKR 750,000</span>
              </div>
              <div className="flex justify-between pb-2 border-b">
                <span>Marketing & Branding</span>
                <span className="font-semibold">PKR 200,000</span>
              </div>
              <div className="flex justify-between pb-2 border-b">
                <span>E-commerce Setup</span>
                <span className="font-semibold">PKR 100,000</span>
              </div>
              <div className="flex justify-between pb-2 border-b">
                <span>Working Capital</span>
                <span className="font-semibold">PKR 150,000</span>
              </div>
              <div className="flex justify-between pt-2 text-lg font-bold text-ocean">
                <span>Total Investment</span>
                <span>PKR 1,200,000</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-gold/20">
            <CardHeader>
              <CardTitle className="text-xl font-serif">Growth Milestones</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-ocean text-white flex items-center justify-center font-bold flex-shrink-0">
                  1
                </div>
                <div>
                  <p className="font-semibold">Month 1-3:</p>
                  <p className="text-muted-foreground">Launch & brand awareness</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-ocean text-white flex items-center justify-center font-bold flex-shrink-0">
                  2
                </div>
                <div>
                  <p className="font-semibold">Month 4-6:</p>
                  <p className="text-muted-foreground">Reach break-even, expand channels</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-ocean text-white flex items-center justify-center font-bold flex-shrink-0">
                  3
                </div>
                <div>
                  <p className="font-semibold">Month 7-9:</p>
                  <p className="text-muted-foreground">Retail partnerships, 200 units/month</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-gold text-white flex items-center justify-center font-bold flex-shrink-0">
                  4
                </div>
                <div>
                  <p className="font-semibold">Month 10-12:</p>
                  <p className="text-muted-foreground">Launch new products, PKR 2.4M revenue</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>,
  ]

  return (
    <div className="bg-background">
      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 0;
          }
          
          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
          
          .no-print {
            display: none !important;
          }
          
          .page-break {
            page-break-after: always;
            break-after: page;
          }
        }
      `}</style>

      {/* Navigation - Hidden in Print */}
      <div className="no-print fixed top-4 right-4 z-50 flex gap-2">
        <Button onClick={handlePrint} className="bg-ocean hover:bg-ocean-deep text-white shadow-lg">
          <Download className="mr-2 h-4 w-4" />
          Export PDF
        </Button>
      </div>

      {/* Pages */}
      <div className="print:block hidden">
        {pages.map((page, idx) => (
          <div key={idx} className={idx < pages.length - 1 ? "page-break" : ""}>
            {page}
          </div>
        ))}
      </div>

      {/* Interactive View - Hidden in Print */}
      <div className="no-print">
        <div className="min-h-screen">{pages[currentPage]}</div>

        {/* Page Navigation */}
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-white shadow-2xl rounded-full px-6 py-4 flex items-center gap-4 border-2 border-ocean/20">
          <Button
            onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
            disabled={currentPage === 0}
            variant="outline"
            className="rounded-full"
          >
            Previous
          </Button>
          <span className="text-sm font-medium px-4">
            Page {currentPage + 1} of {pages.length}
          </span>
          <Button
            onClick={() => setCurrentPage(Math.min(pages.length - 1, currentPage + 1))}
            disabled={currentPage === pages.length - 1}
            className="rounded-full bg-ocean hover:bg-ocean-deep text-white"
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}
