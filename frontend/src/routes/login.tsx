import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { useState } from 'react'
import { Lock, ArrowLeft } from 'lucide-react'

export const Route = createFileRoute('/login')({
    component: LoginPage,
})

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
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 font-sans">
            <div className="w-full max-w-md">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-black tracking-tight text-slate-900">Eateasy</h1>
                    <p className="text-slate-500 mt-2 font-semibold uppercase tracking-wider text-xs">Portal Access</p>
                </div>

                <Card className="bg-white border-slate-200 shadow-xl shadow-slate-200/50 rounded-3xl overflow-hidden">
                    <CardHeader className="space-y-1 pb-2 text-center pt-8">
                        <CardTitle className="text-2xl font-bold text-slate-900">Welcome Back</CardTitle>
                        <CardDescription className="text-slate-500 font-medium">
                            Please enter your details to sign in
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="p-8">
                        <form onSubmit={handleLogin} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-slate-700 font-bold ml-1">Email Address</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="name@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="h-12 rounded-2xl border-slate-200 bg-slate-50 focus:bg-white shadow-sm"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="password" className="text-slate-700 font-bold ml-1">Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className="h-12 rounded-2xl border-slate-200 bg-slate-50 focus:bg-white shadow-sm"
                                />
                            </div>

                            <Button
                                type="submit"
                                className="w-full h-12 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white shadow-lg flex items-center justify-center gap-2"
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <span className="h-4 w-4 rounded-full border-2 border-white border-t-transparent" />
                                        Checking credentials...
                                    </>
                                ) : (
                                    <>
                                        <Lock className="w-4 h-4" />
                                        <span className="font-bold">Sign In</span>
                                    </>
                                )}
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                <div className="text-center mt-10">
                    <button
                        className="text-slate-400 bg-slate-100 font-bold flex items-center justify-center gap-2 mx-auto px-4 py-2 rounded-full"
                        onClick={() => navigate({ to: '/' })}
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Return to Home
                    </button>
                </div>
            </div>
        </div>
    )
}

