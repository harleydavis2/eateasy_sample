import { cn } from '@/lib/utils'
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, Lock, ShoppingBag } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 text-slate-900 flex flex-col relative overflow-hidden font-sans selection:bg-blue-100">
      <main className="flex-1 container mx-auto px-6 py-20 flex flex-col items-center justify-center relative z-10">
        {/* Hero Section */}
        <div className="text-center space-y-8 max-w-4xl mb-20">
          <h1 className="text-6xl md:text-8xl font-black tracking-tight text-slate-900">
            Eateasy
          </h1>
          <p className="text-2xl md:text-3xl font-medium text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Simple, efficient food court dining.
          </p>
        </div>

        {/* Action Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
          <ActionCard
            href="/ordering"
            icon={<ShoppingBag className="w-8 h-8" />}
            title="Customer Access"
            description="Start ordering food from your favorite kitchens."
            color="text-blue-600"
            hoverBg="bg-blue-50"
          />
          <ActionCard
            href="/login"
            icon={<Lock className="w-8 h-8" />}
            title="Staff Login"
            description="Access for Kitchen Staff, Mall Admin, and Platform Admin."
            color="text-indigo-600"
            hoverBg="bg-indigo-50"
          />
        </div>
      </main>

      <footer className="py-8 text-center text-sm font-semibold text-slate-400 border-t border-slate-200 bg-white">
        <p>&copy; {new Date().getFullYear()} Eateasy. All rights reserved.</p>
      </footer>
    </div>
  )
}

function ActionCard({
  href,
  icon,
  title,
  description,
  color,
  hoverBg,
}: {
  href: string
  icon: React.ReactNode
  title: string
  description: string
  color: string
  hoverBg: string
}) {
  return (
    <Link
      to={href}
      className={cn(
        'group block h-full p-8 rounded-3xl border border-slate-200 bg-white shadow-sm',
        hoverBg,
        'flex flex-col items-center text-center',
      )}
    >
      <div className={cn('p-4 rounded-2xl bg-slate-50 mb-6', color)}>
        {icon}
      </div>

      <h3 className="text-2xl font-bold tracking-tight mb-3 text-slate-900">
        {title}
      </h3>
      <p className="text-slate-500 font-medium leading-relaxed mb-8 flex-1">
        {description}
      </p>

      <div className="flex items-center text-sm font-bold uppercase tracking-widest text-slate-900">
        <span>Proceed</span>
        <ArrowRight className="ml-2 w-4 h-4 opacity-100" />
      </div>
    </Link>
  )
}
