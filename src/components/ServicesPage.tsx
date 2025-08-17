import React from 'react';
import { ArrowLeft, Car, Wrench, Paintbrush, ShipWheel as Wheel, Phone, Mail, Menu, X } from 'lucide-react';

interface ServicesPageProps {
  onNavigate: (page: 'home' | 'services' | 'about' | 'contact') => void;
}

const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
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

  const services = [
    {
      id: 'pdr',
      title: 'Odprava Udrtin Brez Lakiranja (PDR)',
      icon: <Car className="h-12 w-12 text-yellow-400" />,
      image: 'https://raw.githubusercontent.com/stubi7/nartnik/main/park1.jpg',
      description: 'Profesionalno odstranjevanje udrtin z naprednimi PDR (Paintless Dent Repair) tehnikami. Naša metoda omogoča popolno obnovitev karoserije brez potrebe po lakiranju, kar ohranja originalno barvo in vrednost vašega vozila.',
      features: [
        'Ohranjamo originalno barvo vozila',
        'Brez potrebe po lakiranju',
        'Ohranjamo vrednost vozila',
        'Idealno za manjše udrtine od parkiranja ali toče',
        'Hitra izvedba - običajno v istem dnevu',
        'Stroškovno učinkovita rešitev'
      ]
    },
    {
      id: 'toca',
      title: 'Popravila Poškodb po Toči',
      icon: <Wrench className="h-12 w-12 text-yellow-400" />,
      image: 'https://raw.githubusercontent.com/stubi7/nartnik/main/to%C4%8Da1.jpg',
      description: 'Specializiramo se za popravila poškodb po toči z najnovejšimi tehnikami brez lakiranja. Naši strokovnjaki z večletnimi izkušnjami zagotavljajo hitro in kakovostno obnovitev vašega vozila.',
      features: [
        'Popravila brez lakiranja celotnih panelov',
        'Hitro in stroškovno učinkovito',
        'Ohranjamo tovarniško barvo',
        'Direktno obračunavanje z zavarovalnicami',
        'Brezplačna ocena škode',
        'Garancija na opravljeno delo'
      ]
    },
    {
      id: 'karambol',
      title: 'Sanacija Karambolov',
      icon: <Paintbrush className="h-12 w-12 text-yellow-400" />,
      image: 'https://raw.githubusercontent.com/stubi7/nartnik/main/kar1.jpg',
      description: 'Celovito popravilo vozil po prometnih nesrečah in karambolih. Od manjših prask do večjih poškodb karoserije - poskrbimo za popolno obnovitev vašega vozila v tovarniško stanje.',
      features: [
        'Popravilo poškodb po prometnih nesrečah',
        'Karoserijska in lakarska dela',
        'Direktno sodelovanje z zavarovalnicami',
        'Popolna obnova vozila v tovarniško stanje',
        'Uporaba originalnih rezervnih delov',
        'Profesionalno lakiranje z UV kabino'
      ]
    },
    {
      id: 'vulkanizerstvo',
      title: 'Vulkanizerstvo',
      icon: <Wheel className="h-12 w-12 text-yellow-400" />,
      image: 'https://raw.githubusercontent.com/stubi7/nartnik/main/vulk3.jpg',
      description: 'Kompletne vulkanizerske storitve za osebna in gospodarska vozila z uporabo najnovejše opreme. Storitve segajo od menjave in balansiranja pnevmatik do računalniške geometrije podvozja. Strokovno svetovanje pri izbiri pnevmatik zagotavlja optimalno varnost in udobje vožnje v vseh vremenskih razmerah.',
      description: 'Kompletne vulkanizerske storitve za osebna in gospodarska vozila z uporabo najnovejše opreme. Strokovno svetovanje pri izbiri pnevmatik zagotavlja optimalno varnost in udobje vožnje v vseh vremenskih razmerah.',
      features: [
        'Menjava in balansiranje pnevmatik',
        'Strokovno svetovanje pri izbiri pnevmatik',
        'Popravila in zaplatiranje pnevmatik',
        'Shranjevanje sezonskih pnevmatik',
        'Prodaja zimskih in letnih pnevmatik'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-black text-white z-50 border-0">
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
              <div className="relative pb-1">
                <a href="#storitve" className="text-yellow-400">Storitve</a>
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-400 transition-all duration-300"></div>
              </div>
              <button 
                onClick={() => onNavigate('about')} 
                className="relative hover:text-yellow-400 transition-colors duration-200 pb-1"
              >
                O nas
              </button>
              <button 
                onClick={() => onNavigate('contact')} 
                className="relative hover:text-yellow-400 transition-colors duration-200 pb-1"
              >
                Kontakt
              </button>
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
                <button onClick={() => onNavigate('home')} className="block px-3 py-2 hover:text-yellow-400 transition-colors duration-200 w-full text-left">Domov</button>
                <a href="#storitve" className="block px-3 py-2 text-yellow-400">Storitve</a>
                <button onClick={() => onNavigate('about')} className="block px-3 py-2 hover:text-yellow-400 transition-colors duration-200 w-full text-left">O nas</button>
                <button onClick={() => onNavigate('contact')} className="block px-3 py-2 hover:text-yellow-400 transition-colors duration-200 w-full text-left">Kontakt</button>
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
              Naše <span className="bg-yellow-400 text-black px-2">Storitve</span>
            </h1>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 [&>*:last-child:nth-child(odd)]:lg:col-start-1 [&>*:last-child:nth-child(odd)]:lg:col-end-3 [&>*:last-child:nth-child(odd)]:lg:justify-self-center [&>*:last-child:nth-child(odd)]:lg:w-full [&>*:last-child:nth-child(odd)]:lg:max-w-[calc(50%-1.5rem)]">
            {services.map((service, index) => (
              <div key={service.id} className="bg-gray-900 overflow-hidden hover:bg-gray-800 transition-colors duration-300">
                {/* Service Image */}
                <div className="relative h-96 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>

                {/* Service Content */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                  <p className="text-gray-300 mb-4 leading-relaxed">{service.description}</p>
                  
                  <div className="space-y-2">
                    {service.features.slice(0, 4).map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start">
                        <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <p className="text-gray-300 text-sm leading-relaxed">{feature}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6">
                    <button
                      onClick={() => window.location.href = 'tel:+38640898252'}
                      className="bg-yellow-400 text-black px-6 py-3 font-semibold hover:bg-yellow-500 transition-colors duration-200"
                    >
                      Pokličite nas
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Potrebujete strokovno mnenje?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Naši strokovnjaki so vam na voljo za brezplačno oceno in svetovanje. 
            Pokličite nas ali se ustavite v našem servisu.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => window.location.href = 'tel:+38640898252'}
              className="bg-yellow-400 text-black px-8 py-4 text-lg font-semibold hover:bg-yellow-500 transition-colors duration-200"
            >
              Pokličite nas
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="border-2 border-yellow-400 text-yellow-400 px-8 py-4 text-lg font-semibold hover:bg-yellow-400 hover:text-black transition-colors duration-200"
            >
              Pišite nam
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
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

export default ServicesPage;