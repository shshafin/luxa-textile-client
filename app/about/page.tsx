"use client"

import { motion } from "framer-motion"
import { CheckCircle, Globe, Leaf, Zap } from "lucide-react"

export default function AboutPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <main className="pt-24 pb-20">
      <section className="bg-gradient-to-br from-purple-600 via-pink-500 to-purple-600 text-white py-20 relative overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          className="absolute top-10 right-10 w-64 h-64 bg-white/5 rounded-full blur-3xl"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl md:text-7xl font-bold mb-4">About Luxe Textiles</h1>
            <p className="text-lg opacity-90 max-w-2xl">
              Three decades of excellence in textile manufacturing and global trade
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-transparent via-purple-50/20 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl font-bold text-foreground mb-8">Our Story</h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p className="text-lg">
                  Founded in 1995, Luxe Textiles began as a small family-owned textile mill with a vision to produce
                  premium quality fabrics for the global market. What started with just 50 employees and basic machinery
                  has evolved into a state-of-the-art manufacturing facility.
                </p>
                <p className="text-lg">
                  Over the past three decades, we have built strong relationships with international buyers across North
                  America, Europe, Asia, and beyond. Our commitment to quality, innovation, and sustainability has made
                  us a trusted partner for leading fashion brands and textile companies worldwide.
                </p>
                <p className="text-lg">
                  Today, Luxe Textiles operates multiple production facilities with over 2,000 skilled employees,
                  producing millions of meters of premium textiles annually while maintaining our core values of
                  excellence and integrity.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="glass-card rounded-3xl overflow-hidden">
                <img
                  src="/textile-manufacturing-facility.jpg"
                  alt="Manufacturing facility"
                  className="w-full h-full object-cover"
                />
              </div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                className="absolute -bottom-6 -right-6 glass-card bg-gradient-to-br from-purple-600 to-pink-500 text-white p-8 rounded-2xl shadow-2xl max-w-xs"
              >
                <p className="text-4xl font-bold">30+</p>
                <p className="text-sm opacity-90">Years of Excellence</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-transparent via-blue-50/20 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-foreground mb-4">Mission & Vision</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="p-10 glass-card rounded-2xl"
            >
              <h3 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent mb-4">
                Our Mission
              </h3>
              <p className="text-muted-foreground leading-relaxed text-lg">
                To deliver premium quality textiles that exceed customer expectations while maintaining the highest
                standards of sustainability, innovation, and ethical business practices. We are committed to being a
                reliable partner for global textile buyers.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="p-10 glass-card rounded-2xl"
            >
              <h3 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent mb-4">
                Our Vision
              </h3>
              <p className="text-muted-foreground leading-relaxed text-lg">
                To be recognized as the world's leading sustainable textile manufacturer, known for innovation, quality,
                and environmental responsibility. We envision a future where premium textiles are produced with minimal
                environmental impact.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 text-white relative overflow-hidden">
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          className="absolute bottom-10 left-10 w-64 h-64 bg-white/5 rounded-full blur-3xl"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-4 gap-8"
          >
            {[
              { number: "2000+", label: "Skilled Employees" },
              { number: "50+", label: "Countries Served" },
              { number: "100M+", label: "Meters Produced Annually" },
              { number: "15+", label: "Industry Certifications" },
            ].map((stat, index) => (
              <motion.div key={index} variants={itemVariants} className="text-center p-8 glass-dark rounded-2xl">
                <p className="text-5xl md:text-6xl font-bold mb-2">{stat.number}</p>
                <p className="text-lg opacity-90 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-transparent via-purple-50/20 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-foreground mb-4">Our Capabilities</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              State-of-the-art facilities and expertise across all textile manufacturing processes
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {[
              {
                icon: Zap,
                title: "Advanced Manufacturing",
                description: "Latest automated looms and dyeing equipment for consistent quality",
              },
              {
                icon: Leaf,
                title: "Sustainable Practices",
                description: "Eco-friendly processes with water recycling and waste reduction",
              },
              {
                icon: Globe,
                title: "Global Supply Chain",
                description: "Efficient logistics network ensuring timely delivery worldwide",
              },
              {
                icon: CheckCircle,
                title: "Quality Assurance",
                description: "Rigorous testing and certification across all production stages",
              },
            ].map((capability, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="p-8 glass-card rounded-2xl"
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
                  className="w-14 h-14 bg-gradient-to-br from-purple-600 to-pink-500 rounded-lg flex items-center justify-center mb-4"
                >
                  <capability.icon className="w-7 h-7 text-white" />
                </motion.div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{capability.title}</h3>
                <p className="text-muted-foreground">{capability.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-transparent via-blue-50/20 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-foreground mb-4">Certifications & Standards</h2>
            <p className="text-lg text-muted-foreground">Committed to maintaining the highest industry standards</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              "ISO 9001:2015",
              "ISO 14001:2015",
              "OEKO-TEX Standard 100",
              "GOTS Certified",
              "Fair Trade Certified",
              "BSCI Certified",
              "SA8000 Certified",
              "Carbon Neutral",
            ].map((cert, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="p-6 glass-card rounded-2xl text-center"
              >
                <p className="font-semibold text-foreground">{cert}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 text-white relative overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          className="absolute top-10 right-10 w-64 h-64 bg-white/5 rounded-full blur-3xl"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-bold mb-6">Partner With Us</h2>
            <p className="text-lg opacity-90 mb-8">
              Join hundreds of global brands that trust Luxe Textiles for premium quality and reliability
            </p>
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-purple-600 px-10 py-4 rounded-lg font-bold hover:shadow-2xl transition-all duration-300"
            >
              Start a Conversation
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
