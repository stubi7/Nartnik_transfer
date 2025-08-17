import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Wrench, Car, Shield, Clock, Menu, X } from 'lucide-react';
import ServicesPage from './components/ServicesPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [openDropdowns, setOpenDropdowns] = useState<{[key: string]: boolean}>({});
  const [currentPage, setCurrentPage] = useState<'home' | 'services' | 'about' | 'contact'>('home');

  useEffect(() => {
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

  const toggleDropdown = (service: string) => {
    setOpenDropdowns(prev => ({
      ...prev,
      [service]: !prev[service]
    }));
  };

  const navigateToPage = (page: 'home' | 'services' | 'about' | 'contact') => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
    console.log('Navigating to:', page); // Debug log
  };

  if (currentPage === 'services') {
    return <ServicesPage onNavigate={navigateToPage} />;
  }

  if (currentPage === 'about') {
    return <AboutPage onNavigate={navigateToPage} />;
  }

  if (currentPage === 'contact') {
    return <ContactPage onNavigate={navigateToPage} />;
  }

  // Debug log for current page
  console.log('Current page:', currentPage);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 text-white z-50 border-0 transition-all duration-300 ${
        isScrolled ? 'bg-black shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center">
              <button onClick={() => navigateToPage('home')} className="flex items-center">
                <img 
                  src="https://raw.githubusercontent.com/stubi7/nartnik/main/Nartnik_Logo.png"
                  alt="Nartnik Avto Storitve Logo"
                  className="h-20 w-auto"
                />
              </button>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => navigateToPage('home')} 
                className={`relative hover:text-yellow-400 transition-colors duration-200 pb-1 ${
                  currentPage === 'home' ? 'text-yellow-400' : ''
                }`}
              >
                Domov
                {currentPage === 'home' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-400 transition-all duration-300"></div>
                )}
              </button>
              <button 
                onClick={() => navigateToPage('services')} 
                className={`relative hover:text-yellow-400 transition-colors duration-200 pb-1 ${
                  currentPage === 'services' ? 'text-yellow-400' : ''
                }`}
              >
                Storitve
                {currentPage === 'services' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-400 transition-all duration-300"></div>
                )}
              </button>
              <button 
                onClick={() => navigateToPage('about')} 
                className={`relative hover:text-yellow-400 transition-colors duration-200 pb-1 ${
                  currentPage === 'about' ? 'text-yellow-400' : ''
                }`}
              >
                O nas
                {currentPage === 'about' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-400 transition-all duration-300"></div>
                )}
              </button>
              <button 
                onClick={() => navigateToPage('contact')} 
                className={`relative hover:text-yellow-400 transition-colors duration-200 pb-1 ${
                  currentPage === 'contact' ? 'text-yellow-400' : ''
                }`}
              >
                Kontakt
                {currentPage === 'contact' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-400 transition-all duration-300"></div>
                )}
              </button>
              <button onClick={() => window.location.href = 'tel:+38640898252'} className="flex items-center px-4 py-2 border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black transition-all duration-200 rounded-lg">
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
                <button onClick={() => navigateToPage('home')} className="block px-3 py-2 hover:text-yellow-400 transition-colors duration-200 w-full text-left">Domov</button>
                <button onClick={() => navigateToPage('services')} className="block px-3 py-2 hover:text-yellow-400 transition-colors duration-200 w-full text-left">Storitve</button>
                <button onClick={() => navigateToPage('about')} className="block px-3 py-2 hover:text-yellow-400 transition-colors duration-200 w-full text-left">O nas</button>
                <button onClick={() => navigateToPage('contact')} className="block px-3 py-2 hover:text-yellow-400 transition-colors duration-200 w-full text-left">Kontakt</button>
                <a href="tel:+38640898252" className="flex items-center px-3 py-2 text-yellow-400 hover:text-yellow-300 transition-colors duration-200">
                  <Phone className="h-4 w-4 mr-2" />
                  +386 40 898 252
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen bg-black pt-20">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('/1137825.jpg')`
          }}
        />
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-left text-white px-4 max-w-7xl mx-auto w-full">
            <div className="max-w-2xl">
              <div className="mb-6">
                <div className="mb-0 -mt-8">
                  <img 
                    src="https://raw.githubusercontent.com/stubi7/nartnik/main/Nartnik_Logo.png"
                    alt="Nartnik Avto Storitve Logo"
                   className="w-auto"
                   style={{ height: '10.125rem' }}
                  />
                </div>
              </div>
              <div className="mt-6 mb-12">
                <h3 className="text-3xl text-white mb-6 italic font-bold -mt-3">
                  Hitrost, Zanesljivost in Strokovnost<br />
                  že od 2015
                </h3>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <button 
                  onClick={() => window.location.href = 'tel:+38640898252'}
                  className="bg-yellow-400 text-black px-8 py-4 text-lg font-semibold hover:bg-yellow-500 transition-colors duration-200"
                >
                  Pokličite nas
                </button>
                <button 
                  onClick={() => navigateToPage('services')}
                  className="border-2 border-yellow-400 text-yellow-400 px-8 py-4 text-lg font-semibold hover:bg-yellow-400 hover:text-black transition-colors duration-200"
                >
                  Naše storitve
                </button>
              </div>
              
              <div className="mt-8">
                <h4 className="text-xl font-semibold text-white mb-4">Specializirani smo za:</h4>
                <ul className="text-gray-300 space-y-2">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></span>
                    Odpravo udrtin brez lakiranja (PDR)
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></span>
                    Popravila poškodb po toči
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></span>
                    Sanacijo karambolov
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></span>
                    Vulkanizerstvo
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Insurance Companies Section */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Sodelujemo <span className="bg-yellow-400 text-black px-1">z Vsemi</span> Zavarovalnicami</h2>
          </div>
          
          <div className="relative overflow-hidden">
            <div className="flex animate-scroll-smooth items-center space-x-12">
              <div className="w-40 h-20 bg-white rounded-lg flex items-center justify-center flex-shrink-0 p-3">
                <img 
                  src="https://github.com/stubi7/nartnik/raw/main/Assicurazioni_Generali_logo.svg-removebg-preview.png" 
                  alt="Generali" 
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div className="w-40 h-20 bg-white rounded-lg flex items-center justify-center flex-shrink-0 p-3">
                <img 
                  src="https://raw.githubusercontent.com/stubi7/nartnik/main/AZ_Logo_positive_RGB-removebg-preview.png" 
                  alt="AZ Zavarovalnica" 
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div className="w-40 h-20 bg-white rounded-lg flex items-center justify-center flex-shrink-0 p-3">
                <img 
                  src="https://raw.githubusercontent.com/stubi7/nartnik/main/croatia-zavarovanje-LOGOTIP___kopija-removebg-preview.png" 
                  alt="Croatia Osiguranje" 
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div className="w-40 h-20 bg-white rounded-lg flex items-center justify-center flex-shrink-0 p-3">
                <img 
                  src="https://raw.githubusercontent.com/stubi7/nartnik/main/images.png" 
                  alt="Insurance Company" 
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div className="w-40 h-20 bg-white rounded-lg flex items-center justify-center flex-shrink-0 p-3">
                <img 
                  src="https://raw.githubusercontent.com/stubi7/nartnik/main/Grawe_logo-removebg-preview.png" 
                  alt="Grawe" 
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              
              <div className="w-40 h-20 bg-white rounded-lg flex items-center justify-center flex-shrink-0 p-3">
                <img 
                  src="https://raw.githubusercontent.com/stubi7/nartnik/main/AZ_Logo_positive_RGB-removebg-preview.png" 
                  alt="AZ Zavarovalnica" 
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div className="w-40 h-20 bg-white rounded-lg flex items-center justify-center flex-shrink-0 p-3">
                <img 
                  src="https://raw.githubusercontent.com/stubi7/nartnik/main/croatia-zavarovanje-LOGOTIP___kopija-removebg-preview.png" 
                  alt="Croatia Osiguranje" 
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div className="w-40 h-20 bg-white rounded-lg flex items-center justify-center flex-shrink-0 p-3">
                <img 
                  src="https://raw.githubusercontent.com/stubi7/nartnik/main/images.png" 
                  alt="Insurance Company" 
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              
              <div className="w-40 h-20 bg-white rounded-lg flex items-center justify-center flex-shrink-0 p-3">
                <img 
                  src="https://raw.githubusercontent.com/stubi7/nartnik/main/AZ_Logo_positive_RGB-removebg-preview.png" 
                  alt="AZ Zavarovalnica" 
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div className="w-40 h-20 bg-white rounded-lg flex items-center justify-center flex-shrink-0 p-3">
                <img 
                  src="https://raw.githubusercontent.com/stubi7/nartnik/main/croatia-zavarovanje-LOGOTIP___kopija-removebg-preview.png" 
                  alt="Croatia Osiguranje" 
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div className="w-40 h-20 bg-white rounded-lg flex items-center justify-center flex-shrink-0 p-3">
                <img 
                  src="https://raw.githubusercontent.com/stubi7/nartnik/main/images.png" 
                  alt="Insurance Company" 
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image Section */}
            <div className="relative">
              <img 
                src="https://raw.githubusercontent.com/stubi7/nartnik/main/toca9.jpg"
                alt="Avto servis Nartnik na Vrhniki"
                className="rounded-lg w-full h-96 object-cover"
              />
            </div>

            {/* Content Section */}
            <div className="text-white">
              <h2 className="text-4xl font-bold mb-8">Avto Storitve <span className="bg-yellow-400 text-black px-1">Nartnik</span></h2>
              <h3 className="text-2xl font-bold text-yellow-400 mb-6">Popolna odprava poškodb – strokovno in brez sledi</h3>
              
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                Avtomobilski servis Nartnik v Logu pri Brezovici nudi celovite avto storitve za popravila vozil vseh znamk. 
                Specializirani smo za popravila poškodb po toči, PDR tehniko brez lakiranja, karoserijska dela in vulkanizerstvo.
              </p>
              
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                Naš servis zagotavlja kakovostno popravilo vozil. 
                Sodelujemo z vsemi zavarovalnicami in izvajamo zavarovalniška popravila vozil z garancijo na opravljeno delo.
              </p>
              
              <div className="bg-gray-900 bg-opacity-50 p-6 rounded-lg mb-8">
                <p className="text-lg text-gray-300 mb-3 flex items-center">
                  <span className="text-2xl mr-3">📞</span>
                  <span>Rezervirajte termin: <a href="tel:+38640898252" className="text-yellow-400 hover:text-yellow-300 transition-colors">+386 40 898 252</a></span>
                </p>
                <p className="text-lg text-gray-300 flex items-center">
                  <span className="text-2xl mr-3">📍</span>
                  <span>Dostopno iz Ljubljane, Vrhnike in okolice.</span>
                </p>
              </div>
              <button 
                onClick={() => navigateToPage('contact')}
                className="bg-yellow-400 text-black px-8 py-4 text-lg font-semibold hover:bg-yellow-500 transition-colors duration-200"
              >
                Kontaktirajte nas
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-black text-white relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed opacity-30"
          style={{
            backgroundImage: `url('https://raw.githubusercontent.com/stubi7/nartnik/main/20241129_124211-Photoroom.png')`
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12">
            <div className="relative z-10 text-center">
              <h2 className="text-4xl font-bold text-white mb-4">Naše Storitve</h2>
              <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
                Vsak avtomobil ima svojo zgodbo. Mi smo tukaj, da jo obnovimo do popolnosti. 
                Z desetletnimi izkušnjami, najsodobnejšo opremo in strastjo do detajlov 
                vračamo vašemu vozilu prvotni sijaj - brez kompromisov, z garancijo.
              </p>
              <button 
                onClick={() => navigateToPage('services')}
                className="bg-yellow-400 text-black px-8 py-4 text-lg font-semibold hover:bg-yellow-500 transition-colors duration-200"
              >
                Vse storitve
              </button>
            </div>
            
            <div className="relative z-10 space-y-4 max-w-4xl mx-auto">
              <div className="border-b border-gray-600 pb-4">
                <div 
                  className="flex justify-between items-center cursor-pointer hover:text-yellow-400 transition-colors"
                  onClick={() => toggleDropdown('toca')}
                >
                  <span className="text-lg font-medium">Popravila Poškodb po Toči</span>
                  <span className="text-2xl">{openDropdowns.toca ? '−' : '+'}</span>
                </div>
                <div className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openDropdowns.toca ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="mt-4 pl-4 text-gray-300">
                    <p className="mb-2">Specializiramo se za popravila poškodb, ki jih povzroči toča na karoseriji vozila.</p>
                    <p className="mb-2">Uporabljamo najnovejše tehnike brez potrebe po lakiranju celotnih panelov.</p>
                    <p>Hitro in stroškovno učinkovito obnovimo prvotni videz vašega vozila.</p>
                  </div>
                </div>
              </div>
              <div className="border-b border-gray-600 pb-4">
                <div 
                  className="flex justify-between items-center cursor-pointer hover:text-yellow-400 transition-colors"
                  onClick={() => toggleDropdown('udrtine')}
                >
                  <span className="text-lg font-medium">Popravila Udrtin Brez Lakiranja</span>
                  <span className="text-2xl">{openDropdowns.udrtine ? '−' : '+'}</span>
                </div>
                <div className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openDropdowns.udrtine ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="mt-4 pl-4 text-gray-300">
                    <p className="mb-2">Profesionalno odstranjevanje udrtin z naprednimi tehnikami PDR (Paintless Dent Repair).</p>
                    <p className="mb-2">Ohranjamo originalno barvo in vrednost vozila brez potrebe po lakiranju.</p>
                    <p>Idealno za manjše udrtine od parkiranja, toče ali drugih manjših poškodb.</p>
                  </div>
                </div>
              </div>
              <div className="border-b border-gray-600 pb-4">
                <div 
                  className="flex justify-between items-center cursor-pointer hover:text-yellow-400 transition-colors"
                  onClick={() => toggleDropdown('karoserija')}
                >
                  <span className="text-lg font-medium">Karoserijska Popravila</span>
                  <span className="text-2xl">{openDropdowns.karoserija ? '−' : '+'}</span>
                </div>
                <div className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openDropdowns.karoserija ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="mt-4 pl-4 text-gray-300">
                    <p className="mb-2">Celovita karoserijska popravila od manjših prask do večjih poškodb.</p>
                    <p className="mb-2">Kvalitetno lakiranje z uporabo originalnih barv in materialov.</p>
                    <p>Obnovimo vaše vozilo v tovarniško stanje z garancijo na opravljeno delo.</p>
                  </div>
                </div>
              </div>
              <div className="border-b border-gray-600 pb-4">
                <div 
                  className="flex justify-between items-center cursor-pointer hover:text-yellow-400 transition-colors"
                  onClick={() => toggleDropdown('vulkanizerstvo')}
                >
                  <span className="text-lg font-medium">Vulkanizerstvo</span>
                  <span className="text-2xl">{openDropdowns.vulkanizerstvo ? '−' : '+'}</span>
                </div>
                <div className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openDropdowns.vulkanizerstvo ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="mt-4 pl-4 text-gray-300">
                    <p className="mb-2">Popolna vulkanizerska storitev - od menjave pnevmatik do popravil.</p>
                    <p className="mb-2">Menjava in balansiranje pnevmatik in sezonska menjava pnevmatik.</p>
                    <p>Svetovanje pri izbiri pnevmatik za različne vozne razmere in stile vožnje.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Zakaj <span className="bg-yellow-400 text-black px-1">izbrati</span> nas</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Top Left */}
            <div className="bg-gray-900 rounded-lg p-8 border border-gray-800 hover:bg-gray-800 transition-colors duration-200">
              <div className="bg-yellow-400 text-black px-4 py-2 inline-block mb-6">
                <h3 className="text-xl font-bold">Garancija na Zadovoljstvo</h3>
              </div>
              <p className="text-gray-300 leading-relaxed mb-4">
                Pri nas je zadovoljstvo strank na prvem mestu – zato na vsako opravljeno delo nudimo garancijo zadovoljstva. Vsako popravilo izvedemo tako, da se k nam z veseljem vrnete. Poslušamo vaše želje in jih uresničimo do zadnje podrobnosti.
              </p>
            </div>

            {/* Top Right */}
            <div className="bg-gray-900 rounded-lg p-8 border border-gray-800 hover:bg-gray-800 transition-colors duration-200">
              <div className="bg-yellow-400 text-black px-4 py-2 inline-block mb-6">
                <h3 className="text-xl font-bold">Sodelovanje z Vsemi Zavarovalnicami</h3>
              </div>
              <p className="text-gray-300 leading-relaxed mb-4">
                Vaša varnost in udobje sta na prvem mestu – zato sodelujemo z vsemi zavarovalnicami, da vam omogočimo hitro in brezskrbno rešitev. Vsako škodo obravnavamo tako, da se lahko zanesete na hiter in transparenten postopek.
              </p>
            </div>

            {/* Bottom Left */}
            <div className="bg-gray-900 rounded-lg p-8 border border-gray-800 hover:bg-gray-800 transition-colors duration-200">
              <div className="bg-yellow-400 text-black px-4 py-2 inline-block mb-6">
                <h3 className="text-xl font-bold">Kakovostne Storitve</h3>
              </div>
              <p className="text-gray-300 leading-relaxed mb-4">
                Pri nas je kakovost nepogojna – zato vsako storitev izvajamo s skrbjo in natančnostjo. Vaše zaupanje si želimo zaslužiti z odličnimi rezultati, zato ne popustimo, dokler niste popolnoma zadovoljni. Vaše potrebe so naša prioriteta, zato vse opravimo do potankosti.
              </p>
            </div>

            {/* Bottom Right */}
            <div className="bg-gray-900 rounded-lg p-8 border border-gray-800 hover:bg-gray-800 transition-colors duration-200">
              <div className="bg-yellow-400 text-black px-4 py-2 inline-block mb-6">
                <h3 className="text-xl font-bold">Izkušeni Serviserji</h3>
              </div>
              <p className="text-gray-300 leading-relaxed mb-4">
                Naša prednost so leta izkušenj, zato nam lahko zaupate vsako popravilo ali servis. Naši strokovnjaki poznajo vaše vozilo in vedo, kako hitro ter trajno odpraviti vsako težavo. Vi nam zaupate, mi pa vam povrnemo z vrhunsko storitvijo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Kje se <span className="bg-yellow-400 text-black px-1">Nahajamo</span></h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Location Text */}
            <div>
              <div className="bg-gray-800 p-4 rounded-lg mb-6">
                <h4 className="text-yellow-400 font-semibold mb-2">Naslov:</h4>
                <a 
                  href="https://www.google.com/maps/place/Bevke,+1358+Bevke,+Slovenia/@45.9787734,14.3577691,17z/data=!3m1!4b1!4m6!3m5!1s0x477ad46b8e062aab:0xa45f11afbf3161f9!8m2!3d45.9787734!4d14.360344!16s%2Fg%2F1tzvvcy8?entry=ttu&g_ep=EgoyMDI1MDcyMC4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-yellow-400 hover:text-yellow-300 transition-colors duration-200 underline decoration-2 underline-offset-2 hover:underline-offset-4 font-medium"
                >
                  <MapPin className="h-4 w-4 mr-2" />
                  Bevke 56, 1358 Log pri Brezovici, Slovenija
                  <svg className="h-4 w-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
              <div className="space-y-4 text-gray-300">
                <p className="leading-relaxed">
                  Naš servis se nahaja v Logu pri Brezovici, kar omogoča 
                  enostaven dostop iz Vrhnike, Ljubljane in okoliških krajev.
                </p>
                <p className="leading-relaxed">
                  Pred našim servisom je na voljo dovolj brezplačnih parkirnih mest, 
                  tako da se vam ni treba skrbeti za parkiranje med obiskom. 
                  Nahajamo se v neposredni bližini glavnih prometnih povezav.
                </p>
              </div>
            </div>

            {/* Map Image */}
            <div className="relative">
              <img 
                src="https://raw.githubusercontent.com/stubi7/nartnik/main/Posnetek%20zaslona%202025-07-22%20125012.png"
                alt="Lokacija Avto Storitve Nartnik v Logu pri Brezovici"
                className="rounded-lg w-full aspect-square object-contain shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              <span className="bg-yellow-400 text-black px-2">Kontakt</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors duration-200">
              <Phone className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Telefon</h3>
              <a href="tel:+38640898252" className="text-yellow-400 hover:text-yellow-300 text-lg">
                +386 40 898 252
              </a>
            </div>

            <div className="text-center p-8 bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors duration-200">
              <Mail className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">E-pošta</h3>
              <a href="mailto:jernej.nartnik@gmail.com" className="text-yellow-400 hover:text-yellow-300 text-lg">
                jernej.nartnik@gmail.com
              </a>
            </div>

            <div className="text-center p-8 bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors duration-200">
              <MapPin className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Lokacija</h3>
              <a 
                href="https://www.google.com/maps/place/Bevke,+1358+Bevke,+Slovenia/@45.9787734,14.3577691,17z/data=!3m1!4b1!4m6!3m5!1s0x477ad46b8e062aab:0xa45f11afbf3161f9!8m2!3d45.9787734!4d14.360344!16s%2Fg%2F1tzvvcy8?entry=ttu&g_ep=EgoyMDI1MDcyMC4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="text-yellow-400 hover:text-yellow-300 transition-colors duration-200 underline decoration-2 underline-offset-2 hover:underline-offset-4 font-medium inline-flex items-center"
              >
                <MapPin className="h-4 w-4 mr-2" />
                Bevke 56<br />
                1358 Log pri Brezovici<br />
                Slovenija
                <svg className="h-4 w-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="mt-16 max-w-2xl mx-auto">
            <div className="bg-gray-900 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-white mb-6 text-center">Pošljite nam sporočilo</h3>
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
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-colors"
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
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-colors"
                      placeholder="Vaš priimek"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    E-pošta *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-colors"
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
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-colors"
                    placeholder="+386 XX XXX XXX"
                  />
                </div>
                
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-gray-300 mb-2">
                    Vrsta storitve
                  </label>
                  <select
                    id="service"
                    name="service"
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-colors"
                  >
                    <option value="">Izberite storitev</option>
                    <option value="popravila-toca">Popravila poškodb po toči</option>
                    <option value="popravila-udrtine">Popravila udrtin brez lakiranja</option>
                    <option value="karoserijska">Karoserijska popravila</option>
                    <option value="vulkanizerstvo">Vulkanizerstvo</option>
                    <option value="drugo">Drugo</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Sporočilo *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-colors resize-vertical"
                    placeholder="Kako Vam lahko pomagamo?"
                  />
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="privacy"
                    name="privacy"
                    required
                    className="w-4 h-4 text-yellow-400 bg-gray-800 border-gray-700 rounded focus:ring-yellow-400 focus:ring-2"
                  />
                  <label htmlFor="privacy" className="ml-2 text-sm text-gray-300">
                    Strinjam se z obdelavo osebnih podatkov za namen odgovora na povpraševanje *
                  </label>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-yellow-400 text-black px-8 py-4 text-lg font-semibold hover:bg-yellow-500 transition-colors duration-200 rounded-lg"
                >
                  Pošlji sporočilo
                </button>
              </form>
            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-1 md:col-span-2 space-y-6 p-6 border border-gray-700 rounded-lg">
              <div className="flex items-center justify-center mb-4">
                <img 
                  src="https://raw.githubusercontent.com/stubi7/nartnik/main/Nartnik_Logo.png"
                  alt="Nartnik Avto Storitve Logo"
                  className="h-12 w-auto"
                />
              </div>
              <p className="text-gray-300 leading-relaxed max-w-md">
                Vaš zanesljiv partner za vse avtomobilske storitve. 
                Profesionalnost, kakovost in zanesljivost že več kot 10 let.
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
                <li><button onClick={() => navigateToPage('services')} className="hover:text-yellow-400 transition-colors duration-200 flex items-center group text-left">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                  Odprava udrtin brez lakiranja (PDR)
                </button></li>
                <li><button onClick={() => navigateToPage('services')} className="hover:text-yellow-400 transition-colors duration-200 flex items-center group text-left">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                  Popravila poškodb po toči
                </button></li>
                <li><button onClick={() => navigateToPage('services')} className="hover:text-yellow-400 transition-colors duration-200 flex items-center group text-left">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                  Sanacija karambolov
                </button></li>
                <li><button onClick={() => navigateToPage('services')} className="hover:text-yellow-400 transition-colors duration-200 flex items-center group text-left">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                  Vulkanizerstvo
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
}

export default App;