"use client"

import { motion } from "framer-motion"
import { Linkedin, Mail } from "lucide-react"

const boardMembers = [
  {
    id: 1,
    name: "Victoria Chen",
    title: "Chief Executive Officer",
    bio: "30+ years in textile manufacturing with expertise in international trade and supply chain management.",
    image: "/ceo-victoria-chen-professional.jpg",
    email: "v.chen@luxetextiles.com",
    linkedin: "#",
  },
  {
    id: 2,
    name: "James Richardson",
    title: "Chief Operating Officer",
    bio: "Operations specialist with proven track record in scaling manufacturing facilities across Asia and Europe.",
    image: "/coo-james-richardson-professional.jpg",
    email: "j.richardson@luxetextiles.com",
    linkedin: "#",
  },
  {
    id: 3,
    name: "Dr. Priya Sharma",
    title: "Chief Technology Officer",
    bio: "PhD in Textile Engineering. Leading innovation in sustainable manufacturing and automation technologies.",
    image: "/cto-priya-sharma-professional.jpg",
    email: "p.sharma@luxetextiles.com",
    linkedin: "#",
  },
  {
    id: 4,
    name: "Michael Torres",
    title: "Chief Financial Officer",
    bio: "Financial strategist with 25 years of experience in international business and investment management.",
    image: "/cfo-michael-torres-professional.jpg",
    email: "m.torres@luxetextiles.com",
    linkedin: "#",
  },
  {
    id: 5,
    name: "Sarah Anderson",
    title: "VP of Sales & Business Development",
    bio: "Relationship builder with extensive network across global textile markets and key industry players.",
    image: "/vp-sales-sarah-anderson-professional.jpg",
    email: "s.anderson@luxetextiles.com",
    linkedin: "#",
  },
  {
    id: 6,
    name: "David Kim",
    title: "VP of Quality & Sustainability",
    bio: "Sustainability advocate committed to eco-friendly manufacturing and industry-leading quality standards.",
    image: "/vp-quality-david-kim-professional.jpg",
    email: "d.kim@luxetextiles.com",
    linkedin: "#",
  },
]

export default function BoardPage() {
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
            <h1 className="text-5xl md:text-7xl font-bold mb-4">Board of Directors</h1>
            <p className="text-lg opacity-90 max-w-2xl">
              Meet the visionary leaders guiding Luxe Textiles toward global excellence and innovation
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-transparent via-purple-50/20 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            {boardMembers.map((member) => (
              <motion.div
                key={member.id}
                variants={itemVariants}
                className="group glass-card rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                {/* Image Container */}
                <div className="relative overflow-hidden bg-gradient-to-br from-purple-200 to-blue-200 aspect-square">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Contact Icons on Hover */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
                    <a
                      href={`mailto:${member.email}`}
                      className="flex-1 flex items-center justify-center gap-2 bg-white/90 text-purple-600 px-4 py-3 rounded-lg text-sm font-semibold hover:bg-white transition-colors backdrop-blur-sm"
                    >
                      <Mail size={18} />
                      <span className="hidden sm:inline">Email</span>
                    </a>
                    <a
                      href={member.linkedin}
                      className="flex-1 flex items-center justify-center gap-2 bg-white/90 text-purple-600 px-4 py-3 rounded-lg text-sm font-semibold hover:bg-white transition-colors backdrop-blur-sm"
                    >
                      <Linkedin size={18} />
                      <span className="hidden sm:inline">LinkedIn</span>
                    </a>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-2">{member.name}</h3>
                  <p className="text-sm font-semibold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent mb-4">
                    {member.title}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                </div>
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
            <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-4">Our Leadership Philosophy</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Guided by principles of integrity, innovation, and excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Integrity",
                description: "We conduct business with unwavering ethical standards and transparency in all dealings",
                icon: "🤝",
              },
              {
                title: "Innovation",
                description: "We continuously invest in technology and talent to lead industry transformation",
                icon: "⚡",
              },
              {
                title: "Excellence",
                description: "We maintain the highest standards in quality, service, and customer satisfaction",
                icon: "🏆",
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="p-8 glass-card rounded-2xl"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-2xl font-bold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
