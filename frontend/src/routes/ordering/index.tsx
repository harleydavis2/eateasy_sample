import { createFileRoute, Link } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { fetchKitchens } from '../../lib/api'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card'
import { Skeleton } from '../../components/ui/skeleton'
import { Badge } from '../../components/ui/badge'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import {
    Search,
    Clock,
    Star,
    TrendingUp,
    ChefHat,
    MapPin,
} from 'lucide-react'

export const Route = createFileRoute('/ordering/')({
    component: OrderingPage,
})

function OrderingPage() {
    // Hardcoded foodCourtId for demo, in reality waiting for QR scan or query param
    const foodCourtId = 'fc1'

    const {
        data: kitchens,
        isLoading,
        error,
    } = useQuery({
        queryKey: ['kitchens', foodCourtId],
        queryFn: () => fetchKitchens(foodCourtId),
    })

    if (isLoading) {
        return (
            <div className="container mx-auto px-4 py-8 space-y-6">
                <div className="space-y-2">
                    <Skeleton className="h-10 w-64" />
                    <Skeleton className="h-6 w-96" />
                </div>
                <Skeleton className="h-12 w-full" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <Skeleton key={i} className="h-80 w-full rounded-xl" />
                    ))}
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
                    <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center">
                        <svg
                            className="w-8 h-8 text-destructive"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                        </svg>
                    </div>
                    <div className="text-center">
                        <h3 className="text-lg font-semibold">Unable to Load Kitchens</h3>
                        <p className="text-muted-foreground">Please try again or contact support.</p>
                    </div>
                    <Button onClick={() => window.location.reload()}>Retry</Button>
                </div>
            </div>
        )
    }

    // Mock data for demo - in production, this would come from the API
    const enhancedKitchens = kitchens?.map((kitchen, index) => ({
        ...kitchen,
        rating: (4.0 + Math.random() * 1).toFixed(1),
        reviewCount: Math.floor(50 + Math.random() * 200),
        prepTime: `${10 + Math.floor(Math.random() * 20)}-${15 + Math.floor(Math.random() * 25)} min`,
        cuisine: ['Italian', 'American', 'Japanese', 'Mexican', 'Chinese', 'Indian'][index % 6],
        specialOffer: index % 3 === 0 ? '20% OFF' : null,
        isPopular: index % 4 === 0,
        distance: `${(0.1 + Math.random() * 0.5).toFixed(1)} km`,
    }))

    const popularKitchens = enhancedKitchens?.filter((k) => k.isPopular) || []
    const allKitchens = enhancedKitchens || []

    return (
        <div className="container mx-auto px-4 py-8 space-y-8">
            {/* Header */}
            <div className="space-y-4">
                <div>
                    <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                        Choose Your Kitchen
                    </h1>
                    <p className="text-muted-foreground mt-2 flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        Food Court A - Ground Floor, West Wing
                    </p>
                </div>

                {/* Search Bar */}
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                        placeholder="Search for kitchens, cuisines, or dishes..."
                        className="pl-12 h-14 text-lg border-2 focus:border-primary"
                    />
                </div>
            </div>

            {/* Popular Kitchens */}
            {popularKitchens.length > 0 && (
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <h2 className="text-2xl font-bold">Popular Right Now</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {popularKitchens.map((kitchen) => (
                            <KitchenCard key={kitchen.id} kitchen={kitchen} isPopular />
                        ))}
                    </div>
                </div>
            )}

            {/* All Kitchens */}
            <div className="space-y-4">
                <div className="flex items-center gap-2">
                    <ChefHat className="h-5 w-5 text-primary" />
                    <h2 className="text-2xl font-bold">All Kitchens</h2>
                    <Badge variant="secondary" className="ml-2">
                        {allKitchens.length} Available
                    </Badge>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {allKitchens.map((kitchen) => (
                        <KitchenCard key={kitchen.id} kitchen={kitchen} />
                    ))}
                </div>
            </div>
        </div>
    )
}

// Kitchen Card Component
function KitchenCard({ kitchen, isPopular = false }: { kitchen: any; isPopular?: boolean }) {
    return (
        <Link to="/ordering/kitchen/$kitchenId" params={{ kitchenId: kitchen.id }} className="block group">
            <Card className="h-full overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1 border-2 hover:border-primary">
                {/* Image/Icon Section */}
                <div className="relative h-48 bg-gradient-to-br from-primary/20 via-primary/10 to-secondary/20 overflow-hidden">
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-10">
                        <svg className="w-full h-full" viewBox="0 0 100 100">
                            <pattern id={`grid-${kitchen.id}`} width="10" height="10" patternUnits="userSpaceOnUse">
                                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
                            </pattern>
                            <rect width="100" height="100" fill={`url(#grid-${kitchen.id})`} />
                        </svg>
                    </div>

                    {/* Kitchen Icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-24 h-24 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                            <ChefHat className="w-12 h-12 text-primary" />
                        </div>
                    </div>

                    {/* Status Badge */}
                    <div className="absolute top-4 right-4">
                        {kitchen.isOpen ? (
                            <Badge className="bg-green-600 shadow-lg">
                                <div className="w-2 h-2 rounded-full bg-white mr-1 animate-pulse" />
                                Open Now
                            </Badge>
                        ) : (
                            <Badge variant="destructive" className="shadow-lg">
                                Closed
                            </Badge>
                        )}
                    </div>

                    {/* Special Offer */}
                    {kitchen.specialOffer && (
                        <div className="absolute top-4 left-4">
                            <Badge className="bg-yellow-500 text-black shadow-lg font-bold">
                                {kitchen.specialOffer}
                            </Badge>
                        </div>
                    )}

                    {/* Popular Badge */}
                    {isPopular && (
                        <div className="absolute bottom-4 left-4">
                            <Badge className="bg-orange-600 shadow-lg">
                                <TrendingUp className="w-3 h-3 mr-1" />
                                Trending
                            </Badge>
                        </div>
                    )}
                </div>

                {/* Content Section */}
                <CardHeader className="space-y-3">
                    <div>
                        <CardTitle className="text-xl group-hover:text-primary transition-colors">
                            {kitchen.name}
                        </CardTitle>
                        <CardDescription className="flex items-center gap-1 mt-1">
                            <Badge variant="outline" className="text-xs">
                                {kitchen.cuisine}
                            </Badge>
                        </CardDescription>
                    </div>

                    {/* Stats Row */}
                    <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-1 text-yellow-600">
                            <Star className="w-4 h-4 fill-current" />
                            <span className="font-semibold">{kitchen.rating}</span>
                            <span className="text-muted-foreground">({kitchen.reviewCount})</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            <span>{kitchen.prepTime}</span>
                        </div>
                    </div>
                </CardHeader>

                <CardContent>
                    <Button
                        className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                        variant="outline"
                    >
                        View Menu
                        <svg
                            className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </Button>
                </CardContent>
            </Card>
        </Link>
    )
}
