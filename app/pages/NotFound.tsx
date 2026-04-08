// import  Link  from 'next/link';
// import { Home, Search, ArrowLeft } from 'lucide-react';
// import { Button } from '../components/ui/button';

// export default function NotFound() {
//   return (
//     <div className="min-h-[calc(100vh-4rem)] bg-gray-50 flex items-center justify-center px-4">
//       <div className="text-center max-w-md">
//         <div className="mb-8">
//           <h1 className="text-9xl font-bold text-blue-600 mb-4">404</h1>
//           <h2 className="text-3xl font-semibold mb-2">Page non trouvée</h2>
//           <p className="text-gray-600">
//             Désolé, la page que vous recherchez n&apos;existe pas ou a été déplacée.
//           </p>
//         </div>
        
//         <div className="flex flex-col sm:flex-row gap-4 justify-center">
//           <Link href="/">
//             <Button className="gap-2 w-full sm:w-auto">
//               <Home className="h-4 w-4" />
//               Retour à l&apos;accueil
//             </Button>
//           </Link>
//           <Link href="/listings">
//             <Button variant="outline" className="gap-2 w-full sm:w-auto">
//               <Search className="h-4 w-4" />
//               Voir les annonces
//             </Button>
//           </Link>
//         </div>
        
//         <div className="mt-8 p-6 bg-white rounded-lg shadow-sm">
//           <p className="text-sm text-gray-600 mb-4">Suggestions :</p>
//           <ul className="text-sm text-left space-y-2">
//             <li className="flex items-start gap-2">
//               <ArrowLeft className="h-4 w-4 text-blue-600 mt-0.5" />
//               <span>Utilisez le bouton retour de votre navigateur</span>
//             </li>
//             <li className="flex items-start gap-2">
//               <Search className="h-4 w-4 text-blue-600 mt-0.5" />
//               <span>Recherchez ce que vous cherchez dans notre catalogue</span>
//             </li>
//             <li className="flex items-start gap-2">
//               <Home className="h-4 w-4 text-blue-600 mt-0.5" />
//               <span>Revenez à la page d&apos;accueil</span>
//             </li>
//           </ul>
//         </div>
//       </div>
//     </div>
//   );
// }
