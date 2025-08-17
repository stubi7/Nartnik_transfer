import React from 'react';
import { Car, Phone, Mail, MapPin, Clock, Menu, X } from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: 'home' | 'services' | 'about' | 'contact') => void;
}

const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isNavVisible, setIsNavVisible] = React.useState(true);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [lastScrollY, setLastScrollY] = React.useState(0);

  React.useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Update scrolled state
      setIsScrolled(currentScrollY > 50);
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down and past 100px
        setIsNavVisible(false);
      } else {
        // Scrolling up or at top
        setIsNavVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 text-white z-50 border-0 transition-all duration-300 ${
        isScrolled ? 'bg-black shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center">
              <button onClick={() => onNavigate('home')} className="flex items-center">
                <img 
                  src="https://raw.githubusercontent.com/stubi7/nartnik/main/ChatGPT%20Image%2022.%20jul.%202025%2C%2016_38_25.png"
                  alt="Nartnik Avto Storitve Logo"
                  className="h-32 w-auto"
                />
              </button>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => onNavigate('home')} 
                className="relative hover:text-yellow-400 transition-colors duration-200 pb-1"
              >
                Domov
              </button>
              <button 
                onClick={() => onNavigate('services')} 
                className="relative hover:text-yellow-400 transition-colors duration-200 pb-1"
              >
                Storitve
              </button>
              <button 
                onClick={() => onNavigate('about')} 
                className="relative hover:text-yellow-400 transition-colors duration-200 pb-1"
              >
                O nas
              </button>
              <div className="relative pb-1">
                <a href="#kontakt" className="text-yellow-400">Kontakt</a>
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-400 transition-all duration-300"></div>
              </div>
              <button onClick={() => window.location.href = 'tel:+38640898252'} className="flex items-center px-4 py-2 border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black transition-all duration-200">
                <Phone className="h-4 w-4 mr-1" />
                +386 40 898 252
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button onClick={toggleMenu} className="text-white hover:text-yellow-400">
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-gray-800 bg-black">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <button onClick={onBack} className="block px-3 py-2 hover:text-yellow-400 transition-colors duration-200 w-full text-left">Domov</button>
                <button onClick={onBack} className="block px-3 py-2 hover:text-yellow-400 transition-colors duration-200 w-full text-left">Storitve</button>
                <button onClick={onBack} className="block px-3 py-2 hover:text-yellow-400 transition-colors duration-200 w-full text-left">O nas</button>
                <a href="#kontakt" className="block px-3 py-2 text-yellow-400">Kontakt</a>
                <a href="tel:+38640898252" className="flex items-center px-3 py-2 text-yellow-400 hover:text-yellow-300 transition-colors duration-200">
                  <Phone className="h-4 w-4 mr-2" />
                  +386 40 898 252
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Header */}
      <div className="bg-black py-12 pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-white mb-6">
              <span className="bg-yellow-400 text-black px-2">Kontakt</span>
            </h1>
          </div>
        </div>
      </div>

      {/* Contact Information Cards */}

      {/* Contact Form Section */}
      <div className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Pošljite nam <span className="bg-yellow-400 text-black px-1">Sporočilo</span></h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Information Card */}
            <div className="lg:col-span-1">
              <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-2xl p-8 text-black h-fit sticky top-24">
                <h3 className="text-2xl font-bold mb-8">Kontaktni Podatki</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-black bg-opacity-20 rounded-full p-3">
                      <Phone className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">Telefon</h4>
                      <a href="tel:+38640898252" className="text-black hover:text-gray-800 transition-colors font-medium">
                        +386 40 898 252
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-black bg-opacity-20 rounded-full p-3">
                      <Mail className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">E-pošta</h4>
                      <a href="mailto:jernej.nartnik@gmail.com" className="text-black hover:text-gray-800 transition-colors font-medium">
                        jernej.nartnik@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-black bg-opacity-20 rounded-full p-3">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">Lokacija</h4>
                      <p className="text-black font-medium">
                        Bevke 56<br />
                        1358 Log pri Brezovici<br />
                        Slovenija
                      </p>
                      <p className="text-sm text-black text-opacity-80 mt-1">Brezplačno parkiranje</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-black bg-opacity-20 rounded-full p-3">
                      <Clock className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">Delovni čas</h4>
                      <div className="text-black font-medium space-y-1">
                        <p>Pon-Pet: 8:00 - 18:00</p>
                        <p>Sobota: 8:00 - 14:00</p>
                        <p>Nedelja: Zaprto</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-black bg-opacity-50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800">
                <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-300 mb-2">
                    Ime *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    required
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all duration-200"
                    placeholder="Vaše ime"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-300 mb-2">
                    Priimek *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    required
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all duration-200"
                    placeholder="Vaš priimek"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    E-pošta *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all duration-200"
                    placeholder="vasa.eposta@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                    Telefon
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all duration-200"
                    placeholder="+386 XX XXX XXX"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="service" className="block text-sm font-medium text-gray-300 mb-2">
                  Vrsta storitve
                </label>
                <select
                  id="service"
                  name="service"
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all duration-200"
                >
                  <option value="">Izberite storitev</option>
                  <option value="popravila-toca">Popravila poškodb po toči</option>
                  <option value="popravila-udrtine">Popravila udrtin brez lakiranja</option>
                  <option value="karoserijska">Karoserijska popravila</option>
                  <option value="vulkanizerstvo">Vulkanizerstvo</option>
                  <option value="diagnostika">Diagnostika vozila</option>
                  <option value="redni-servis">Redni servis</option>
                  <option value="tehnični-pregled">Tehnični pregled</option>
                  <option value="zavarovalniška">Zavarovalniška popravila</option>
                  <option value="drugo">Drugo</option>
                </select>
              </div>

              <div>
                <label htmlFor="urgency" className="block text-sm font-medium text-gray-300 mb-2">
                  Nujnost
                </label>
                <select
                  id="urgency"
                  name="urgency"
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all duration-200"
                >
                  <option value="">Izberite nujnost</option>
                  <option value="nizka">Nizka - lahko počakam</option>
                  <option value="srednja">Srednja - v nekaj dneh</option>
                  <option value="visoka">Visoka - čim prej</option>
                  <option value="nujna">Nujna - danes</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Sporočilo *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all duration-200 resize-vertical"
                  placeholder="Opišite vašo težavo ali potrebo. Vključite informacije o vozilu (znamka, model, letnik) in podrobnosti o problemu..."
                />
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="privacy"
                  name="privacy"
                  required
                  className="w-5 h-5 text-yellow-400 bg-gray-900 border-gray-600 rounded focus:ring-yellow-400 focus:ring-2"
                />
                <label htmlFor="privacy" className="ml-2 text-sm text-gray-300">
                  Strinjam se z obdelavo osebnih podatkov za namen odgovora na povpraševanje *
                </label>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="newsletter"
                  name="newsletter"
                  className="w-5 h-5 text-yellow-400 bg-gray-900 border-gray-600 rounded focus:ring-yellow-400 focus:ring-2"
                />
                <label htmlFor="newsletter" className="ml-2 text-sm text-gray-300">
                  Želim prejemati novice in posebne ponudbe (neobvezno)
                </label>
              </div>
              
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-black px-8 py-4 text-lg font-semibold hover:from-yellow-500 hover:to-yellow-600 transition-all duration-200 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Pošlji sporočilo
              </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>



      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
            <div className="col-span-1 md:col-span-2 space-y-6 p-6 border border-gray-700 rounded-lg">
              <div className="flex items-center mb-4">
                <img 
                  src="https://raw.githubusercontent.com/stubi7/nartnik/main/ChatGPT%20Image%2022.%20jul.%202025%2C%2016_38_25.png"
                  alt="Nartnik Avto Storitve Logo"
                  className="h-16 w-auto mr-3"
                />
                <div>
                  <div className="text-2xl font-bold">NARTNIK</div>
                  <div className="text-sm text-yellow-400 font-medium">Avto Storitve</div>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed max-w-md">
                Vaš zanesljiv partner za vse avtomobilske storitve. 
                Profesionalnost, kakovost in zanesljivost.
              </p>
              <div className="flex space-x-4 pt-4">
                <a href="tel:+38640898252" className="bg-gray-800 hover:bg-yellow-400 hover:text-black p-3 rounded-full transition-all duration-300 group">
                  <Phone className="h-5 w-5 text-yellow-400 group-hover:text-black" />
                </a>
                <a href="mailto:jernej.nartnik@gmail.com" className="bg-gray-800 hover:bg-yellow-400 hover:text-black p-3 rounded-full transition-all duration-300 group">
                  <Mail className="h-5 w-5 text-yellow-400 group-hover:text-black" />
                </a>
                <a href="https://www.instagram.com/avtostoritvenartnik/" target="_blank" rel="noopener noreferrer" className="bg-gray-800 hover:bg-gradient-to-br hover:from-purple-500 hover:to-pink-500 p-3 rounded-full transition-all duration-300 group">
                  <svg className="h-5 w-5 text-yellow-400 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
              </div>
            </div>

            <div className="p-6 border border-gray-700 rounded-lg">
              <h4 className="text-lg font-bold mb-6 text-yellow-400">Storitve</h4>
              <ul className="space-y-3 text-gray-300">
                <li><button onClick={() => onNavigate('services')} className="hover:text-yellow-400 transition-colors duration-200 flex items-center group">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                  Popravila po toči
                </button></li>
                <li><button onClick={() => onNavigate('services')} className="hover:text-yellow-400 transition-colors duration-200 flex items-center group">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                  Karoserijska dela
                </button></li>
                <li><button onClick={() => onNavigate('services')} className="hover:text-yellow-400 transition-colors duration-200 flex items-center group">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                  Vulkanizerstvo
                </button></li>
                <li><button onClick={() => onNavigate('services')} className="hover:text-yellow-400 transition-colors duration-200 flex items-center group">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                  Diagnostika
                </button></li>
              </ul>
            </div>

            <div className="p-6 border border-gray-700 rounded-lg">
              <h4 className="text-lg font-bold mb-6 text-yellow-400">Delovni čas</h4>
              <div className="space-y-3 text-gray-300">
                <div className="flex justify-between items-center">
                  <span>Pon - Pet:</span>
                  <span className="font-medium">8.00 - 17.00</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Sobota:</span>
                  <span className="font-medium">Po dogovoru</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Nedelja:</span>
                  <span className="font-medium text-red-400">Zaprto</span>
                </div>
              </div>
            </div>

            <div className="p-6 border border-gray-700 rounded-lg">
              <h4 className="text-lg font-bold mb-6 text-yellow-400">Kontakt</h4>
              <div className="space-y-3 text-gray-300">
                <div className="space-y-1">
                  <p className="font-medium">Bevke 56</p>
                  <p>1358 Log pri Brezovici</p>
                  <p>Slovenija</p>
                </div>
                <div className="space-y-2 pt-2">
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-gray-400 text-sm">
                &copy; 2025 Nartnik Avto Storitve. Vse pravice pridržane.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ContactPage;