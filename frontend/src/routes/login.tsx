import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { useState } from 'react'
import { Lock, ArrowLeft, ChevronDown, Check } from 'lucide-react'

export const Route = createFileRoute('/login')({
    component: LoginPage,
})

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

const roles = [
    { value: 'kitchen', label: 'Kitchen Staff' },
    { value: 'admin', label: 'Mall Admin' },
    { value: 'superadmin', label: 'Platform Admin' },
]

function LoginPage() {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [role, setRole] = useState('kitchen')
    const [loading, setLoading] = useState(false)
    const [isDropdownOpen, setIsDropdownOpen] = useState(false)

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        // Simulate API call delay
        setTimeout(() => {
            setLoading(false)
            // Mock Redirection Logic
            switch (role) {
                case 'kitchen':
                    navigate({ to: '/k' })
                    break
                case 'admin':
                    navigate({ to: '/a' })
                    break
                case 'superadmin':
                    navigate({ to: '/s' })
                    break
                default:
                    navigate({ to: '/' })
            }
        }, 1000)
    }

    const selectedRoleLabel = roles.find((r) => r.value === role)?.label

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 relative overflow-hidden font-sans">

            {/* Liquid Background Elements */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <motion.div
                    variants={blobVariants}
                    animate="animate"
                    className="absolute -top-[10%] -left-[10%] w-[60vw] h-[60vw] bg-gradient-to-br from-blue-200/40 to-purple-200/40 rounded-full blur-[80px]"
                />
                <motion.div
                    variants={blobVariants}
                    animate="animate"
                    transition={{ duration: 18, repeat: Infinity, ease: 'linear', delay: 2 }}
                    className="absolute top-[20%] -right-[10%] w-[50vw] h-[50vw] bg-gradient-to-bl from-emerald-200/40 to-teal-200/40 rounded-full blur-[100px]"
                />
                <motion.div
                    variants={blobVariants}
                    animate="animate"
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear', delay: 5 }}
                    className="absolute -bottom-[10%] left-[20%] w-[60vw] h-[60vw] bg-gradient-to-t from-orange-200/40 to-pink-200/40 rounded-full blur-[120px]"
                />
            </div>

            {/* Glass Overlay Grid (Subtle Texture) */}
            <div className="absolute inset-0 z-[1] bg-[url('/noise.png')] opacity-[0.03] pointer-events-none mix-blend-overlay"></div>

            {/* Main Content */}
            <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="w-full max-w-md z-10"
            >
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 drop-shadow-sm">Eateasy</h1>
                    <p className="text-gray-600 mt-2 font-medium">Portal Access</p>
                </div>

                {/* Glassmorphic Card */}
                <div className="relative group">
                    {/* Glow Effect behind card */}
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-500/30 to-blue-500/30 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-1000"></div>

                    <Card className="relative bg-white/60 backdrop-blur-xl border-white/50 shadow-2xl rounded-2xl overflow-visible ring-1 ring-white/50">
                        <CardHeader className="space-y-1 pb-2 text-center">
                            <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
                            <CardDescription className="text-gray-500">
                                Authenticate to continue
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="pt-6 overflow-visible">
                            <form onSubmit={handleLogin} className="space-y-5">

                                {/* Custom Liquid Glass Dropdown */}
                                <div className="space-y-2 relative z-50">
                                    <Label htmlFor="role" className="text-gray-700 font-semibold">User Role</Label>
                                    <div className="relative">
                                        <button
                                            type="button"
                                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                            className="flex items-center justify-between w-full h-11 rounded-xl border border-gray-200/50 bg-white/50 backdrop-blur-md px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500/50 disabled:cursor-not-allowed disabled:opacity-50 hover:bg-white/80 transition-categories shadow-sm text-left"
                                        >
                                            <span className="truncate font-medium">{selectedRoleLabel}</span>
                                            <ChevronDown
                                                className={`h-4 w-4 text-gray-500 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`}
                                            />
                                        </button>

                                        <AnimatePresence>
                                            {isDropdownOpen && (
                                                <>
                                                    <div className="fixed inset-0 z-40" onClick={() => setIsDropdownOpen(false)} />
                                                    <motion.div
                                                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                                        transition={{ duration: 0.2 }}
                                                        className="absolute top-full left-0 w-full mt-2 z-50 overflow-hidden rounded-xl border border-white/60 bg-white/70 backdrop-blur-xl shadow-2xl ring-1 ring-black/5"
                                                    >
                                                        <div className="p-1 space-y-1">
                                                            {roles.map((r) => (
                                                                <button
                                                                    key={r.value}
                                                                    type="button"
                                                                    onClick={() => {
                                                                        setRole(r.value)
                                                                        setIsDropdownOpen(false)
                                                                    }}
                                                                    className={`w-full relative flex items-center justify-between px-3 py-2.5 text-sm rounded-lg transition-all duration-200 group ${role === r.value
                                                                            ? 'bg-blue-500/10 text-blue-700 font-semibold'
                                                                            : 'text-gray-700 hover:bg-white/60 hover:text-gray-900'
                                                                        }`}
                                                                >
                                                                    <span>{r.label}</span>
                                                                    {role === r.value && (
                                                                        <motion.div
                                                                            layoutId="checked"
                                                                            initial={{ scale: 0 }}
                                                                            animate={{ scale: 1 }}
                                                                            className="text-blue-600"
                                                                        >
                                                                            <Check className="h-4 w-4" />
                                                                        </motion.div>
                                                                    )}
                                                                    {/* Hover glow effect for items */}
                                                                    <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-white/40 to-transparent opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity" />
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </motion.div>
                                                </>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </div>

                                <div className="space-y-2 relative z-0">
                                    <Label htmlFor="email" className="text-gray-700 font-semibold">Email Address</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="name@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        className="h-11 rounded-xl bg-white/50 border-gray-200/50 shadow-sm focus:bg-white/80 transition-all hover:bg-white/80 backdrop-blur-md"
                                    />
                                </div>

                                <div className="space-y-2 relative z-0">
                                    <Label htmlFor="password" className="text-gray-700 font-semibold">Password</Label>
                                    <Input
                                        id="password"
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        className="h-11 rounded-xl bg-white/50 border-gray-200/50 shadow-sm focus:bg-white/80 transition-all hover:bg-white/80 backdrop-blur-md"
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full h-11 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-500/20 transition-all duration-300 transform hover:scale-[1.02] relative z-0"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <span className="flex items-center gap-2">
                                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                                            Verifying...
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-2 font-medium">
                                            <Lock className="w-4 h-4" />
                                            Access Dashboard
                                        </span>
                                    )}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>

                <div className="text-center mt-8">
                    <Button
                        variant="ghost"
                        className="text-gray-500 hover:text-gray-900 gap-2 hover:bg-white/20 transition-colors rounded-full px-4"
                        onClick={() => navigate({ to: '/' })}
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Return to Home
                    </Button>
                </div>
            </motion.div>
        </div>
    )
}
