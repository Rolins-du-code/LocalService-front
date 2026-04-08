// /* eslint-disable @typescript-eslint/no-unused-vars */
// import { useState } from 'react';
// import { useRouter } from 'next/navigation';
// import Link from 'next/link';
// import { LogIn, Home, Eye, EyeOff } from 'lucide-react';
// import { Button } from '../components/ui/button';
// import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
// import { Input } from '../components/ui/input';
// import { Label } from '../components/ui/label';
// import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
// import { useAuth, UserType } from '../contexts/AuthContext';
// import { toast } from 'sonner';
// import { motion } from 'motion/react';

// export default function Login() {
//   const router = useRouter();
//   const { login } = useAuth();
//   const [isLoading, setIsLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const [formData, setFormData] = useState({
//     email: '',
//     password: '',
//     userType: 'client' as UserType,
//   });

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsLoading(true);

//     try {
//       await login(formData.email, formData.password, formData.userType);
//       toast.success('Connexion réussie !');
      
//       // Redirect based on user type
//       if (formData.userType === 'provider') {
//         router.push('/dashboard');
//       } else {
//         router.push('/');
//       }
//     } catch (error) {
//       toast.error('Erreur de connexion. Veuillez réessayer.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-[calc(100vh-4rem)] bg-linear-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4 py-12">
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//         className="w-full max-w-md"
//       >
//         <Card>
//           <CardHeader className="space-y-1">
//             <div className="flex justify-center mb-4">
//               <div className="rounded-lg bg-blue-600 p-3">
//                 <Home className="h-6 w-6 text-white" />
//               </div>
//             </div>
//             <CardTitle className="text-2xl text-center">Connexion</CardTitle>
//             <CardDescription className="text-center">
//               Connectez-vous pour accéder à votre compte
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             <form onSubmit={handleSubmit} className="space-y-4">
//               {/* User Type Selection */}
//               <div className="space-y-2">
//                 <Label>Type de compte</Label>
//                 <RadioGroup
//                   value={formData.userType}
//                   onValueChange={(value: string) => setFormData({ ...formData, userType: value as UserType })}
//                   className="grid grid-cols-2 gap-4"
//                 >
//                   <div>
//                     <RadioGroupItem
//                       value="client"
//                       id="client"
//                       className="peer sr-only"
//                     />
//                     <Label
//                       htmlFor="client"
//                       className="flex flex-col items-center justify-center rounded-md border-2 border-gray-200 bg-white p-4 hover:bg-gray-50 peer-data-[state=checked]:border-blue-600 peer-data-[state=checked]:bg-blue-50 cursor-pointer"
//                     >
//                       <span className="text-sm font-medium">Client</span>
//                       <span className="text-xs text-gray-500">Je cherche des services</span>
//                     </Label>
//                   </div>
//                   <div>
//                     <RadioGroupItem
//                       value="provider"
//                       id="provider"
//                       className="peer sr-only"
//                     />
//                     <Label
//                       htmlFor="provider"
//                       className="flex flex-col items-center justify-center rounded-md border-2 border-gray-200 bg-white p-4 hover:bg-gray-50 peer-data-[state=checked]:border-blue-600 peer-data-[state=checked]:bg-blue-50 cursor-pointer"
//                     >
//                       <span className="text-sm font-medium">Prestataire</span>
//                       <span className="text-xs text-gray-500">Je propose des services</span>
//                     </Label>
//                   </div>
//                 </RadioGroup>
//               </div>

//               {/* Email */}
//               <div className="space-y-2">
//                 <Label htmlFor="email">Email</Label>
//                 <Input
//                   id="email"
//                   type="email"
//                   placeholder="votre@email.com"
//                   required
//                   value={formData.email}
//                   onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                 />
//               </div>

//               {/* Password */}
//               <div className="space-y-2">
//                 <Label htmlFor="password">Mot de passe</Label>
//                 <div className="relative">
//                   <Input
//                     id="password"
//                     type={showPassword ? 'text' : 'password'}
//                     placeholder="••••••••"
//                     required
//                     value={formData.password}
//                     onChange={(e) => setFormData({ ...formData, password: e.target.value })}
//                   />
//                   <Button
//                     type="button"
//                     variant="ghost"
//                     size="icon"
//                     className="absolute right-0 top-0 h-full px-3"
//                     onClick={() => setShowPassword(!showPassword)}
//                   >
//                     {showPassword ? (
//                       <EyeOff className="h-4 w-4 text-gray-500" />
//                     ) : (
//                       <Eye className="h-4 w-4 text-gray-500" />
//                     )}
//                   </Button>
//                 </div>
//               </div>

//               {/* Forgot Password */}
//               <div className="flex justify-end">
//                 <Link href="/forgot-password" className="text-sm text-blue-600 hover:underline">
//                   Mot de passe oublié ?
//                 </Link>
//               </div>

//               {/* Submit Button */}
//               <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
//                 {isLoading ? (
//                   <>
//                     <span className="mr-2">Connexion en cours...</span>
//                   </>
//                 ) : (
//                   <>
//                     <LogIn className="mr-2 h-4 w-4" />
//                     Se connecter
//                   </>
//                 )}
//               </Button>
//             </form>
//           </CardContent>
//           <CardFooter className="flex flex-col space-y-4">
//             <div className="text-sm text-center text-gray-600">
//               Pas encore de compte ?{' '}
//               <Link href="/signup" className="text-blue-600 hover:underline font-medium">
//                 Inscrivez-vous
//               </Link>
//             </div>
//           </CardFooter>
//         </Card>

//         {/* Demo Credentials */}
//         <Card className="mt-4 bg-blue-50 border-blue-200">
//           <CardContent className="p-4 text-sm text-gray-700">
//             <p className="font-medium mb-2">🔑 Connexion de démonstration :</p>
//             <p>• Email : demo@example.com</p>
//             <p>• Mot de passe : n&apos;importe lequel</p>
//             <p className="text-xs text-gray-600 mt-2">
//               Cette maquette accepte tous les identifiants
//             </p>
//           </CardContent>
//         </Card>
//       </motion.div>
//     </div>
//   );
// }
