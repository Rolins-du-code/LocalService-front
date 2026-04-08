import Link from 'next/link';
import { Home, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { Separator } from './ui/separator';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    entreprise: [
      { label: 'À propos', path: '/about' },
      { label: 'Blog', path: '/blog' },
      { label: 'Carrières', path: '/careers' },
      { label: 'Presse', path: '/press' },
    ],
    support: [
      { label: 'Centre d\'aide', path: '/help' },
      { label: 'Sécurité', path: '/safety' },
      { label: 'Conditions', path: '/terms' },
      { label: 'Confidentialité', path: '/privacy' },
    ],
    services: [
      { label: 'Immobilier', path: '/listings?category=immobilier' },
      { label: 'Décoration', path: '/listings?category=decoration' },
      { label: 'Traiteur', path: '/listings?category=traiteur' },
      { label: 'Jardinage', path: '/listings?category=jardinage' },
    ],
  };

  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="rounded-lg bg-blue-600 p-2">
                <Home className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">LocaServices</span>
            </Link>
            <p className="mb-4 text-sm">
              La marketplace de référence pour la location de biens et services en France.
              Trouvez facilement ce dont vous avez besoin près de chez vous.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h3 className="text-white font-semibold mb-4">Entreprise</h3>
            <ul className="space-y-2 text-sm">
              {footerLinks.entreprise.map((link) => (
                <li key={link.path}>
                  <Link href={link.path} className="hover:text-blue-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              {footerLinks.support.map((link) => (
                <li key={link.path}>
                  <Link href={link.path} className="hover:text-blue-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              {footerLinks.services.map((link) => (
                <li key={link.path}>
                  <Link href={link.path} className="hover:text-blue-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="bg-gray-700 mb-8" />

        {/* Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-sm">
          <div className="flex items-start gap-3">
            <Mail className="h-5 w-5 text-blue-400 mt-0.5" />
            <div>
              <p className="text-white font-medium mb-1">Email</p>
              <a href="mailto:contact@locaservices.fr" className="hover:text-blue-400 transition-colors">
                rolikaptue0@gmail.com
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone className="h-5 w-5 text-blue-400 mt-0.5" />
            <div>
              <p className="text-white font-medium mb-1">Téléphone</p>
              <a href="tel:+33123456789" className="hover:text-blue-400 transition-colors">
                +237 6 88 85 19 49
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-blue-400 mt-0.5" />
            <div>
              <p className="text-white font-medium mb-1">Adresse</p>
              <p>123 Avenue des Champs<br />75008 Paris, France</p>
            </div>
          </div>
        </div>

        <Separator className="bg-gray-700 mb-6" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>© {currentYear} LocaServices. Tous droits réservés.</p>
          <div className="flex gap-6">
            <Link href="/terms" className="hover:text-blue-400 transition-colors">
              Conditions d&apos;utilisation
            </Link>
            <Link href="/privacy" className="hover:text-blue-400 transition-colors">
              Politique de confidentialité
            </Link>
            <Link href="/cookies" className="hover:text-blue-400 transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
