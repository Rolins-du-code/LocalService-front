/* eslint-disable @next/next/no-img-element */
import  Link  from 'next/link';
import { Search, TrendingUp, Shield, Clock, Briefcase } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { CategoryCard } from '../components/CategoryCard';
import { ListingCard } from '../components/ListingCard';
import { categories, mockListings } from '../data/mockData';
import { useAuth } from '../contexts/AuthContext';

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
                  className="pl-10 h-12 text-white "
                />
              </div>
              <Link href="/listings">
                <Button size="lg" className="h-12 w-full sm:w-auto bg-white text-blue-600 hover:bg-gray-100">
                  Rechercher
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl mb-8 text-center">Parcourir par Catégorie</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category) => (
            <CategoryCard category={category} key={category.id} id={''} name={'les differents service'} icon={''} count={12} />
          ))}
        </div>
      </section>

      {/* Featured Listings */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl">Annonces à la Une</h2>
          <Link href="/listings">
            <Button variant="outline">Voir tout</Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredListings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl mb-12 text-center">Pourquoi LocaServices ?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="inline-flex rounded-full bg-blue-100 p-4">
                <Shield className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold">Paiement Sécurisé</h3>
              <p className="text-gray-600">
                Transactions protégées et système de paiement sécurisé pour votre tranquillité
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="inline-flex rounded-full bg-blue-100 p-4">
                <TrendingUp className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold">Géolocalisation</h3>
              <p className="text-gray-600">
                Trouvez les services et biens disponibles près de chez vous facilement
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="inline-flex rounded-full bg-blue-100 p-4">
                <Clock className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold">Chat en Direct</h3>
              <p className="text-gray-600">
                Communiquez instantanément avec les propriétaires et prestataires
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-linear-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="container mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl">Prêt à commencer ?</h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Rejoignez des milliers d&apos;utilisateurs qui font confiance à LocaServices
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/listings">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                Parcourir les annonces
              </Button>
            </Link>
            {!isAuthenticated && (
              <Link href="/signup">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Créer un compte
                </Button>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Become a Provider Section */}
      {(!isAuthenticated || user?.userType === 'client') && (
        <section className="container mx-auto px-4 py-12">
          <Card className="bg-linear-to-r from-purple-50 to-blue-50 border-none">
            <CardContent className="p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <div className="inline-flex rounded-full bg-purple-100 p-3">
                    <Briefcase className="h-8 w-8 text-purple-600" />
                  </div>
                  <h2 className="text-3xl">Devenez Prestataire</h2>
                  <p className="text-gray-700 text-lg">
                    Vous proposez des services ? Rejoignez notre plateforme et développez votre activité !
                  </p>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>Accédez à un dashboard complet pour gérer vos annonces</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>Suivez vos réservations et revenus en temps réel</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>Communiquez facilement avec vos clients</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>Développez votre visibilité et votre chiffre d&apos;affaires</span>
                    </li>
                  </ul>
                  <div className="pt-4">
                    {!isAuthenticated ? (
                      <Link href="/signup">
                        <Button size="lg" className="gap-2">
                          <Briefcase className="h-5 w-5" />
                          S&apos;inscrire en tant que prestataire
                        </Button>
                      </Link>
                    ) : (
                      <Link href="/login">
                        <Button size="lg" className="gap-2">
                          <Briefcase className="h-5 w-5" />
                          Passer en mode prestataire
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
                <div className="relative h-64 md:h-full min-h-75 rounded-lg overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
                    alt="Devenir prestataire"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      )}
    </div>
  );
}