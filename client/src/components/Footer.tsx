import { Link } from "wouter";
import { Facebook, Mail, MessageCircle, Code2 } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo et description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Code2 className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                FormaDev
              </span>
            </div>
            <p className="text-muted-foreground mb-4">
              Des formations préenregistrées en développement web et mobile.
              Accès à vie après paiement.
            </p>
            <div className="flex gap-4">
              <a
                href="https://t.me/RichardYung"
                target="_blank"
                rel="noopener noreferrer"
                className="hover-elevate active-elevate-2 p-2 rounded-md"
                data-testid="link-telegram"
              >
                <MessageCircle className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
              </a>
              <a
                href="mailto:contact@formationsdev.com"
                className="hover-elevate active-elevate-2 p-2 rounded-md"
                data-testid="link-email"
              >
                <Mail className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover-elevate active-elevate-2 p-2 rounded-md"
                data-testid="link-facebook"
              >
                <Facebook className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
              </a>
            </div>
          </div>

          {/* Liens rapides */}
          <div>
            <h3 className="font-semibold mb-4">Liens rapides</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/">
                  <a className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-accueil">
                    Accueil
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/formations">
                  <a className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-formations">
                    Formations
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/a-propos">
                  <a className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-apropos">
                    À propos
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <a className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-contact">
                    Contact
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Légal */}
          <div>
            <h3 className="font-semibold mb-4">Légal</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-mentions">
                  Mentions légales
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-confidentialite">
                  Confidentialité
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} FormaDev. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
