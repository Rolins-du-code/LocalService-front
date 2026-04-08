// /* eslint-disable @next/next/no-img-element */
// import { useState } from 'react';
// import { useRouter } from 'next/navigation';
// import { 
//   LayoutDashboard, 
//   Package, 
//   MessageSquare, 
//   Calendar, 
//   DollarSign, 
//   Settings,
//   TrendingUp,
//   Users,
//   Eye,
//   Edit,
//   Plus,
//   BarChart3
// } from 'lucide-react';
// import { Button } from '../components/ui/button';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
// import { Badge } from '../components/ui/badge';
// import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
// import { useAuth } from '../contexts/AuthContext';
// import { mockListings, mockBookings } from '../data/mockData';
// import { motion } from 'motion/react';

// export default function Dashboard() {
//   const { user } = useAuth();
//   const router = useRouter();
//   const [activeTab, setActiveTab] = useState('overview');

//   if (!user || user.userType !== 'provider') {
//     router.push('/login');
//     return null;
//   }

//   // Mock provider listings
//   const providerListings = mockListings.slice(0, 3);
//   const providerBookings = mockBookings.slice(0, 4);

//   const stats = [
//     {
//       title: 'Revenus ce mois',
//       value: '3 450€',
//       change: '+12.5%',
//       icon: DollarSign,
//       color: 'text-green-600',
//       bgColor: 'bg-green-50',
//     },
//     {
//       title: 'Réservations actives',
//       value: '8',
//       change: '+3',
//       icon: Calendar,
//       color: 'text-blue-600',
//       bgColor: 'bg-blue-50',
//     },
//     {
//       title: 'Annonces publiées',
//       value: '12',
//       change: '+2',
//       icon: Package,
//       color: 'text-purple-600',
//       bgColor: 'bg-purple-50',
//     },
//     {
//       title: 'Messages non lus',
//       value: '5',
//       change: 'nouveau',
//       icon: MessageSquare,
//       color: 'text-orange-600',
//       bgColor: 'bg-orange-50',
//     },
//   ];

//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       className="min-h-screen bg-gray-50"
//     >
//       <div className="container mx-auto px-4 py-8">
//         {/* Header */}
//         <div className="mb-8">
//           <div className="flex items-center justify-between mb-2">
//             <div>
//               <h1 className="text-3xl mb-2">Tableau de bord</h1>
//               <p className="text-gray-600">
//                 Bienvenue, {user.name} {user.companyName && `(${user.companyName})`}
//               </p>
//             </div>
//             <Button className="gap-2" onClick={() => router.push('/listings')}>
//               <Plus className="h-4 w-4" />
//               Nouvelle annonce
//             </Button>
//           </div>
//           {user.services && user.services.length > 0 && (
//             <div className="flex gap-2 mt-4">
//               {user.services.map((service) => (
//                 <Badge key={service} variant="secondary">
//                   {service}
//                 </Badge>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* Stats Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           {stats.map((stat) => (
//             <motion.div
//               key={stat.title}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.3 }}
//             >
//               <Card>
//                 <CardContent className="p-6">
//                   <div className="flex items-center justify-between">
//                     <div>
//                       <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
//                       <h3 className="text-2xl font-bold">{stat.value}</h3>
//                       <p className="text-sm text-green-600 mt-1">{stat.change}</p>
//                     </div>
//                     <div className={`${stat.bgColor} p-3 rounded-lg`}>
//                       <stat.icon className={`h-6 w-6 ${stat.color}`} />
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             </motion.div>
//           ))}
//         </div>

//         {/* Tabs */}
//         <Tabs value={activeTab} onValueChange={setActiveTab}>
//           <TabsList className="mb-6">
//             <TabsTrigger value="overview" className="gap-2">
//               <LayoutDashboard className="h-4 w-4" />
//               Vue d&apos;ensemble
//             </TabsTrigger>
//             <TabsTrigger value="listings" className="gap-2">
//               <Package className="h-4 w-4" />
//               Mes annonces
//             </TabsTrigger>
//             <TabsTrigger value="bookings" className="gap-2">
//               <Calendar className="h-4 w-4" />
//               Réservations
//             </TabsTrigger>
//             <TabsTrigger value="analytics" className="gap-2">
//               <BarChart3 className="h-4 w-4" />
//               Statistiques
//             </TabsTrigger>
//           </TabsList>

//           {/* Overview Tab */}
//           <TabsContent value="overview" className="space-y-6">
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//               {/* Recent Bookings */}
//               <Card>
//                 <CardHeader>
//                   <CardTitle>Réservations récentes</CardTitle>
//                   <CardDescription>Vos dernières réservations</CardDescription>
//                 </CardHeader>
//                 <CardContent className="space-y-4">
//                   {providerBookings.map((booking) => (
//                     <div key={booking.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
//                       <div className="flex items-center gap-3">
//                         <Avatar>
//                           <AvatarImage src={booking.userAvatar} />
//                           <AvatarFallback>{booking.userName[0]}</AvatarFallback>
//                         </Avatar>
//                         <div>
//                           <p className="font-medium">{booking.userName}</p>
//                           <p className="text-sm text-gray-600">{booking.listingTitle}</p>
//                         </div>
//                       </div>
//                       <Badge
//                         className={
//                           booking.status === 'confirmed'
//                             ? 'bg-green-500'
//                             : booking.status === 'pending'
//                             ? 'bg-yellow-500'
//                             : 'bg-blue-500'
//                         }
//                       >
//                         {booking.status === 'confirmed' ? 'Confirmée' : 
//                          booking.status === 'pending' ? 'En attente' : 'Terminée'}
//                       </Badge>
//                     </div>
//                   ))}
//                   <Button variant="outline" className="w-full">
//                     Voir toutes les réservations
//                   </Button>
//                 </CardContent>
//               </Card>

//               {/* Quick Actions */}
//               <Card>
//                 <CardHeader>
//                   <CardTitle>Actions rapides</CardTitle>
//                   <CardDescription>Gérez votre activité</CardDescription>
//                 </CardHeader>
//                 <CardContent className="space-y-3">
//                   <Button variant="outline" className="w-full justify-start gap-2">
//                     <Plus className="h-4 w-4" />
//                     Créer une nouvelle annonce
//                   </Button>
//                   <Button variant="outline" className="w-full justify-start gap-2">
//                     <MessageSquare className="h-4 w-4" />
//                     Répondre aux messages (5)
//                   </Button>
//                   <Button variant="outline" className="w-full justify-start gap-2">
//                     <Calendar className="h-4 w-4" />
//                     Gérer le calendrier
//                   </Button>
//                   <Button variant="outline" className="w-full justify-start gap-2">
//                     <Settings className="h-4 w-4" />
//                     Paramètres du compte
//                   </Button>
//                 </CardContent>
//               </Card>
//             </div>

//             {/* Performance Chart Placeholder */}
//             <Card>
//               <CardHeader>
//                 <CardTitle>Performance ce mois</CardTitle>
//                 <CardDescription>Évolution de vos revenus et réservations</CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
//                   <div className="text-center text-gray-500">
//                     <BarChart3 className="h-12 w-12 mx-auto mb-2" />
//                     <p>Graphique de performance</p>
//                     <p className="text-sm">(Données de démonstration)</p>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           </TabsContent>

//           {/* Listings Tab */}
//           <TabsContent value="listings" className="space-y-4">
//             <Card>
//               <CardHeader>
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <CardTitle>Mes annonces</CardTitle>
//                     <CardDescription>Gérez vos services et offres</CardDescription>
//                   </div>
//                   <Button className="gap-2">
//                     <Plus className="h-4 w-4" />
//                     Nouvelle annonce
//                   </Button>
//                 </div>
//               </CardHeader>
//               <CardContent>
//                 <div className="space-y-4">
//                   {providerListings.map((listing) => (
//                     <div key={listing.id} className="flex items-center gap-4 p-4 border rounded-lg hover:bg-gray-50">
//                       <img
//                         src={listing.images[0]}
//                         alt={listing.title}
//                         className="w-24 h-24 object-cover rounded-lg"
//                       />
//                       <div className="flex-1">
//                         <h4 className="font-semibold mb-1">{listing.title}</h4>
//                         <p className="text-sm text-gray-600 line-clamp-1">{listing.description}</p>
//                         <div className="flex items-center gap-4 mt-2">
//                           <span className="text-sm font-medium text-blue-600">{listing.price}€</span>
//                           <Badge variant={listing.available ? 'default' : 'secondary'}>
//                             {listing.available ? 'Disponible' : 'Indisponible'}
//                           </Badge>
//                         </div>
//                       </div>
//                       <div className="flex gap-2">
//                         <Button variant="outline" size="icon">
//                           <Eye className="h-4 w-4" />
//                         </Button>
//                         <Button variant="outline" size="icon">
//                           <Edit className="h-4 w-4" />
//                         </Button>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </CardContent>
//             </Card>
//           </TabsContent>

//           {/* Bookings Tab */}
//           <TabsContent value="bookings" className="space-y-4">
//             <Card>
//               <CardHeader>
//                 <CardTitle>Réservations</CardTitle>
//                 <CardDescription>Toutes vos réservations</CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <div className="space-y-3">
//                   {providerBookings.map((booking) => (
//                     <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg">
//                       <div className="flex items-center gap-4">
//                         <Avatar className="h-12 w-12">
//                           <AvatarImage src={booking.userAvatar} />
//                           <AvatarFallback>{booking.userName[0]}</AvatarFallback>
//                         </Avatar>
//                         <div>
//                           <p className="font-medium">{booking.userName}</p>
//                           <p className="text-sm text-gray-600">{booking.listingTitle}</p>
//                           <p className="text-sm text-gray-500">
//                             {new Date(booking.startDate).toLocaleDateString('fr-FR')} - {new Date(booking.endDate).toLocaleDateString('fr-FR')}
//                           </p>
//                         </div>
//                       </div>
//                       <div className="flex items-center gap-4">
//                         <div className="text-right">
//                           <p className="font-semibold">{booking.totalPrice}€</p>
//                           <Badge
//                             className={
//                               booking.status === 'confirmed'
//                                 ? 'bg-green-500'
//                                 : booking.status === 'pending'
//                                 ? 'bg-yellow-500'
//                                 : 'bg-blue-500'
//                             }
//                           >
//                             {booking.status === 'confirmed' ? 'Confirmée' : 
//                              booking.status === 'pending' ? 'En attente' : 'Terminée'}
//                           </Badge>
//                         </div>
//                         <Button variant="outline" size="sm">
//                           Détails
//                         </Button>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </CardContent>
//             </Card>
//           </TabsContent>

//           {/* Analytics Tab */}
//           <TabsContent value="analytics" className="space-y-6">
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//               <Card>
//                 <CardContent className="p-6">
//                   <div className="flex items-center gap-3 mb-3">
//                     <div className="bg-blue-50 p-3 rounded-lg">
//                       <Users className="h-6 w-6 text-blue-600" />
//                     </div>
//                     <div>
//                       <p className="text-sm text-gray-600">Clients totaux</p>
//                       <h3 className="text-2xl font-bold">127</h3>
//                     </div>
//                   </div>
//                   <p className="text-sm text-green-600">+18 ce mois</p>
//                 </CardContent>
//               </Card>

//               <Card>
//                 <CardContent className="p-6">
//                   <div className="flex items-center gap-3 mb-3">
//                     <div className="bg-green-50 p-3 rounded-lg">
//                       <TrendingUp className="h-6 w-6 text-green-600" />
//                     </div>
//                     <div>
//                       <p className="text-sm text-gray-600">Taux de conversion</p>
//                       <h3 className="text-2xl font-bold">68%</h3>
//                     </div>
//                   </div>
//                   <p className="text-sm text-green-600">+5% vs mois dernier</p>
//                 </CardContent>
//               </Card>

//               <Card>
//                 <CardContent className="p-6">
//                   <div className="flex items-center gap-3 mb-3">
//                     <div className="bg-purple-50 p-3 rounded-lg">
//                       <DollarSign className="h-6 w-6 text-purple-600" />
//                     </div>
//                     <div>
//                       <p className="text-sm text-gray-600">Revenu moyen</p>
//                       <h3 className="text-2xl font-bold">287€</h3>
//                     </div>
//                   </div>
//                   <p className="text-sm text-green-600">+12% vs mois dernier</p>
//                 </CardContent>
//               </Card>
//             </div>

//             <Card>
//               <CardHeader>
//                 <CardTitle>Statistiques détaillées</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <div className="h-96 flex items-center justify-center bg-gray-50 rounded-lg">
//                   <div className="text-center text-gray-500">
//                     <BarChart3 className="h-16 w-16 mx-auto mb-3" />
//                     <p className="text-lg">Graphiques détaillés</p>
//                     <p className="text-sm">(Données de démonstration)</p>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           </TabsContent>
//         </Tabs>
//       </div>
//     </motion.div>
//   );
// }
