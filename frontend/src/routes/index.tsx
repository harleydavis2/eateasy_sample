import { createFileRoute, Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { ArrowRight, ShoppingBag, Lock } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

// Animation Variants
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const item = {
  hidden: { y: 30, opacity: 0, scale: 0.95 },
  show: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 50 },
  },
}

const blobVariants = {
  animate: {
    scale: [1, 1.2, 1],
    rotate: [0, 90, 0],
    x: [0, 30, -30, 0],
    y: [0, -50, 50, 0],
    transition: {
      duration: 15,
      repeat: Infinity,
      ease: 'linear',
    },
  },
}

function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col relative overflow-hidden font-sans selection:bg-primary/20">
      {/* Liquid Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          variants={blobVariants}
          animate="animate"
          className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] bg-gradient-to-br from-gray-200/40 to-gray-100/10 dark:from-neutral-800/40 dark:to-neutral-900/10 rounded-full blur-[80px] mix-blend-multiply dark:mix-blend-overlay"
        />
        <motion.div
          variants={blobVariants}
          animate="animate"
          transition={{ duration: 18, repeat: Infinity, ease: 'linear', delay: 2 }}
          className="absolute top-[20%] -right-[10%] w-[40vw] h-[40vw] bg-gradient-to-bl from-gray-300/30 to-transparent dark:from-neutral-700/30 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-overlay"
        />
        <motion.div
          variants={blobVariants}
          animate="animate"
          transition={{ duration: 20, repeat: Infinity, ease: 'linear', delay: 5 }}
          className="absolute -bottom-[10%] left-[20%] w-[60vw] h-[60vw] bg-gradient-to-t from-gray-100/50 to-transparent dark:from-neutral-800/20 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-overlay"
        />
      </div>

      {/* Glass Overlay Grid (Subtle Texture) */}
      <div className="absolute inset-0 z-[1] bg-[url('/noise.png')] opacity-[0.03] pointer-events-none mix-blend-overlay"></div>

      <main className="flex-1 container mx-auto px-6 py-20 flex flex-col items-center justify-center relative z-10">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-center space-y-8 max-w-4xl mb-20"
        >
          <div className="relative inline-block group">
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/60 drop-shadow-sm">
              Eateasy
            </h1>
            {/* Text Glow Effect */}
            <div className="absolute inset-0 blur-2xl bg-gradient-to-r from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 rounded-full pointer-events-none" />
          </div>

          <p className="text-2xl md:text-3xl font-light text-muted-foreground/80 max-w-2xl mx-auto leading-relaxed backdrop-blur-sm">
            Experience the fluid future of food court dining.
          </p>
        </motion.div>

        {/* Glass Cards Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl perspective-1000"
        >
          <GlassCard
            href="/ordering"
            icon={<ShoppingBag className="w-8 h-8" />}
            title="Customer Access"
            description="Start ordering food from your favorite kitchens."
            color="group-hover:text-blue-500"
            bgGradient="group-hover:from-blue-500/10 group-hover:to-transparent"
          />
          <GlassCard
            href="/login"
            icon={<Lock className="w-8 h-8" />}
            title="Staff Login"
            description="Access for Kitchen Staff, Mall Admin, and Platform Admin."
            color="group-hover:text-purple-500"
            bgGradient="group-hover:from-purple-500/10 group-hover:to-transparent"
          />
        </motion.div>
      </main>

      <footer className="py-8 text-center text-sm font-medium text-muted-foreground/60 relative z-10 backdrop-blur-md border-t border-white/5 bg-white/5">
        <p>&copy; {new Date().getFullYear()} Eateasy. All rights reserved.</p>
      </footer>
    </div>
  )
}

function GlassCard({
  href,
  icon,
  title,
  description,
  color,
  bgGradient,
}: {
  href: string
  icon: React.ReactNode
  title: string
  description: string
  color: string
  bgGradient: string
}) {
  return (
    <motion.div variants={item} whileHover={{ y: -10, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
      <Link to={href} className="group block h-full relative">
        {/* Reflective Glow behind card */}
        <div
          className={`absolute inset-0 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-tr from-primary/10 to-transparent ${bgGradient}`}
        />

        <div className="h-full relative overflow-hidden rounded-3xl border border-white/20 dark:border-white/10 bg-white/10 dark:bg-black/10 backdrop-blur-xl shadow-xl transition-all duration-500 group-hover:shadow-2xl group-hover:border-white/40 group-hover:bg-white/20">
          {/* Inner Light Reflection */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-50 pointer-events-none" />

          <div className="p-8 flex flex-col items-center text-center h-full relative z-10">
            <div
              className={`p-4 rounded-2xl bg-white/20 dark:bg-white/5 backdrop-blur-md mb-6 transition-colors duration-500 ${color} shadow-inner ring-1 ring-white/10`}
            >
              {icon}
            </div>

            <h3 className="text-2xl font-bold tracking-tight mb-3 opacity-90 group-hover:opacity-100 transition-opacity">
              {title}
            </h3>
            <p className="text-base text-muted-foreground/90 font-medium leading-relaxed mb-8 flex-1">
              {description}
            </p>

            <div className="flex items-center text-sm font-bold uppercase tracking-widest opacity-60 group-hover:opacity-100 transition-all group-hover:translate-y-1">
              <span className={color}>Proceed</span>
              <ArrowRight className={`ml-2 w-4 h-4 ${color}`} />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
