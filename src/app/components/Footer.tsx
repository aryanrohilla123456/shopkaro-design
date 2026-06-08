import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function Footer({ onNavigate }: { onNavigate?: (page: string, params?: any) => void }) {
  const { t } = useLanguage();

  return (
    <footer className="bg-secondary/30 border-t mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="mb-4">{t('appName')}</h3>
            <p className="text-sm text-muted-foreground">
              Afghanistan's premier marketplace for buying and selling products and services.
            </p>
            <div className="flex gap-4 mt-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="size-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="size-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="size-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><button onClick={() => onNavigate?.('home')} className="hover:text-primary transition-colors">About Us</button></li>
              <li><button onClick={() => onNavigate?.('help')} className="hover:text-primary transition-colors">Help Center</button></li>
              <li><button onClick={() => onNavigate?.('help')} className="hover:text-primary transition-colors">Safety Tips</button></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="mb-4">{t('categories')}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><button onClick={() => onNavigate?.('products', { category: 'electronics' })} className="hover:text-primary transition-colors">Electronics</button></li>
              <li><button onClick={() => onNavigate?.('products', { category: 'vehicles' })} className="hover:text-primary transition-colors">Vehicles</button></li>
              <li><button onClick={() => onNavigate?.('products', { category: 'property' })} className="hover:text-primary transition-colors">Property</button></li>
              <li><button onClick={() => onNavigate?.('products', { category: 'fashion' })} className="hover:text-primary transition-colors">Fashion</button></li>
              <li><button onClick={() => onNavigate?.('products', { category: 'services' })} className="hover:text-primary transition-colors">Services</button></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="size-4" />
                <span>support@azizar.af</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="size-4" />
                <span>+93 700 123 456</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-4" />
                <span>Kabul, Afghanistan</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} {t('appName')}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}