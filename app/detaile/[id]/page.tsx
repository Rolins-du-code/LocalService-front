"use client";
import { useParams} from 'next/navigation';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { MapPin, Star, Calendar, Shield, MessageSquare, Heart, Share2, ChevronLeft } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Badge } from '../../components/ui/badge';
import { Separator } from '../../components/ui/separator';
import { MapView } from '../../components/MapView';
import { ReviewsSection } from '../../components/ReviewsSection';
import { mockListings } from '../../data/mockData';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { useFavorites } from '../../hooks/useFavorites';
import { toast } from 'sonner';
import { motion } from 'motion/react';

export default function ListingDetail() {
  const { id } = useParams();
  const router = useRouter();
  const { isFavorite, toggleFavorite } = useFavorites();
  const listing = mockListings.find(l => l.id === id);

  if (!listing) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl mb-4">Annonce non trouvée</h2>
          <Link href="/listings">
            <Button>Retour aux annonces</Button>
          </Link>
        </div>
      </div>
    );
  }

  const isLiked = isFavorite(listing.id);

  const priceLabel = {
    hour: '/heure',
    day: '/jour',
    month: '/mois',
    service: '/prestation',
  };

  const handleContactOwner = () => {
    router.push(`/chat?openConversation=${listing.owner.id}`);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: listing.title,
        text: listing.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Lien copié dans le presse-papier');
    }
  };

  const handleFavoriteClick = () => {
    toggleFavorite(listing.id);
    toast.success(
      isLiked ? 'Retiré des favoris' : 'Ajouté aux favoris',
      { duration: 2000 }
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen bg-gray-50"
    >
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="mb-6 gap-2"
        >
          <ChevronLeft className="h-4 w-4" />
          Retour
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <div className="rounded-lg overflow-hidden">
              <ImageWithFallback
                src={listing.images[0]}
                alt={listing.title}
                className="w-full h-100 object-cover"
              />
            </div>

            {/* Title and Actions */}
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex-1">
                  <h1 className="text-3xl mb-2">{listing.title}</h1>
                  <div className="flex items-center gap-4 text-gray-600">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span>{listing.location.address}, {listing.location.city}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" onClick={handleShare}>
                    <Share2 className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" onClick={handleFavoriteClick}>
                    <Heart className={`h-4 w-4 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
                  </Button>
                </div>
              </div>
              
              {listing.available && (
                <Badge className="bg-green-500">Disponible</Badge>
              )}
            </div>

            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">{listing.description}</p>
              </CardContent>
            </Card>

            {/* Features */}
            <Card>
              <CardHeader>
                <CardTitle>Caractéristiques</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {listing.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-blue-600" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Map */}
            <Card>
              <CardHeader>
                <CardTitle>Localisation</CardTitle>
              </CardHeader>
              <CardContent>
                <MapView
                  center={listing.location.coordinates}
                  markers={[
                    {
                      position: listing.location.coordinates,
                      title: listing.title,
                      price: `${listing.price}€${priceLabel[listing.priceType]}`,
                    },
                  ]}
                  className="h-75"
                />
                <p className="mt-4 text-gray-600">
                  {listing.location.address}, {listing.location.city}
                </p>
              </CardContent>
            </Card>

            {/* Owner Profile */}
            <Card>
              <CardHeader>
                <CardTitle>À propos du propriétaire</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={listing.owner.avatar} alt={listing.owner.name} />
                    <AvatarFallback>{listing.owner.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{listing.owner.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span>{listing.owner.rating}</span>
                      </div>
                      <span>•</span>
                      <span>{listing.owner.reviewCount} avis</span>
                    </div>
                  </div>
                  <Link href={`/profile/${listing.owner.id}`}>
                    <Button variant="outline">Voir le profil</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Reviews Section */}
            <Card>
              <CardHeader>
                <CardTitle>Avis et évaluations</CardTitle>
              </CardHeader>
              <CardContent>
                <ReviewsSection
                  reviews={[]}
                  averageRating={listing.owner.rating}
                  totalReviews={listing.owner.reviewCount}
                />
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Booking Card */}
              <Card>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-3xl font-bold text-blue-600">
                        {listing.price}€
                      </span>
                      <span className="text-gray-600">{priceLabel[listing.priceType]}</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <Button 
                      className="w-full gap-2" 
                      size="lg"
                      onClick={() => router.push(`/payment/${listing.id}`)}
                    >
                      <Calendar className="h-4 w-4" />
                      Réserver maintenant
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full gap-2"
                      size="lg"
                      onClick={handleContactOwner}
                    >
                      <MessageSquare className="h-4 w-4" />
                      Contacter
                    </Button>
                  </div>

                  <Separator />

                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-green-600" />
                      <span>Paiement sécurisé</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 text-blue-600" />
                      <span>Chat en direct</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Safety Tips */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Conseils de sécurité</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-gray-600 space-y-2">
                  <p>• Communiquez via notre plateforme</p>
                  <p>• Ne payez jamais en dehors de LocaServices</p>
                  <p>• Vérifiez toujours les avis</p>
                  <p>• Visitez avant de louer si possible</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}