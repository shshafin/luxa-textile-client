"use client"

import { motion } from "framer-motion"
import { useState } from "react"

const products = [
  {
    id: 1,
    name: "Premium Cotton Blend",
    category: "Fabrics",
    description: "High-quality cotton blend fabric perfect for apparel and home textiles",
    image: "/premium-cotton-texture.png",
    specs: "100% Cotton | 200 GSM | Width: 150cm",
  },
  {
    id: 2,
    name: "Silk Charmeuse",
    category: "Fabrics",
    description: "Luxurious silk charmeuse with smooth drape and elegant finish",
    image: "/silk-charmeuse-fabric-luxury.jpg",
    specs: "100% Silk | 12 Momme | Width: 140cm",
  },
  {
    id: 3,
    name: "Merino Wool Yarn",
    category: "Yarns",
    description: "Fine merino wool yarn ideal for premium knitwear production",
    image: "/merino-wool-yarn-spool.jpg",
    specs: "100% Merino | 2/30 Nm | 500g Cone",
  },
  {
    id: 4,
    name: "Linen Canvas",
    category: "Fabrics",
    description: "Durable linen canvas suitable for bags, upholstery, and workwear",
    image: "/linen-canvas-fabric-weave.jpg",
    specs: "100% Linen | 350 GSM | Width: 160cm",
  },
  {
    id: 5,
    name: "Polyester Microfiber",
    category: "Fabrics",
    description: "Soft microfiber polyester with excellent moisture-wicking properties",
    image: "/polyester-microfiber-fabric.jpg",
    specs: "100% Polyester | 150 GSM | Width: 155cm",
  },
  {
    id: 6,
    name: "Organic Cotton Jersey",
    category: "Fabrics",
    description: "Sustainable organic cotton jersey for eco-conscious brands",
    image: "/organic-cotton-jersey-knit.jpg",
    specs: "100% Organic Cotton | 180 GSM | Width: 165cm",
  },
  {
    id: 7,
    name: "Acrylic Blend Yarn",
    category: "Yarns",
    description: "Versatile acrylic blend yarn for various knitting applications",
    image: "/acrylic-yarn-colorful-spool.jpg",
    specs: "80% Acrylic, 20% Wool | 2/28 Nm | 400g Cone",
  },
  {
    id: 8,
    name: "Wool Suiting",
    category: "Fabrics",
    description: "Premium wool suiting fabric for tailored garments and formal wear",
    image: "/wool-suiting-fabric-professional.jpg",
    specs: "100% Wool | 280 GSM | Width: 150cm",
  },
]

const categories = ["All", "Fabrics", "Yarns"]

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredProducts =
    selectedCategory === "All" ? products : products.filter((p) => p.category === selectedCategory)

  return (
    <main className="pt-24 pb-20">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Our Products</h1>
            <p className="text-lg opacity-90 max-w-2xl">
              Discover our comprehensive range of premium textiles, from fine fabrics to specialty yarns
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-12 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-lg bg-muted mb-4 aspect-square">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-primary">{product.category}</p>
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{product.description}</p>
                  <p className="text-xs text-muted-foreground pt-2 border-t border-border">{product.specs}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">Need Custom Solutions?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Contact our team to discuss custom textile manufacturing for your specific requirements
            </p>
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              Request a Quote
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
