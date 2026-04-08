/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';
import Link from 'next/link';
import { Search, TrendingUp, Shield, Clock, Briefcase } from 'lucide-react';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Card, CardContent } from './components/ui/card';
import { CategoryCard } from './components/CategoryCard';
import { ListingCard } from './components/ListingCard';
import { categories, mockListings } from './data/mockData';
import { useAuth } from './contexts/AuthContext';

export default function Home() {
  const featuredListings = mockListings.slice(0, 3);
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-linear-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl">
              Louez et Proposez vos Services
            </h1>
            <p className="text-xl text-blue-100">
              La plateforme complète pour l&apos;immobilier, la décoration, le traiteur, le jardinage et bien plus
            </p>
            
            {/* Search Bar */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto mt-8">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Que recherchez-vous ?"
                  className="pl-10 h-12 text-gray-900 bg-white"
                />
              </div>
              <Button asChild size="lg" className="h-12 w-full sm:w-auto bg-white text-blue-600 hover:bg-gray-100">
                <Link href="/listings">Rechercher</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl mb-8 text-center">Parcourir par Catégorie</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} id={category.id} name={category.name} icon={category.icon} count={category.count} />
          ))}
        </div>
      </section>

      {/* Featured Listings */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl">Annonces en Vedette</h2>
          <Button asChild variant="outline">
            <Link href="/listings">Voir tout</Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredListings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl mb-12 text-center">Pourquoi Choisir LocaServices ?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">Paiement Sécurisé</h3>
                <p className="text-sm text-gray-600">
                  Transactions protégées et sécurisées pour votre tranquillité d&apos;esprit
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">Meilleurs Prix</h3>
                <p className="text-sm text-gray-600">
                  Comparez et trouvez les meilleures offres du marché
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">Support 24/7</h3>
                <p className="text-sm text-gray-600">
                  Une équipe dédiée à votre service à tout moment
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">Professionnels Vérifiés</h3>
                <p className="text-sm text-gray-600">
                  Tous nos prestataires sont vérifiés et qualifiés
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!isAuthenticated && (
        <section className="bg-blue-600 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl mb-4">Prêt à Commencer ?</h2>
            <p className="text-xl text-blue-100 mb-8">
              Rejoignez des milliers d&apos;utilisateurs qui font confiance à LocaServices
            </p>
            <div className="flex gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                <Link href="/Signup">Créer un compte</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <Link href="/listings">Explorer les annonces</Link>
              </Button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
