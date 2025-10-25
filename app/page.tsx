import Link from "next/link";
import { Sun, Zap, Battery, Droplets, CheckCircle, TrendingUp, Shield } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Sun className="w-8 h-8 text-green-600" />
              <span className="text-2xl font-bold text-gray-900">Green Energy</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <Link href="/" className="text-gray-700 hover:text-green-600 transition-colors">
                Accueil
              </Link>
              <Link href="#about" className="text-gray-700 hover:text-green-600 transition-colors">
                À propos
              </Link>
              <Link href="#contact" className="text-gray-700 hover:text-green-600 transition-colors">
                Contact
              </Link>
              <Link 
                href="/auth/signin" 
                className="px-6 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition-all transform hover:scale-105"
              >
                Connexion
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Optimisez vos projets solaires facilement
              </h1>
              <p className="text-xl text-gray-600">
                Calculez, planifiez et gérez vos installations solaires avec précision et simplicité.
              </p>
              <Link 
                href="/dashboard" 
                className="inline-block px-8 py-4 bg-green-600 text-white text-lg font-semibold rounded-full hover:bg-green-700 transition-all transform hover:scale-105 shadow-lg"
              >
                Créer une note de calcul
              </Link>
            </div>
            <div className="relative h-96 animate-slide-in">
              <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-blue-500 rounded-3xl transform rotate-3 opacity-20"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Sun className="w-64 h-64 text-green-600 animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nos Services</h2>
            <p className="text-xl text-gray-600">Des solutions complètes pour tous vos besoins en énergie solaire</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-gray-100">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-green-600 transition-colors">
                <Zap className="w-8 h-8 text-green-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Calcul On-grid</h3>
              <p className="text-gray-600 mb-6">
                Optimisez votre installation connectée au réseau électrique pour maximiser votre production et vos économies.
              </p>
              <Link href="/dashboard/calculator/ongrid" className="text-green-600 font-semibold hover:text-green-700 transition-colors">
                En savoir plus →
              </Link>
            </div>

            <div className="group p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-gray-100">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                <Battery className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Calcul Off-grid</h3>
              <p className="text-gray-600 mb-6">
                Concevez des systèmes autonomes avec stockage d'énergie pour une indépendance énergétique totale.
              </p>
              <Link href="/dashboard/calculator/offgrid" className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                En savoir plus →
              </Link>
            </div>

            <div className="group p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-gray-100">
              <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-cyan-600 transition-colors">
                <Droplets className="w-8 h-8 text-cyan-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Calcul Pompage solaire</h3>
              <p className="text-gray-600 mb-6">
                Dimensionnez votre système de pompage solaire pour l'irrigation et l'approvisionnement en eau.
              </p>
              <Link href="/dashboard/calculator/pumping" className="text-cyan-600 font-semibold hover:text-cyan-700 transition-colors">
                En savoir plus →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-green-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Pourquoi nous choisir</h2>
            <p className="text-xl text-gray-600">Des avantages qui font la différence</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
              <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-10 h-10 text-yellow-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Économie</h3>
              <p className="text-gray-600">
                Réduisez vos factures d'électricité jusqu'à 70% avec nos solutions optimisées.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Fiabilité</h3>
              <p className="text-gray-600">
                Des calculs précis et des recommandations basées sur les meilleures pratiques.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Durabilité</h3>
              <p className="text-gray-600">
                Contribuez à un avenir plus vert avec des solutions énergétiques durables.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Témoignages</h2>
            <p className="text-xl text-gray-600">Ce que disent nos clients</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-gray-50 rounded-2xl">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Sun key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                ))}
              </div>
              <p className="text-gray-700 mb-6">
                "Excellent outil pour dimensionner nos installations. Les calculs sont précis et l'interface est très intuitive."
              </p>
              <div className="font-semibold text-gray-900">Jean Dupont</div>
              <div className="text-sm text-gray-600">Ingénieur Solaire</div>
            </div>

            <div className="p-8 bg-gray-50 rounded-2xl">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Sun key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                ))}
              </div>
              <p className="text-gray-700 mb-6">
                "Grâce à Green Energy, nous avons pu optimiser tous nos projets solaires et gagner un temps précieux."
              </p>
              <div className="font-semibold text-gray-900">Marie Martin</div>
              <div className="text-sm text-gray-600">Chef de Projet</div>
            </div>

            <div className="p-8 bg-gray-50 rounded-2xl">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Sun key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                ))}
              </div>
              <p className="text-gray-700 mb-6">
                "Une plateforme complète et professionnelle. Je la recommande à tous les professionnels du solaire."
              </p>
              <div className="font-semibold text-gray-900">Ahmed Benali</div>
              <div className="text-sm text-gray-600">Installateur Solaire</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sun className="w-8 h-8 text-green-500" />
                <span className="text-xl font-bold">Green Energy</span>
              </div>
              <p className="text-gray-400">
                Votre partenaire pour l'énergie solaire
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/dashboard/calculator/ongrid" className="hover:text-white transition-colors">Calcul On-grid</Link></li>
                <li><Link href="/dashboard/calculator/offgrid" className="hover:text-white transition-colors">Calcul Off-grid</Link></li>
                <li><Link href="/dashboard/calculator/pumping" className="hover:text-white transition-colors">Pompage solaire</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Email: contact@greenenergy.com</li>
                <li>Tél: +33 1 23 45 67 89</li>
                <li>Adresse: Paris, France</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Suivez-nous</h3>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                  <span className="sr-only">Facebook</span>
                  <span>f</span>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                  <span className="sr-only">Twitter</span>
                  <span>𝕏</span>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                  <span className="sr-only">LinkedIn</span>
                  <span>in</span>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Green Energy. Tous droits réservés. | <Link href="#" className="hover:text-white transition-colors">Mentions légales</Link></p>
          </div>
        </div>
      </footer>
    </div>
  );
}
