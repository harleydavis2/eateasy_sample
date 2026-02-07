import { useQuery } from '@tanstack/react-query'
import { createFileRoute, Link } from '@tanstack/react-router'
import { Image } from '@unpic/react'
import {
  ChefHat,
  ChevronRightIcon,
  Clock,
  InfoIcon,
  MapPin,
  Search,
  TrendingUp,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { fetchKitchens } from '@/lib/api'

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
        <div className="flex flex-col items-center justify-center min-h-100 space-y-4">
          <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center">
            <InfoIcon className="size-8" />
          </div>
          <div className="text-center">
            <h3 className="text-lg font-semibold">Unable to Load Kitchens</h3>
            <p className="text-muted-foreground">
              Please try again or contact support.
            </p>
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
    cuisine: [
      'Italian',
      'American',
      'Japanese',
      'Mexican',
      'Chinese',
      'Indian',
    ][index % 6],
    specialOffer: index % 3 === 0 ? '20% OFF' : null,
    isPopular: index % 4 === 0,
    distance: `${(0.1 + Math.random() * 0.5).toFixed(1)} km`,
  }))

  const popularKitchens = enhancedKitchens?.filter((k) => k.isPopular) ?? []
  const allKitchens = enhancedKitchens ?? []

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <div>
          <h1 className="text-4xl font-bold text-foreground">
            Choose Your Kitchen
          </h1>
          <p className="text-muted-foreground mt-2 flex items-center gap-2">
            <MapPin className="size-4" />
            Food Court A - Ground Floor, West Wing
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            placeholder="Search for kitchens, cuisines, or dishes..."
            className="pl-12"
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
function KitchenCard({
  kitchen,
  isPopular = false,
}: {
  kitchen: any
  isPopular?: boolean
}) {
  return (
    <Link
      to="/ordering/kitchen/$kitchenId"
      params={{ kitchenId: kitchen.id }}
      className="block group"
    >
      <Card className="h-full overflow-hidden border-border pt-0">
        {/* Image/Icon Section */}
        <div className="relative aspect-3/2 overflow-hidden">
          <Image src="https://placehold.co/600x400" layout="fullWidth" />
          {/* Special Offer */}
          {kitchen.specialOffer && (
            <div className="absolute top-4 left-4">
              <Badge className="bg-yellow-400 text-black">
                {kitchen.specialOffer}
              </Badge>
            </div>
          )}

          {/* Popular Badge */}
          {isPopular && (
            <div className="absolute bottom-4 left-4">
              <Badge className="bg-orange-600 gap-1">
                <TrendingUp className="size-3" />
                Trending
              </Badge>
            </div>
          )}
        </div>

        {/* Content Section */}
        <CardHeader className="space-y-3">
          <div>
            <CardTitle className="text-xl">{kitchen.name}</CardTitle>
            <CardDescription className="flex items-center gap-1 mt-1">
              <Badge variant="secondary" className="text-xs">
                {kitchen.cuisine}
              </Badge>
            </CardDescription>
          </div>

          {/* Stats Row */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-1 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{kitchen.prepTime}</span>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <Button className="w-full gap-2" variant="outline">
            View Menu
            <ChevronRightIcon className="size-4" />
          </Button>
        </CardContent>
      </Card>
    </Link>
  )
}
