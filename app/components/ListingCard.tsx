'use client';

import Link from 'next/link';
import { MapPin, Star, Heart } from 'lucide-react';
import { Card, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Listing } from '../data/mockData';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useFavorites } from '../hooks/useFavorites';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

interface ListingCardProps {
  listing: Listing;
}

export function ListingCard({ listing }: ListingCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const isLiked = isFavorite(listing.id);

  const priceLabel = {
    hour: '/heure',
    day: '/jour',
    month: '/mois',
    service: '/prestation',
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleFavorite(listing.id);
    toast.success(
      isLiked ? 'Retiré des favoris' : 'Ajouté aux favoris',
      { duration: 2000 }
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="overflow-hidden transition-all hover:shadow-lg">
        <Link href={`/detaile/${listing.id}`}>
          <div className="relative h-48 overflow-hidden">
            <ImageWithFallback
              src={listing.images[0]}
              alt={listing.title}
              className="h-full w-full object-cover transition-transform hover:scale-105"
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-2 bg-white/80 hover:bg-white"
              onClick={handleFavoriteClick}
            >
              <Heart className={`h-4 w-4 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
            </Button>
            {listing.available && (
              <Badge className="absolute left-2 top-2 bg-green-500">
                Disponible
              </Badge>
            )}
          </div>
        </Link>
      
        <CardContent className="p-4">
          <Link href={`/listing/${listing.id}`}>
            <div className="space-y-2">
              <h3 className="font-semibold line-clamp-1">{listing.title}</h3>
              <div className="flex items-center gap-1 text-sm text-gray-600">
                <MapPin className="h-3 w-3" />
                <span className="line-clamp-1">{listing.location.city}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{listing.owner.rating}</span>
                </div>
                <span className="text-sm text-gray-500">
                  ({listing.owner.reviewCount} avis)
                </span>
              </div>
            </div>
          </Link>
        </CardContent>
      
        <CardFooter className="flex items-center justify-between border-t p-4">
          <div>
            <span className="text-xl font-bold text-blue-600">{listing.price}€</span>
            <span className="text-sm text-gray-600">{priceLabel[listing.priceType]}</span>
          </div>
          <Link href={`/detaile/${listing.id}`}>
            <Button size="sm">Voir détails</Button>
          </Link>
        </CardFooter>
      </Card>
    </motion.div>
  );
}