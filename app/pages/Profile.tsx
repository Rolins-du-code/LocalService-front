// /* eslint-disable @next/next/no-img-element */
// import { useState } from 'react';
// import { Settings, Mail, Phone, Calendar, Edit, Plus } from 'lucide-react';
// import { Button } from '../components/ui/button';
// import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
// import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
// import { Badge } from '../components/ui/badge';
// import { Input } from '../components/ui/input';
// import { Label } from '../components/ui/label';
// import { Textarea } from '../components/ui/textarea';
// import { ListingCard } from '../components/ListingCard';
// import { currentUser, mockListings } from '../data/mockData';
// import { useFavorites } from '../hooks/useFavorites';
// import { format } from 'date-fns';
// import { fr } from 'date-fns/locale';

// export default function Profile() {
//   const [isEditing, setIsEditing] = useState(false);
//   const { favorites } = useFavorites();
//   const userListings = mockListings.slice(0, 2); // Mock user listings
//   const userFavorites = mockListings.filter(listing => favorites.has(listing.id));

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <div className="container mx-auto px-4 py-8">
//         {/* Profile Header */}
//         <Card className="mb-8">
//           <CardContent className="p-6">
//             <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
//               <Avatar className="h-24 w-24">
//                 <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
//                 <AvatarFallback>{currentUser.name[0]}</AvatarFallback>
//               </Avatar>
              
//               <div className="flex-1">
//                 <div className="flex flex-col md:flex-row md:items-center gap-4 mb-3">
//                   <h1 className="text-3xl">{currentUser.name}</h1>
//                   <Badge variant="outline">Membre vérifié</Badge>
//                 </div>
                
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-gray-600">
//                   <div className="flex items-center gap-2">
//                     <Mail className="h-4 w-4" />
//                     <span className="text-sm">{currentUser.email}</span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <Phone className="h-4 w-4" />
//                     <span className="text-sm">{currentUser.phone}</span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <Calendar className="h-4 w-4" />
//                     <span className="text-sm">
//                       Membre depuis {format(currentUser.memberSince, 'MMMM yyyy', { locale: fr })}
//                     </span>
//                   </div>
//                 </div>
//               </div>
              
//               <div className="flex gap-2">
//                 <Button
//                   variant={isEditing ? 'default' : 'outline'}
//                   onClick={() => setIsEditing(!isEditing)}
//                   className="gap-2"
//                 >
//                   {isEditing ? 'Enregistrer' : <><Edit className="h-4 w-4" /> Modifier</>}
//                 </Button>
//                 <Button variant="outline" size="icon">
//                   <Settings className="h-4 w-4" />
//                 </Button>
//               </div>
//             </div>
//           </CardContent>
//         </Card>

//         {/* Tabs */}
//         <Tabs defaultValue="listings" className="space-y-6">
//           <TabsList className="grid w-full md:w-auto md:inline-grid grid-cols-4 gap-2">
//             <TabsTrigger value="listings">Mes Annonces</TabsTrigger>
//             <TabsTrigger value="favorites">Favoris</TabsTrigger>
//             <TabsTrigger value="bookings">Réservations</TabsTrigger>
//             <TabsTrigger value="settings">Paramètres</TabsTrigger>
//           </TabsList>

//           {/* My Listings */}
//           <TabsContent value="listings" className="space-y-6">
//             <div className="flex items-center justify-between">
//               <h2 className="text-2xl">Mes Annonces</h2>
//               <Button className="gap-2">
//                 <Plus className="h-4 w-4" />
//                 Nouvelle annonce
//               </Button>
//             </div>
            
//             {userListings.length > 0 ? (
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {userListings.map((listing) => (
//                   <ListingCard key={listing.id} listing={listing} />
//                 ))}
//               </div>
//             ) : (
//               <Card>
//                 <CardContent className="p-12 text-center text-gray-500">
//                   <p className="mb-4">Vous n&apos;avez pas encore d&apos;annonces</p>
//                   <Button>Créer ma première annonce</Button>
//                 </CardContent>
//               </Card>
//             )}
//           </TabsContent>

//           {/* Favorites */}
//           <TabsContent value="favorites" className="space-y-6">
//             <h2 className="text-2xl">Mes Favoris</h2>
            
//             {userFavorites.length > 0 ? (
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {userFavorites.map((listing) => (
//                   <ListingCard key={listing.id} listing={listing} />
//                 ))}
//               </div>
//             ) : (
//               <Card>
//                 <CardContent className="p-12 text-center text-gray-500">
//                   <p>Aucun favori pour le moment</p>
//                 </CardContent>
//               </Card>
//             )}
//           </TabsContent>

//           {/* Bookings */}
//           <TabsContent value="bookings" className="space-y-6">
//             <h2 className="text-2xl">Mes Réservations</h2>
            
//             <div className="space-y-4">
//               <Card>
//                 <CardContent className="p-6">
//                   <div className="flex items-start gap-4">
//                     <img
//                       src={mockListings[0].images[0]}
//                       alt={mockListings[0].title}
//                       className="w-24 h-24 rounded-lg object-cover"
//                     />
//                     <div className="flex-1">
//                       <div className="flex items-start justify-between mb-2">
//                         <div>
//                           <h3 className="font-semibold text-lg">{mockListings[0].title}</h3>
//                           <p className="text-sm text-gray-600">{mockListings[0].location.city}</p>
//                         </div>
//                         <Badge className="bg-green-500">Confirmée</Badge>
//                       </div>
//                       <div className="text-sm text-gray-600 space-y-1">
//                         <p>Date: 5 avril 2026 - 5 mai 2026</p>
//                         <p>Montant: {mockListings[0].price}€/mois</p>
//                       </div>
//                       <div className="flex gap-2 mt-4">
//                         <Button size="sm" variant="outline">Contacter</Button>
//                         <Button size="sm" variant="outline">Détails</Button>
//                       </div>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             </div>
//           </TabsContent>

//           {/* Settings */}
//           <TabsContent value="settings" className="space-y-6">
//             <Card>
//               <CardHeader>
//                 <CardTitle>Informations personnelles</CardTitle>
//               </CardHeader>
//               <CardContent className="space-y-4">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div>
//                     <Label htmlFor="firstName">Prénom</Label>
//                     <Input id="firstName" defaultValue="Alexandre" />
//                   </div>
//                   <div>
//                     <Label htmlFor="lastName">Nom</Label>
//                     <Input id="lastName" defaultValue="Moreau" />
//                   </div>
//                 </div>
                
//                 <div>
//                   <Label htmlFor="email">Email</Label>
//                   <Input id="email" type="email" defaultValue={currentUser.email} />
//                 </div>
                
//                 <div>
//                   <Label htmlFor="phone">Téléphone</Label>
//                   <Input id="phone" type="tel" defaultValue={currentUser.phone} />
//                 </div>
                
//                 <div>
//                   <Label htmlFor="bio">Bio</Label>
//                   <Textarea
//                     id="bio"
//                     placeholder="Parlez-nous de vous..."
//                     rows={4}
//                   />
//                 </div>
                
//                 <Button>Enregistrer les modifications</Button>
//               </CardContent>
//             </Card>

//             <Card>
//               <CardHeader>
//                 <CardTitle>Adresse</CardTitle>
//               </CardHeader>
//               <CardContent className="space-y-4">
//                 <div>
//                   <Label htmlFor="address">Adresse</Label>
//                   <Input id="address" placeholder="123 Rue de la République" />
//                 </div>
                
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div>
//                     <Label htmlFor="city">Ville</Label>
//                     <Input id="city" placeholder="Paris" />
//                   </div>
//                   <div>
//                     <Label htmlFor="postalCode">Code postal</Label>
//                     <Input id="postalCode" placeholder="75001" />
//                   </div>
//                 </div>
                
//                 <Button>Enregistrer l&apos;adresse</Button>
//               </CardContent>
//             </Card>

//             <Card>
//               <CardHeader>
//                 <CardTitle>Sécurité</CardTitle>
//               </CardHeader>
//               <CardContent className="space-y-4">
//                 <div>
//                   <Label htmlFor="currentPassword">Mot de passe actuel</Label>
//                   <Input id="currentPassword" type="password" />
//                 </div>
                
//                 <div>
//                   <Label htmlFor="newPassword">Nouveau mot de passe</Label>
//                   <Input id="newPassword" type="password" />
//                 </div>
                
//                 <div>
//                   <Label htmlFor="confirmPassword">Confirmer le mot de passe</Label>
//                   <Input id="confirmPassword" type="password" />
//                 </div>
                
//                 <Button>Changer le mot de passe</Button>
//               </CardContent>
//             </Card>
//           </TabsContent>
//         </Tabs>
//       </div>
//     </div>
//   );
// }