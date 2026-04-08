// /* eslint-disable @next/next/no-img-element */
// import { useState } from 'react';
// import { useParams} from 'next/navigation';
// import { useRouter } from 'next/navigation';
// import Link from 'next/link';
// import { CreditCard,  Lock, CheckCircle, ChevronLeft } from 'lucide-react';
// import { Button } from '../components/ui/button';
// import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
// import { Input } from '../components/ui/input';
// import { Label } from '../components/ui/label';
// import { Separator } from '../components/ui/separator';
// import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
// import { mockListings } from '../data/mockData';

// export default function Payment() {
//   const { id } = useParams();
//   const router = useRouter();
//   const listing = mockListings.find(l => l.id === id);
  
//   const [paymentMethod, setPaymentMethod] = useState('card');
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [paymentSuccess, setPaymentSuccess] = useState(false);

//   if (!listing) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <h2 className="text-2xl mb-4">Annonce non trouvée</h2>
//           <Link href="/listings">
//             <Button>Retour aux annonces</Button>
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   const priceLabel = {
//     hour: '/heure',
//     day: '/jour',
//     month: '/mois',
//     service: '/prestation',
//   };

//   const serviceFee = listing.price * 0.05; // 5% service fee
//   const total = listing.price + serviceFee;

//   const handlePayment = (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsProcessing(true);
    
//     // Simulate payment processing
//     setTimeout(() => {
//       setIsProcessing(false);
//       setPaymentSuccess(true);
//     }, 2000);
//   };

//   if (paymentSuccess) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <Card className="max-w-md w-full mx-4">
//           <CardContent className="p-8 text-center space-y-4">
//             <div className="inline-flex rounded-full bg-green-100 p-4">
//               <CheckCircle className="h-12 w-12 text-green-600" />
//             </div>
//             <h2 className="text-2xl font-bold">Paiement réussi !</h2>
//             <p className="text-gray-600">
//               Votre réservation a été confirmée. Un email de confirmation vous a été envoyé.
//             </p>
//             <Separator />
//             <div className="space-y-2 text-left">
//               <div className="flex justify-between">
//                 <span className="text-gray-600">Montant payé</span>
//                 <span className="font-semibold">{total.toFixed(2)}€</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-gray-600">Annonce</span>
//                 <span className="font-semibold">{listing.title}</span>
//               </div>
//             </div>
//             <div className="flex flex-col gap-3 pt-4">
//               <Link href={`/listing/${listing.id}`} className="w-full">
//                 <Button className="w-full">Voir ma réservation</Button>
//               </Link>
//               <Link href="/" className="w-full">
//                 <Button variant="outline" className="w-full">Retour à l&apos;accueil</Button>
//               </Link>
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <div className="container mx-auto px-4 py-8">
//         <Button
//           variant="ghost"
//           onClick={() => router.back()}
//           className="mb-6 gap-2"
//         >
//           <ChevronLeft className="h-4 w-4" />
//           Retour
//         </Button>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Payment Form */}
//           <div className="lg:col-span-2">
//             <Card>
//               <CardHeader>
//                 <CardTitle className="flex items-center gap-2">
//                   <Lock className="h-5 w-5 text-green-600" />
//                   Paiement sécurisé
//                 </CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <form onSubmit={handlePayment} className="space-y-6">
//                   {/* Payment Method */}
//                   <div>
//                     <Label className="mb-3 block">Méthode de paiement</Label>
//                     <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
//                       <div className="flex items-center space-x-2 border rounded-lg p-4">
//                         <RadioGroupItem value="card" id="card" />
//                         <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer flex-1">
//                           <CreditCard className="h-5 w-5" />
//                           Carte bancaire
//                         </Label>
//                       </div>
//                       <div className="flex items-center space-x-2 border rounded-lg p-4">
//                         <RadioGroupItem value="paypal" id="paypal" />
//                         <Label htmlFor="paypal" className="cursor-pointer flex-1">
//                           PayPal
//                         </Label>
//                       </div>
//                     </RadioGroup>
//                   </div>

//                   {paymentMethod === 'card' && (
//                     <>
//                       {/* Card Details */}
//                       <div>
//                         <Label htmlFor="cardNumber">Numéro de carte</Label>
//                         <Input
//                           id="cardNumber"
//                           placeholder="1234 5678 9012 3456"
//                           required
//                           maxLength={19}
//                         />
//                       </div>

//                       <div className="grid grid-cols-2 gap-4">
//                         <div>
//                           <Label htmlFor="expiry">Date d&apos;expiration</Label>
//                           <Input
//                             id="expiry"
//                             placeholder="MM/AA"
//                             required
//                             maxLength={5}
//                           />
//                         </div>
//                         <div>
//                           <Label htmlFor="cvv">CVV</Label>
//                           <Input
//                             id="cvv"
//                             placeholder="123"
//                             required
//                             maxLength={3}
//                           />
//                         </div>
//                       </div>

//                       <div>
//                         <Label htmlFor="cardName">Nom sur la carte</Label>
//                         <Input
//                           id="cardName"
//                           placeholder="Jean Dupont"
//                           required
//                         />
//                       </div>
//                     </>
//                   )}

//                   <Separator />

//                   {/* Billing Address */}
//                   <div>
//                     <h3 className="text-lg font-semibold mb-4">Adresse de facturation</h3>
//                     <div className="space-y-4">
//                       <div>
//                         <Label htmlFor="address">Adresse</Label>
//                         <Input id="address" required />
//                       </div>
//                       <div className="grid grid-cols-2 gap-4">
//                         <div>
//                           <Label htmlFor="city">Ville</Label>
//                           <Input id="city" required />
//                         </div>
//                         <div>
//                           <Label htmlFor="postalCode">Code postal</Label>
//                           <Input id="postalCode" required />
//                         </div>
//                       </div>
//                     </div>
//                   </div>

//                   <Button
//                     type="submit"
//                     className="w-full"
//                     size="lg"
//                     disabled={isProcessing}
//                   >
//                     {isProcessing ? 'Traitement en cours...' : `Payer ${total.toFixed(2)}€`}
//                   </Button>

//                   <p className="text-xs text-center text-gray-500">
//                     En confirmant ce paiement, vous acceptez les conditions générales de LocaServices
//                   </p>
//                 </form>
//               </CardContent>
//             </Card>
//           </div>

//           {/* Order Summary */}
//           <div className="lg:col-span-1">
//             <Card className="sticky top-24">
//               <CardHeader>
//                 <CardTitle>Récapitulatif</CardTitle>
//               </CardHeader>
//               <CardContent className="space-y-4">
//                 <div className="flex gap-3">
//                   <img
//                     src={listing.images[0]}
//                     alt={listing.title}
//                     className="w-20 h-20 rounded-lg object-cover"
//                   />
//                   <div className="flex-1">
//                     <h4 className="font-semibold line-clamp-2">{listing.title}</h4>
//                     <p className="text-sm text-gray-600">{listing.location.city}</p>
//                   </div>
//                 </div>

//                 <Separator />

//                 <div className="space-y-2">
//                   <div className="flex justify-between">
//                     <span className="text-gray-600">
//                       {listing.price}€ {priceLabel[listing.priceType]}
//                     </span>
//                     <span>{listing.price.toFixed(2)}€</span>
//                   </div>
//                   <div className="flex justify-between text-sm">
//                     <span className="text-gray-600">Frais de service (5%)</span>
//                     <span>{serviceFee.toFixed(2)}€</span>
//                   </div>
//                 </div>

//                 <Separator />

//                 <div className="flex justify-between text-lg font-bold">
//                   <span>Total</span>
//                   <span>{total.toFixed(2)}€</span>
//                 </div>

//                 <div className="bg-blue-50 rounded-lg p-4 text-sm">
//                   <div className="flex items-start gap-2">
//                     <Lock className="h-4 w-4 text-blue-600 mt-0.5" />
//                     <div>
//                       <p className="font-semibold text-blue-900">Paiement sécurisé</p>
//                       <p className="text-blue-700">
//                         Vos informations sont protégées par un cryptage SSL
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
