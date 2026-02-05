import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { useState } from 'react'
import { Lock, ArrowLeft } from 'lucide-react'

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

function LoginPage() {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        // Simulate API call delay
        setTimeout(() => {
            setLoading(false)

            // Mock Role Determination based on Email
            const emailLower = email.toLowerCase()

            if (emailLower.includes('super')) {
                // Platform Admin
                navigate({ to: '/s' })
            } else if (emailLower.includes('admin')) {
                // Mall Admin
                navigate({ to: '/a' })
            } else if (emailLower.includes('kitchen')) {
                // Kitchen Staff
                navigate({ to: '/k' })
            } else {
                // Default User / Customer
                navigate({ to: '/ordering' })
            }
        }, 800)
    }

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
                                Enter your credentials to continue
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="pt-6 overflow-visible">
                            <form onSubmit={handleLogin} className="space-y-5">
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
                                            Signing in...
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-2 font-medium">
                                            <Lock className="w-4 h-4" />
                                            Sign In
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
