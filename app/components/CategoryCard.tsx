import Link from 'next/link';
import { 
  Home, Palette, Utensils, Flower2, Sparkles, 
  UtensilsCrossed, Bed, Sofa, Bath, Building, 
  LucideIcon
} from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Category } from '../data/mockData';
// import type { Category } from '../data/mockData';

interface CategoryCardProps {
  id: string;
  name: string;
  icon: string;
  count: number;
  category: Category;
}

const iconMap: Record<string, LucideIcon> = {
  home: Home,
  palette: Palette,
  utensils: Utensils,
  flower: Flower2,
  sparkles: Sparkles,
  utensilsCrossed: UtensilsCrossed,
  bed: Bed,
  sofa: Sofa,
  bath: Bath,
  building: Building,
};

export function CategoryCard({ id, name, icon, count }: CategoryCardProps) {
  const Icon = iconMap[icon] || Home;

  return (
    <Link href={`/listings?category=${id}`}>
      <Card className="transition-all hover:shadow-lg hover:-translate-y-1 cursor-pointer">
        <CardContent className="flex flex-col items-center gap-3 p-6">
          <div className="rounded-full bg-blue-100 p-4">
            <Icon className="h-8 w-8 text-blue-600" />
          </div>
          <div className="text-center">
            <h3 className="font-semibold">{name}</h3>
            <p className="text-sm text-gray-500">{count} annonces</p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}