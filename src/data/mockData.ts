import { Product, Order, CustomerProfile, EmailNotification } from '../types';

const IMG = (seed: string) =>
  `https://images.unsplash.com/${seed}?auto=format&fit=crop&w=1200&q=80`;

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-tv-oled',
    name: 'TV OLED 55" 4K UHD Smart TV',
    subtitle: 'Dolby Vision IQ, 120 Hz, HDMI 2.1',
    category: 'tv-son',
    price: 1199,
    originalPrice: 1399,
    image: IMG('photo-1593359677879-a4bb92f829d1'),
    stock: 14,
    sku: 'EM-TV-5501',
    description: 'Téléviseur OLED 4K offrant des noirs parfaits, un contraste infini et une fluidité exceptionnelle pour le cinéma, le sport et le gaming. Compatible HDR10+, Dolby Vision et assistants vocaux.',
    features: [
      'Dalle OLED 55 pouces 4K (3840 × 2160), 120 Hz',
      '4 ports HDMI 2.1, eARC, VRR/ALLM pour consoles',
      'Dolby Vision IQ, Dolby Atmos, son 40 W',
      'Smart TV avec Netflix, Prime Video, Disney+, AirPlay 2'
    ],
    dimensions: '1228 × 708 × 46 mm (sans pied)',
    materials: 'Cadre aluminium brossé, pied métal',
    rating: 4.8,
    reviewsCount: 326,
    badge: 'Top vente'
  },
  {
    id: 'prod-lave-linge',
    name: 'Lave-linge hublot 9 kg 1400 trs/min',
    subtitle: 'Classe A, vapeur, départ différé',
    category: 'gros-electromenager',
    price: 549,
    originalPrice: 629,
    image: IMG('photo-1626806787461-102c1bfaaea1'),
    stock: 6,
    sku: 'EM-LL-0904',
    description: 'Lave-linge grande capacité idéal pour les familles. Programme vapeur anti-allergènes, moteur induction silencieux et tambour doux pour préserver vos textiles.',
    features: [
      'Capacité 9 kg, essorage 1400 tours/minute',
      'Classe énergétique A, 71 dB en essorage',
      'Programmes vapeur, rapide 15 min, laine & délicat',
      'Départ différé 24h, sécurité enfant, tambour 62 L'
    ],
    dimensions: '598 × 605 × 850 mm',
    materials: 'Hublot verre trempé, cuve inox',
    rating: 4.6,
    reviewsCount: 214,
    badge: 'Éco responsable'
  },
  {
    id: 'prod-smartphone',
    name: 'Smartphone 5G 256 Go - Noir Onyx',
    subtitle: 'Écran AMOLED 6,7", triple capteur 50 MP',
    category: 'smartphone',
    price: 799,
    originalPrice: 899,
    image: IMG('photo-1511707171634-5f897ff02aa9'),
    stock: 22,
    sku: 'EM-SP-256B',
    description: 'Un smartphone puissant et endurant avec écran AMOLED ultra lumineux, photo de nuit avancée et charge rapide. Parfait pour le quotidien comme pour la création de contenu.',
    features: [
      'Écran AMOLED 6,7" 120 Hz, Gorilla Glass',
      'Triple appareil photo 50 MP + ultra grand-angle + téléobjectif',
      'Batterie 5000 mAh, charge rapide 45 W',
      '5G, Wi-Fi 6E, NFC, double SIM, 256 Go'
    ],
    dimensions: '161 × 75 × 8,1 mm · 198 g',
    materials: 'Châssis aluminium, dos verre mat',
    rating: 4.7,
    reviewsCount: 541,
    badge: 'Bon plan -11%'
  },
  {
    id: 'prod-laptop',
    name: 'PC Portable 15,6" Intel Core i7 16 Go / 512 Go',
    subtitle: 'Bureautique, création et multimédia',
    category: 'informatique',
    price: 899,
    originalPrice: 999,
    image: IMG('photo-1496181133206-80ce9b88a853'),
    stock: 9,
    sku: 'EM-PC-1551',
    description: 'Ordinateur portable polyvalent avec processeur Intel Core i7, SSD rapide et écran Full HD antireflet. Idéal pour le télétravail, les études et le multimédia.',
    features: [
      'Intel Core i7, 16 Go RAM DDR5, SSD NVMe 512 Go',
      'Écran 15,6" Full HD IPS antireflet',
      'Wi-Fi 6, Bluetooth 5.3, USB-C, HDMI, lecteur microSD',
      'Clavier rétroéclairé, webcam HD, autonomie jusqu’à 10 h'
    ],
    dimensions: '358 × 235 × 18 mm · 1,7 kg',
    materials: 'Châssis aluminium et polycarbonate',
    rating: 4.5,
    reviewsCount: 188
  },
  {
    id: 'prod-airfryer',
    name: 'Airfryer XXL 7,2 L',
    subtitle: 'Friteuse sans huile, 8 programmes',
    category: 'petit-electromenager',
    price: 129,
    originalPrice: 159,
    image: IMG('photo-1648146298794-8f2b5f5f5d63'),
    stock: 31,
    sku: 'EM-AF-7200',
    description: 'Préparez des plats croustillants avec jusqu’à 90 % de matières grasses en moins. Grande capacité familiale, cuisson rapide et nettoyage facile grâce au panier compatible lave-vaisselle.',
    features: [
      'Capacité XXL 7,2 L (jusqu’à 6 portions)',
      '8 programmes : frites, poulet, légumes, pâtisserie…',
      'Température 40–200 °C, minuterie 60 min',
      'Panier antiadhésif compatible lave-vaisselle'
    ],
    dimensions: '315 × 315 × 385 mm',
    materials: 'Plastique haute température, revêtement antiadhésif',
    rating: 4.7,
    reviewsCount: 764,
    badge: 'Prix mini'
  },
  {
    id: 'prod-aspirateur',
    name: 'Aspirateur balai sans fil 2-en-1',
    subtitle: 'Autonomie 60 min, brosse sols durs & tapis',
    category: 'cuisine-maison',
    price: 249,
    originalPrice: 299,
    image: IMG('photo-1558317374-067fb5f30001'),
    stock: 12,
    sku: 'EM-AS-2160',
    description: 'Aspirateur balai léger et maniable pour un nettoyage rapide au quotidien. Se transforme en aspirateur à main pour les meubles, la voiture et les recoins difficiles.',
    features: [
      'Autonomie jusqu’à 60 minutes, batterie amovible',
      'Brosse motorisée multi-surfaces avec éclairage LED',
      'Filtration haute efficacité, bac 0,8 L',
      'Station murale de charge et accessoires inclus'
    ],
    dimensions: '250 × 240 × 1140 mm · 2,4 kg',
    materials: 'ABS renforcé, tube aluminium',
    rating: 4.4,
    reviewsCount: 402
  },
  {
    id: 'prod-frigo',
    name: 'Réfrigérateur combiné 341 L No Frost',
    subtitle: 'Froid ventilé, classe C, inox',
    category: 'gros-electromenager',
    price: 699,
    originalPrice: 799,
    image: IMG('photo-1584568694244-14fbdf83bd30'),
    stock: 4,
    sku: 'EM-RF-341C',
    description: 'Combiné spacieux avec technologie No Frost pour éviter le givre et préserver vos aliments plus longtemps. Clayettes modulables et grand bac à légumes.',
    features: [
      'Volume total 341 L (234 L réfrigérateur / 107 L congélateur)',
      'Froid ventilé No Frost, thermostat électronique',
      'Niveau sonore 35 dB, alarme porte ouverte',
      'Clayettes verre sécurit, tiroir fraîcheur, éclairage LED'
    ],
    dimensions: '595 × 658 × 1860 mm',
    materials: 'Façade inox, intérieur ABS alimentaire',
    rating: 4.6,
    reviewsCount: 97,
    badge: 'Stock limité'
  },
  {
    id: 'prod-cafe',
    name: 'Machine à café à grain automatique',
    subtitle: 'Broyeur intégré, buse vapeur, 15 bars',
    category: 'petit-electromenager',
    price: 399,
    originalPrice: 449,
    image: IMG('photo-1495474472287-4d71bcdd2085'),
    stock: 18,
    sku: 'EM-CF-1500',
    description: 'Savourez un café fraîchement moulu à la maison. Réglages d’intensité, buse vapeur pour cappuccino et entretien simplifié avec programmes automatiques.',
    features: [
      'Broyeur céramique intégré, réservoir eau 1,8 L',
      'Pression 15 bars, réglage mouture et intensité',
      'Buse vapeur pour lait, double tasse',
      'Programmes de rinçage et détartrage automatiques'
    ],
    dimensions: '240 × 430 × 360 mm',
    materials: 'Panneaux ABS, groupe café métal',
    rating: 4.8,
    reviewsCount: 255
  },
  {
    id: 'prod-lave-vaisselle',
    name: "Lave-vaisselle 14 couverts inox",
    subtitle: "Classe C, 3e tiroir, sechage auto",
    category: 'gros-electromenager',
    price: 599,
    originalPrice: 699,
    image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=1200&q=80",
    stock: 7,
    sku: "EM-LV-1401",
    description: "Lave-vaisselle grande capacite avec 3e tiroir a couverts et programme auto. Silencieux et econome en eau.",
    features: [
      "14 couverts, 3e tiroir",
      "Programme auto, eco, intensif",
      "Niveau sonore 44 dB",
      "Depart differe 24h"
    ],
    dimensions: "598 x 600 x 845 mm",
    materials: "Facade inox",
    rating: 4.5,
    reviewsCount: 168,
    badge: "Top vente"
  },
  {
    id: 'prod-seche-linge',
    name: "Seche-linge pompe a chaleur 9 kg",
    subtitle: "Classe A++, condensation",
    category: 'gros-electromenager',
    price: 649,
    originalPrice: 749,
    image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=1200&q=80",
    stock: 5,
    sku: "EM-SL-0902",
    description: "Seche-linge a pompe a chaleur pour economiser l'energie. Programmes vapeur et rafraichissement.",
    features: [
      "Capacite 9 kg",
      "Pompe a chaleur, classe A++",
      "Programmes vapeur et anti-froissage",
      "Bac de condensation 5 L"
    ],
    dimensions: "595 x 600 x 850 mm",
    materials: "Blanc",
    rating: 4.4,
    reviewsCount: 92,
  },
  {
    id: 'prod-congelateur',
    name: "Congelateur coffre 200 L",
    subtitle: "Classe E, degivrage manuel",
    category: 'gros-electromenager',
    price: 329,
    originalPrice: 379,
    image: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=1200&q=80",
    stock: 9,
    sku: "EM-CG-2000",
    description: "Congelateur coffre grande capacite pour stocker vos surgeles. Panier amovible et serrure.",
    features: [
      "Volume 200 L",
      "Classe E, 24h autonomie 36h",
      "Panier amovible",
      "Serrure, roulettes"
    ],
    dimensions: "800 x 550 x 850 mm",
    materials: "Blanc",
    rating: 4.3,
    reviewsCount: 54,
  },
  {
    id: 'prod-four',
    name: "Four encastrable pyrolyse 73 L",
    subtitle: "Classe A+, chaleur tournante",
    category: 'gros-electromenager',
    price: 499,
    originalPrice: 579,
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",
    stock: 6,
    sku: "EM-FR-7300",
    description: "Four encastrable multifonction avec pyrolyse automatique. Chaleur tournante pour des cuissons homogenes.",
    features: [
      "Volume 73 L",
      "Pyrolyse, catalyse",
      "Chaleur tournante, grill",
      "Porte froide, securite enfant"
    ],
    dimensions: "595 x 560 x 595 mm",
    materials: "Inox",
    rating: 4.6,
    reviewsCount: 110,
    badge: "Coup de coeur"
  },
  {
    id: 'prod-plaque',
    name: "Plaque induction 4 foyers",
    subtitle: "Booster, touches sensitives",
    category: 'gros-electromenager',
    price: 349,
    originalPrice: 399,
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",
    stock: 11,
    sku: "EM-PI-4000",
    description: "Plaque de cuisson induction avec 4 foyers dont un grand foyer. Commandes sensitives et fonction booster.",
    features: [
      "4 foyers induction",
      "Fonction booster, pause",
      "Minuteur, securite enfant",
      "Touches sensitives"
    ],
    dimensions: "590 x 520 x 55 mm",
    materials: "Verre vitroceramique",
    rating: 4.5,
    reviewsCount: 88,
  },
  {
    id: 'prod-hotte',
    name: "Hotte decorative 90 cm inox",
    subtitle: "3 vitesses, eclairage LED",
    category: 'gros-electromenager',
    price: 279,
    originalPrice: 329,
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",
    stock: 8,
    sku: "EM-HT-9000",
    description: "Hotte decorative murale en inox. Aspiration peripherique pour un rendement optimal et faible bruit.",
    features: [
      "Largeur 90 cm",
      "Debit 600 m3/h",
      "3 vitesses, eclairage LED",
      "Filtre a graisse lavable"
    ],
    dimensions: "900 x 450 x 1000 mm",
    materials: "Inox",
    rating: 4.2,
    reviewsCount: 41,
  },
  {
    id: 'prod-cave',
    name: "Cave a vin 28 bouteilles",
    subtitle: "Double zone, classe G",
    category: 'gros-electromenager',
    price: 399,
    originalPrice: 449,
    image: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=1200&q=80",
    stock: 4,
    sku: "EM-CV-2800",
    description: "Cave a vin de service avec double zone de temperature. Porte vitree traitee anti-UV.",
    features: [
      "28 bouteilles",
      "Double zone 5-20 C",
      "Porte vitree anti-UV",
      "Eclairage LED bleu"
    ],
    dimensions: "480 x 510 x 870 mm",
    materials: "Noir",
    rating: 4.7,
    reviewsCount: 63,
    badge: "Premium"
  },
  {
    id: 'prod-robot-cuiseur',
    name: "Robot cuiseur multifonction 10 programmes",
    subtitle: "Cuisson vapeur, mixage, chauffe",
    category: 'petit-electromenager',
    price: 699,
    originalPrice: 799,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80",
    stock: 5,
    sku: "EM-RC-1000",
    description: "Robot cuiseur connecte avec 10 programmes automatiques. Cuve inox et balance integree.",
    features: [
      "Cuve inox 4,5 L",
      "10 programmes auto",
      "Balance integree",
      "Connecte via app"
    ],
    dimensions: "310 x 330 x 380 mm",
    materials: "Inox/ABS",
    rating: 4.6,
    reviewsCount: 134,
    badge: "Top vente"
  },
  {
    id: 'prod-blender',
    name: "Blender chauffant 1,75 L",
    subtitle: "Soupes, smoothies, glace pilee",
    category: 'petit-electromenager',
    price: 149,
    originalPrice: 179,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80",
    stock: 20,
    sku: "EM-BL-1750",
    description: "Blender chauffant pour preparer soupes, compotes et smoothies. 6 programmes automatiques.",
    features: [
      "Cuve verre 1,75 L",
      "6 programmes",
      "Fonction chauffe",
      "Lames inox"
    ],
    dimensions: "210 x 180 x 430 mm",
    materials: "Verre/inox",
    rating: 4.5,
    reviewsCount: 201,
  },
  {
    id: 'prod-bouilloire',
    name: "Bouilloire electrique 1,7 L",
    subtitle: "Temperature reglable, maintien au chaud",
    category: 'petit-electromenager',
    price: 59,
    originalPrice: 79,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80",
    stock: 35,
    sku: "EM-BQ-1700",
    description: "Bouilloire avec controle de temperature et maintien au chaud. Ideale pour thes et infusions.",
    features: [
      "Capacite 1,7 L",
      "5 paliers de temperature",
      "Maintien au chaud 30 min",
      "Filtre anticalcaire"
    ],
    dimensions: "200 x 150 x 250 mm",
    materials: "Inox",
    rating: 4.7,
    reviewsCount: 412,
    badge: "Prix mini"
  },
  {
    id: 'prod-grillepain',
    name: "Grille-pain 2 fentes longues",
    subtitle: "7 niveaux, ramasse-miettes",
    category: 'petit-electromenager',
    price: 49,
    originalPrice: 65,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80",
    stock: 28,
    sku: "EM-GP-2000",
    description: "Grille-pain avec fentes longues pour pains et baguettes. Decongelation et rechauffage.",
    features: [
      "2 fentes longues",
      "7 niveaux de brunissage",
      "Fonction decongelation",
      "Ramasse-miettes amovible"
    ],
    dimensions: "380 x 160 x 200 mm",
    materials: "Inox",
    rating: 4.3,
    reviewsCount: 156,
  },
  {
    id: 'prod-friteuse',
    name: "Friteuse electrique 3 L",
    subtitle: "Zone froide, thermostat reglable",
    category: 'petit-electromenager',
    price: 69,
    originalPrice: 89,
    image: "https://images.unsplash.com/photo-1648146298794-8f2b5f5f5d63?auto=format&fit=crop&w=1200&q=80",
    stock: 18,
    sku: "EM-FR-3000",
    description: "Friteuse avec zone froide anti-odeurs. Grande capacite pour les repas en famille.",
    features: [
      "Capacite 3 L",
      "Zone froide",
      "Thermostat reglable",
      "Hublot de controle"
    ],
    dimensions: "330 x 220 x 280 mm",
    materials: "Inox/ABS",
    rating: 4.2,
    reviewsCount: 74,
  },
  {
    id: 'prod-robot-pat',
    name: "Robot patissier 1000 W",
    subtitle: "Bol inox 4,6 L, 3 accessoires",
    category: 'petit-electromenager',
    price: 299,
    originalPrice: 349,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80",
    stock: 10,
    sku: "EM-RP-1000",
    description: "Robot patissier puissant avec mouvement planetaire. Bol inox et 3 accessoires inclus.",
    features: [
      "Puissance 1000 W",
      "Bol inox 4,6 L",
      "Mouvement planetaire",
      "3 accessoires"
    ],
    dimensions: "380 x 220 x 350 mm",
    materials: "Metal/ABS",
    rating: 4.6,
    reviewsCount: 223,
    badge: "Coup de coeur"
  },
  {
    id: 'prod-machine-pain',
    name: "Machine a pain 15 programmes",
    subtitle: "Capacite 1 kg, distributeur",
    category: 'petit-electromenager',
    price: 129,
    originalPrice: 159,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80",
    stock: 14,
    sku: "EM-MP-1500",
    description: "Machine a pain avec 15 programmes et distributeur de fruits secs. Minuterie 13h.",
    features: [
      "15 programmes",
      "Capacite 1 kg",
      "Distributeur",
      "Minuterie 13h"
    ],
    dimensions: "380 x 270 x 310 mm",
    materials: "Blanc",
    rating: 4.4,
    reviewsCount: 67,
  },
  {
    id: 'prod-centrale',
    name: "Centrale vapeur 6 bars",
    subtitle: "Autonomie illimitee, semelle ceramique",
    category: 'petit-electromenager',
    price: 179,
    originalPrice: 219,
    image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=1200&q=80",
    stock: 16,
    sku: "EM-CV-6000",
    description: "Centrale vapeur haute pression pour un repassage rapide. Reservoir amovible et autonomie illimitee.",
    features: [
      "Pression 6 bars",
      "Debit vapeur 120 g/min",
      "Reservoir 1,7 L",
      "Semelle ceramique"
    ],
    dimensions: "340 x 220 x 280 mm",
    materials: "ABS",
    rating: 4.5,
    reviewsCount: 98,
  },
  {
    id: 'prod-fer',
    name: "Fer a repasser vapeur 2600 W",
    subtitle: "Semelle inox, anti-goutte",
    category: 'petit-electromenager',
    price: 45,
    originalPrice: 59,
    image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=1200&q=80",
    stock: 30,
    sku: "EM-FR-2600",
    description: "Fer a repasser puissant avec semelle inox. Systeme anti-goutte et anti-calcaire.",
    features: [
      "Puissance 2600 W",
      "Vapeur 40 g/min",
      "Semelle inox",
      "Anti-goutte"
    ],
    dimensions: "300 x 120 x 150 mm",
    materials: "Inox/ABS",
    rating: 4.2,
    reviewsCount: 189,
    badge: "Prix mini"
  },
  {
    id: 'prod-tv-65',
    name: "TV QLED 65 pouces 4K",
    subtitle: "120 Hz, HDMI 2.1, Dolby Atmos",
    category: 'tv-son',
    price: 1499,
    originalPrice: 1799,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=1200&q=80",
    stock: 6,
    sku: "EM-TV-6501",
    description: "Televiseur QLED 65 pouces pour une immersion totale. Compatible gaming et cinema.",
    features: [
      "Dalle QLED 65 pouces 4K",
      "120 Hz, VRR/ALLM",
      "4 HDMI 2.1",
      "Dolby Vision & Atmos"
    ],
    dimensions: "1449 x 832 x 57 mm",
    materials: "Cadre aluminium",
    rating: 4.8,
    reviewsCount: 245,
    badge: "Top vente"
  },
  {
    id: 'prod-barre-son',
    name: "Barre de son 3.1.2 Dolby Atmos",
    subtitle: "Caisson sans fil, 400 W",
    category: 'tv-son',
    price: 399,
    originalPrice: 499,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=1200&q=80",
    stock: 12,
    sku: "EM-BS-3120",
    description: "Barre de son avec caisson de basses sans fil. Son immersif Dolby Atmos.",
    features: [
      "3.1.2 canaux",
      "Caisson sans fil",
      "Puissance 400 W",
      "HDMI eARC, Bluetooth"
    ],
    dimensions: "1050 x 60 x 120 mm",
    materials: "Metal/tissu",
    rating: 4.7,
    reviewsCount: 178,
    badge: "Coup de coeur"
  },
  {
    id: 'prod-casque',
    name: "Casque Bluetooth a reduction de bruit",
    subtitle: "Autonomie 30 h, multipoint",
    category: 'tv-son',
    price: 249,
    originalPrice: 299,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
    stock: 25,
    sku: "EM-CS-3000",
    description: "Casque sans fil avec reduction de bruit active. Confortable pour les longs trajets.",
    features: [
      "Reduction de bruit active",
      "Autonomie 30 h",
      "Multipoint, Bluetooth 5.2",
      "Pliable, etui rigide"
    ],
    dimensions: "170 x 150 x 70 mm",
    materials: "Plastique/mousse",
    rating: 4.6,
    reviewsCount: 532,
  },
  {
    id: 'prod-enceinte',
    name: "Enceinte portable Bluetooth IPX7",
    subtitle: "Autonomie 20 h, stereo",
    category: 'tv-son',
    price: 129,
    originalPrice: 159,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
    stock: 40,
    sku: "EM-EN-2000",
    description: "Enceinte portable etanche pour la musique en exterieur. Son puissant et basses profondes.",
    features: [
      "Puissance 30 W",
      "Autonomie 20 h",
      "Etanche IPX7",
      "Bluetooth 5.3, stereo"
    ],
    dimensions: "180 x 70 x 70 mm",
    materials: "Tissu/silicone",
    rating: 4.5,
    reviewsCount: 321,
    badge: "Bon plan"
  },
  {
    id: 'prod-homecinema',
    name: "Home cinema 5.1 Bluetooth",
    subtitle: "Puissance 600 W, HDMI ARC",
    category: 'tv-son',
    price: 349,
    originalPrice: 429,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=1200&q=80",
    stock: 7,
    sku: "EM-HC-5100",
    description: "Systeme home cinema 5.1 pour une immersion totale. Caisson de basses puissant.",
    features: [
      "5.1 canaux",
      "Puissance 600 W",
      "HDMI ARC, Bluetooth",
      "Caisson de basses"
    ],
    dimensions: "Enceintes + caisson",
    materials: "Metal/plastique",
    rating: 4.4,
    reviewsCount: 89,
  },
  {
    id: 'prod-videoproj',
    name: "Videoprojecteur 4K portable",
    subtitle: "Android TV, 1500 lumens",
    category: 'tv-son',
    price: 599,
    originalPrice: 699,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=1200&q=80",
    stock: 9,
    sku: "EM-VP-4000",
    description: "Videoprojecteur portable 4K avec Android TV integre. Ideal pour le cinema a domicile.",
    features: [
      "Resolution 4K",
      "1500 lumens",
      "Android TV",
      "Correction trapeze auto"
    ],
    dimensions: "200 x 200 x 180 mm",
    materials: "ABS",
    rating: 4.3,
    reviewsCount: 56,
  },
  {
    id: 'prod-pc-fixe',
    name: "PC fixe Intel i5 16 Go / 1 To",
    subtitle: "Bureautique et multimedia",
    category: 'informatique',
    price: 699,
    originalPrice: 799,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80",
    stock: 8,
    sku: "EM-PC-1051",
    description: "Ordinateur de bureau performant pour le travail et le multimedia. SSD et HDD.",
    features: [
      "Intel Core i5, 16 Go RAM",
      "SSD 512 Go + HDD 1 To",
      "Wi-Fi, Bluetooth",
      "Windows 11"
    ],
    dimensions: "Tour ATX",
    materials: "Metal",
    rating: 4.5,
    reviewsCount: 142,
  },
  {
    id: 'prod-ecran',
    name: "Ecran PC 27 pouces QHD 165 Hz",
    subtitle: "IPS, 1 ms, HDR400",
    category: 'informatique',
    price: 299,
    originalPrice: 349,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80",
    stock: 15,
    sku: "EM-EC-2700",
    description: "Ecran gaming et bureautique avec dalle IPS QHD et taux de rafraichissement eleve.",
    features: [
      "27 pouces QHD",
      "165 Hz, 1 ms",
      "HDR400, FreeSync",
      "HDMI, DisplayPort"
    ],
    dimensions: "614 x 366 x 55 mm",
    materials: "Plastique/metal",
    rating: 4.7,
    reviewsCount: 289,
    badge: "Top vente"
  },
  {
    id: 'prod-imprimante',
    name: "Imprimante multifonction jet d'encre",
    subtitle: "Wi-Fi, recto-verso auto",
    category: 'informatique',
    price: 129,
    originalPrice: 159,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80",
    stock: 22,
    sku: "EM-IM-0001",
    description: "Imprimante tout-en-un pour imprimer, scanner et copier. Connectee en Wi-Fi.",
    features: [
      "Jet d'encre couleur",
      "Wi-Fi, USB",
      "Recto-verso auto",
      "Ecran tactile"
    ],
    dimensions: "420 x 350 x 180 mm",
    materials: "Plastique",
    rating: 4.2,
    reviewsCount: 167,
  },
  {
    id: 'prod-disque',
    name: "Disque dur externe 2 To USB 3.0",
    subtitle: "Compact, sauvegarde auto",
    category: 'informatique',
    price: 79,
    originalPrice: 99,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80",
    stock: 45,
    sku: "EM-DD-2000",
    description: "Disque dur externe pour sauvegarder vos fichiers. Compact et rapide.",
    features: [
      "Capacite 2 To",
      "USB 3.0",
      "Sauvegarde auto",
      "Compatible Mac/PC"
    ],
    dimensions: "110 x 80 x 15 mm",
    materials: "Plastique",
    rating: 4.6,
    reviewsCount: 412,
    badge: "Prix mini"
  },
  {
    id: 'prod-clavier',
    name: "Clavier mecanique RGB",
    subtitle: "Switches blue, retroeclaire",
    category: 'informatique',
    price: 99,
    originalPrice: 129,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80",
    stock: 30,
    sku: "EM-CL-0001",
    description: "Clavier mecanique pour le gaming et la bureautique. Retroeclairage RGB personnalisable.",
    features: [
      "Switches mecaniques",
      "Retroeclairage RGB",
      "Anti-ghosting",
      "Repose-poignets"
    ],
    dimensions: "440 x 135 x 35 mm",
    materials: "ABS/metal",
    rating: 4.5,
    reviewsCount: 234,
  },
  {
    id: 'prod-souris',
    name: "Souris gaming sans fil",
    subtitle: "25600 DPI, RGB",
    category: 'informatique',
    price: 69,
    originalPrice: 89,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80",
    stock: 38,
    sku: "EM-SO-0001",
    description: "Souris gaming haute precision avec capteur optique. Sans fil et rechargeable.",
    features: [
      "Capteur 25600 DPI",
      "Sans fil 2,4 GHz",
      "RGB, 6 boutons",
      "Autonomie 70 h"
    ],
    dimensions: "125 x 65 x 40 mm",
    materials: "ABS",
    rating: 4.4,
    reviewsCount: 198,
  },
  {
    id: 'prod-routeur',
    name: "Routeur Wi-Fi 6 mesh",
    subtitle: "Couverture 200 m2, 3 ports",
    category: 'informatique',
    price: 149,
    originalPrice: 179,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80",
    stock: 19,
    sku: "EM-RT-0001",
    description: "Routeur mesh Wi-Fi 6 pour une couverture optimale. Gestion via app mobile.",
    features: [
      "Wi-Fi 6, jusqu'a 3 Gbps",
      "Couverture 200 m2",
      "3 ports Gigabit",
      "Controle parental"
    ],
    dimensions: "120 x 120 x 60 mm",
    materials: "ABS",
    rating: 4.3,
    reviewsCount: 76,
  },
  {
    id: 'prod-iphone',
    name: "Smartphone 128 Go - Bleu",
    subtitle: "Ecran 6,1, double capteur 48 MP",
    category: 'smartphone',
    price: 899,
    originalPrice: 999,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80",
    stock: 18,
    sku: "EM-IP-128B",
    description: "Smartphone performant avec puce nouvelle generation et photo avancee. Autonomie toute la journee.",
    features: [
      "Ecran 6,1 pouces OLED",
      "Double capteur 48 MP",
      "Puce A17",
      "5G, Wi-Fi 6E"
    ],
    dimensions: "147 x 71 x 7,8 mm",
    materials: "Aluminium/verre",
    rating: 4.8,
    reviewsCount: 876,
    badge: "Top vente"
  },
  {
    id: 'prod-samsung',
    name: "Smartphone Android 256 Go - Graphite",
    subtitle: "Ecran AMOLED 6,8, 200 MP",
    category: 'smartphone',
    price: 1099,
    originalPrice: 1299,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80",
    stock: 12,
    sku: "EM-SG-256G",
    description: "Smartphone haut de gamme avec ecran geant et appareil photo 200 MP. S Pen inclus.",
    features: [
      "Ecran 6,8 pouces AMOLED",
      "Appareil photo 200 MP",
      "S Pen",
      "Batterie 5000 mAh"
    ],
    dimensions: "163 x 78 x 8,9 mm",
    materials: "Aluminium/verre",
    rating: 4.7,
    reviewsCount: 654,
    badge: "Premium"
  },
  {
    id: 'prod-tablette',
    name: "Tablette 11 pouces 128 Go",
    subtitle: "Ecran 120 Hz, stylet inclus",
    category: 'smartphone',
    price: 449,
    originalPrice: 499,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80",
    stock: 14,
    sku: "EM-TB-1100",
    description: "Tablette polyvalente pour le travail et le divertissement. Stylet et clavier compatibles.",
    features: [
      "Ecran 11 pouces 120 Hz",
      "128 Go, 8 Go RAM",
      "Stylet inclus",
      "Autonomie 10 h"
    ],
    dimensions: "254 x 165 x 6 mm",
    materials: "Aluminium",
    rating: 4.6,
    reviewsCount: 231,
  },
  {
    id: 'prod-montre',
    name: "Montre connectee GPS",
    subtitle: "Autonomie 14 j, sante, sport",
    category: 'smartphone',
    price: 249,
    originalPrice: 299,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80",
    stock: 26,
    sku: "EM-MC-0001",
    description: "Montre connectee avec GPS integre et suivi sante avance. Compatible iOS et Android.",
    features: [
      "GPS, cardio, SpO2",
      "Autonomie 14 jours",
      "Etanche 5 ATM",
      "Notifications, paiement"
    ],
    dimensions: "45 x 45 x 11 mm",
    materials: "Aluminium/silicone",
    rating: 4.5,
    reviewsCount: 389,
  },
  {
    id: 'prod-ecouteurs',
    name: "Ecouteurs true wireless ANC",
    subtitle: "Autonomie 8 h + 24 h boitier",
    category: 'smartphone',
    price: 179,
    originalPrice: 229,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
    stock: 34,
    sku: "EM-EC-0001",
    description: "Ecouteurs sans fil avec reduction de bruit active. Son haute fidelite et confort optimal.",
    features: [
      "ANC, mode transparence",
      "Autonomie 8+24 h",
      "Bluetooth 5.3",
      "Charge sans fil"
    ],
    dimensions: "Boitier 60 x 45 x 25 mm",
    materials: "Plastique",
    rating: 4.6,
    reviewsCount: 512,
    badge: "Bon plan"
  },
  {
    id: 'prod-chargeur',
    name: "Chargeur sans fil 15 W",
    subtitle: "Compatible Qi, design fin",
    category: 'smartphone',
    price: 29,
    originalPrice: 39,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80",
    stock: 60,
    sku: "EM-CH-0015",
    description: "Chargeur sans fil pour smartphones compatibles Qi. Design fin et antiderapant.",
    features: [
      "Puissance 15 W",
      "Compatible Qi",
      "LED de charge",
      "Protection surcharge"
    ],
    dimensions: "100 x 100 x 8 mm",
    materials: "ABS",
    rating: 4.4,
    reviewsCount: 267,
    badge: "Prix mini"
  },
  {
    id: 'prod-microonde',
    name: "Micro-ondes grill 25 L",
    subtitle: "Inox, 900 W, 6 niveaux",
    category: 'cuisine-maison',
    price: 119,
    originalPrice: 149,
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",
    stock: 24,
    sku: "EM-MO-2500",
    description: "Micro-ondes avec grill pour dorer et gratiner. Cavite inox facile a nettoyer.",
    features: [
      "Capacite 25 L",
      "Puissance 900 W",
      "Grill 1000 W",
      "6 niveaux, decongelation"
    ],
    dimensions: "480 x 390 x 280 mm",
    materials: "Inox",
    rating: 4.3,
    reviewsCount: 145,
  },
  {
    id: 'prod-cafetiere',
    name: "Cafetiere filtre programmable 1,25 L",
    subtitle: "Maintien au chaud, verseuse verre",
    category: 'cuisine-maison',
    price: 49,
    originalPrice: 69,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80",
    stock: 40,
    sku: "EM-CA-1250",
    description: "Cafetiere filtre avec programmation. Verseuse en verre et maintien au chaud.",
    features: [
      "Capacite 1,25 L (10 tasses)",
      "Programmable",
      "Maintien au chaud",
      "Filtre permanent"
    ],
    dimensions: "320 x 200 x 340 mm",
    materials: "Plastique/verre",
    rating: 4.2,
    reviewsCount: 198,
    badge: "Prix mini"
  },
  {
    id: 'prod-robot-aspi',
    name: "Aspirateur robot avec station",
    subtitle: "Cartographie, serpilliere",
    category: 'cuisine-maison',
    price: 399,
    originalPrice: 499,
    image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=1200&q=80",
    stock: 10,
    sku: "EM-AR-0001",
    description: "Aspirateur robot avec cartographie laser et fonction serpilliere. Station de vidage auto.",
    features: [
      "Cartographie laser",
      "Aspiration + serpilliere",
      "Station auto-vidage",
      "Controle via app"
    ],
    dimensions: "350 x 350 x 95 mm",
    materials: "ABS",
    rating: 4.6,
    reviewsCount: 276,
    badge: "Coup de coeur"
  },
  {
    id: 'prod-nettoyeur',
    name: "Nettoyeur vapeur 5 bars",
    subtitle: "10 accessoires, autonomie 45 min",
    category: 'cuisine-maison',
    price: 159,
    originalPrice: 199,
    image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=1200&q=80",
    stock: 17,
    sku: "EM-NV-0001",
    description: "Nettoyeur vapeur pour nettoyer sols, vitres et tissus. 10 accessoires inclus.",
    features: [
      "Pression 5 bars",
      "Autonomie 45 min",
      "10 accessoires",
      "Reservoir 1,5 L"
    ],
    dimensions: "450 x 280 x 300 mm",
    materials: "ABS",
    rating: 4.4,
    reviewsCount: 112,
  },
  {
    id: 'prod-purificateur',
    name: "Purificateur d'air HEPA 13",
    subtitle: "Capteur qualite air, mode nuit",
    category: 'cuisine-maison',
    price: 199,
    originalPrice: 249,
    image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=1200&q=80",
    stock: 13,
    sku: "EM-PA-0001",
    description: "Purificateur d'air avec filtre HEPA 13. Capteur de qualite d'air et mode nuit silencieux.",
    features: [
      "Filtre HEPA 13",
      "Capteur PM2.5",
      "Mode nuit 24 dB",
      "Couverture 40 m2"
    ],
    dimensions: "380 x 200 x 550 mm",
    materials: "ABS",
    rating: 4.5,
    reviewsCount: 154,
  },
  {
    id: 'prod-clim',
    name: "Climatiseur mobile 12000 BTU",
    subtitle: "Classe A, deshumidificateur",
    category: 'cuisine-maison',
    price: 449,
    originalPrice: 529,
    image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=1200&q=80",
    stock: 6,
    sku: "EM-CL-1200",
    description: "Climatiseur mobile pour rafraichir vos pieces. Fonction deshumidificateur et ventilation.",
    features: [
      "Puissance 12000 BTU",
      "Classe A",
      "Deshumidificateur",
      "Telecommande, timer"
    ],
    dimensions: "450 x 380 x 750 mm",
    materials: "ABS",
    rating: 4.3,
    reviewsCount: 67,
    badge: "Stock limite"
  },
  {
    id: 'prod-chauffage',
    name: "Radiateur electrique 2000 W",
    subtitle: "Connecte, programmable",
    category: 'cuisine-maison',
    price: 129,
    originalPrice: 159,
    image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=1200&q=80",
    stock: 20,
    sku: "EM-CH-2000",
    description: "Radiateur electrique connecte avec programmation. Chaleur douce et rapide.",
    features: [
      "Puissance 2000 W",
      "Connecte Wi-Fi",
      "Programmable",
      "Detection presence"
    ],
    dimensions: "600 x 100 x 450 mm",
    materials: "Metal",
    rating: 4.4,
    reviewsCount: 89,
  },
  {
    id: 'prod-matelas',
    name: "Matelas memoire de forme 160x200",
    subtitle: "Fermete medium, housse lavable",
    category: 'cuisine-maison',
    price: 399,
    originalPrice: 499,
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",
    stock: 8,
    sku: "EM-MA-1600",
    description: "Matelas a memoire de forme pour un sommeil reparateur. Housse amovible et lavable.",
    features: [
      "Dimensions 160x200 cm",
      "Memoire de forme",
      "Fermete medium",
      "Housse lavable"
    ],
    dimensions: "160 x 200 x 22 cm",
    materials: "Tissu/mousse",
    rating: 4.7,
    reviewsCount: 203,
    badge: "Coup de coeur"
  },
  {
    id: 'prod-ustensiles',
    name: "Set ustensiles cuisine 12 pieces",
    subtitle: "Inox, manches silicone",
    category: 'cuisine-maison',
    price: 39,
    originalPrice: 49,
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",
    stock: 50,
    sku: "EM-UST-0012",
    description: "Set complet d'ustensiles de cuisine en inox avec manches silicone. Compatible lave-vaisselle.",
    features: [
      "12 pieces",
      "Inox 18/10",
      "Manches silicone",
      "Compatible lave-vaisselle"
    ],
    dimensions: "Divers",
    materials: "Inox/silicone",
    rating: 4.5,
    reviewsCount: 321,
    badge: "Prix mini"
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'CMD-2026-8941',
    createdAt: '2026-11-10T14:30:00Z',
    items: [
      { product: INITIAL_PRODUCTS[0], quantity: 1 },
      { product: INITIAL_PRODUCTS[4], quantity: 1 }
    ],
    subtotal: 1328,
    shippingFee: 0,
    tax: 266,
    total: 1328,
    status: 'livraison',
    shippingAddress: {
      fullName: 'Alexandre Fontaine',
      email: 'ajefnel@gmail.com',
      phone: '+33 6 12 34 56 78',
      street: '18 Rue de Paradis',
      city: 'Paris',
      postalCode: '75010',
      country: 'France'
    },
    paymentDetails: {
      cardHolder: 'ALEXANDRE FONTAINE',
      cardNumberMasked: '•••• •••• •••• 4242',
      cardBrand: 'visa',
      expiryDate: '08/28',
      authCode: 'AUTH-992144',
      timestamp: '2026-11-10T14:30:12Z'
    },
    carrier: {
      name: 'Chronopost Express',
      trackingNumber: 'CHR-982341029FR',
      estimatedDelivery: 'Aujourd’hui entre 15h30 et 17h00',
      courierName: 'Karim D.',
      courierPhone: '+33 6 99 88 77 66'
    },
    checkpoints: [
      {
        id: 'cp-1',
        title: 'Commande confirmée & paiement validé',
        location: 'Paiement sécurisé ÉlectroMarket',
        timestamp: '10 Nov 2026 - 14:30',
        description: 'Transaction approuvée et commande enregistrée.',
        completed: true,
        current: false
      },
      {
        id: 'cp-2',
        title: 'Préparation en entrepôt',
        location: 'Entrepôt Île-de-France',
        timestamp: '10 Nov 2026 - 16:15',
        description: 'Articles contrôlés et emballés pour l’expédition.',
        completed: true,
        current: false
      },
      {
        id: 'cp-3',
        title: 'Pris en charge par le transporteur',
        location: 'Hub Chronopost Roissy',
        timestamp: '11 Nov 2026 - 04:20',
        description: 'Colis trié et en cours d’acheminement vers votre secteur.',
        completed: true,
        current: false
      },
      {
        id: 'cp-4',
        title: 'En cours de livraison',
        location: 'Paris',
        timestamp: '11 Nov 2026 - 11:45',
        description: 'Le livreur est en tournée. Livraison prévue dans la journée.',
        completed: false,
        current: true
      },
      {
        id: 'cp-5',
        title: 'Livré',
        location: '18 Rue de Paradis, 75010 Paris',
        timestamp: 'En attente',
        description: 'Remise en main propre ou selon le mode choisi.',
        completed: false,
        current: false
      }
    ]
  },
  {
    id: 'CMD-2026-7812',
    createdAt: '2026-11-04T09:15:00Z',
    items: [
      { product: INITIAL_PRODUCTS[2], quantity: 1 },
      { product: INITIAL_PRODUCTS[7], quantity: 1 }
    ],
    subtotal: 1198,
    shippingFee: 0,
    tax: 240,
    total: 1198,
    status: 'livree',
    shippingAddress: {
      fullName: 'Alexandre Fontaine',
      email: 'ajefnel@gmail.com',
      phone: '+33 6 12 34 56 78',
      street: '18 Rue de Paradis',
      city: 'Paris',
      postalCode: '75010',
      country: 'France'
    },
    paymentDetails: {
      cardHolder: 'ALEXANDRE FONTAINE',
      cardNumberMasked: '•••• •••• •••• 5590',
      cardBrand: 'mastercard',
      expiryDate: '11/27',
      authCode: 'AUTH-773102',
      timestamp: '2026-11-04T09:15:22Z'
    },
    carrier: {
      name: 'Chronopost Express',
      trackingNumber: 'CHR-445892019FR',
      estimatedDelivery: 'Livré le 05 Nov 2026 à 11:24',
      courierName: 'Julien M.'
    },
    checkpoints: [
      {
        id: 'cp-1',
        title: 'Commande confirmée & paiement validé',
        location: 'Paiement sécurisé ÉlectroMarket',
        timestamp: '04 Nov 2026 - 09:15',
        description: 'Paiement accepté.',
        completed: true,
        current: false
      },
      {
        id: 'cp-2',
        title: 'Préparation en entrepôt',
        location: 'Entrepôt Île-de-France',
        timestamp: '04 Nov 2026 - 11:00',
        description: 'Commande préparée.',
        completed: true,
        current: false
      },
      {
        id: 'cp-3',
        title: 'Pris en charge par le transporteur',
        location: 'Hub Chronopost Roissy',
        timestamp: '04 Nov 2026 - 18:30',
        description: 'Expédié.',
        completed: true,
        current: false
      },
      {
        id: 'cp-4',
        title: 'En cours de livraison',
        location: 'Paris 10e',
        timestamp: '05 Nov 2026 - 08:45',
        description: 'En tournée de distribution.',
        completed: true,
        current: false
      },
      {
        id: 'cp-5',
        title: 'Livré',
        location: '18 Rue de Paradis, 75010 Paris',
        timestamp: '05 Nov 2026 - 11:24',
        description: 'Colis remis avec succès.',
        completed: true,
        current: false
      }
    ]
  }
];

export const INITIAL_NOTIFICATIONS: EmailNotification[] = [
  {
    id: 'email-1',
    orderId: 'CMD-2026-8941',
    toEmail: 'ajefnel@gmail.com',
    toName: 'Alexandre Fontaine',
    type: 'order_out_for_delivery',
    subject: '🚚 Votre commande ÉlectroMarket est en cours de livraison',
    timestamp: 'Aujourd’hui à 11:45',
    previewText: 'Votre colis Chronopost CHR-982341029FR est en tournée. Suivez la livraison en direct.',
    isRead: false,
    htmlContent: `
      <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #111827; background: #ffffff; border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden;">
        <div style="background: #d71920; color: #ffffff; padding: 24px 28px;">
          <h1 style="font-size: 22px; font-weight: 800; margin: 0;">ÉlectroMarket</h1>
          <p style="margin: 6px 0 0; font-size: 13px; opacity: 0.95;">Votre livraison arrive bientôt</p>
        </div>
        <div style="padding: 28px;">
          <p style="font-size: 15px; margin-top: 0;">Bonjour Alexandre,</p>
          <p style="font-size: 14px; line-height: 1.6; color: #374151;">
            Votre commande <strong>#CMD-2026-8941</strong> est en cours de livraison avec Chronopost. Livraison estimée aujourd’hui entre <strong>15h30 et 17h00</strong>.
          </p>
          <div style="background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 6px; padding: 16px; margin: 20px 0;">
            <div style="font-size: 12px; color: #6b7280; margin-bottom: 4px;">Numéro de suivi</div>
            <div style="font-size: 18px; font-family: monospace; font-weight: 700;">CHR-982341029FR</div>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 'email-2',
    orderId: 'CMD-2026-8941',
    toEmail: 'ajefnel@gmail.com',
    toName: 'Alexandre Fontaine',
    type: 'order_shipped',
    subject: '📦 Votre commande #CMD-2026-8941 a été expédiée',
    timestamp: '11 Nov 2026 à 04:20',
    previewText: 'Votre colis a été remis à Chronopost. Suivi disponible.',
    isRead: true,
    htmlContent: `
      <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #111827; background: #ffffff; border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden;">
        <div style="background: #d71920; color: #ffffff; padding: 24px 28px;">
          <h1 style="font-size: 22px; font-weight: 800; margin: 0;">ÉlectroMarket</h1>
        </div>
        <div style="padding: 28px;">
          <p style="font-size: 14px; line-height: 1.6; color: #374151;">
            Votre commande <strong>#CMD-2026-8941</strong> a été expédiée. Numéro de suivi : <strong>CHR-982341029FR</strong>.
          </p>
        </div>
      </div>
    `
  },
  {
    id: 'email-3',
    toEmail: 'gestion@electromarket.fr',
    toName: 'Gestionnaire Magasin',
    type: 'low_stock_alert',
    subject: '⚠️ Alerte stock : Réfrigérateur combiné 341 L (4 restants)',
    timestamp: '10 Nov 2026 à 14:31',
    previewText: 'Le stock du produit EM-RF-341C est sous le seuil d’alerte.',
    isRead: false,
    htmlContent: `
      <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #111827; background: #ffffff; border: 1px solid #fecaca; border-radius: 8px; overflow: hidden;">
        <div style="background: #991b1b; color: #ffffff; padding: 20px 28px;">
          <h2 style="font-size: 18px; margin: 0;">Alerte stock critique</h2>
        </div>
        <div style="padding: 24px 28px;">
          <p style="font-size: 14px; line-height: 1.6;">
            Le produit <strong>Réfrigérateur combiné 341 L No Frost</strong> (SKU: EM-RF-341C) n’a plus que <strong>4 unités</strong> en stock.
          </p>
        </div>
      </div>
    `
  }
];

export const INITIAL_CUSTOMER: CustomerProfile = {
  id: 'cust-01',
  name: 'Alexandre Fontaine',
  email: 'ajefnel@gmail.com',
  phone: '+33 6 12 34 56 78',
  memberSince: 'Mars 2025',
  tier: 'Membre ÉlectroMarket & Moi',
  savedAddresses: [
    {
      id: 'addr-1',
      label: 'Domicile',
      fullName: 'Alexandre Fontaine',
      email: 'ajefnel@gmail.com',
      phone: '+33 6 12 34 56 78',
      street: '18 Rue de Paradis',
      city: 'Paris',
      postalCode: '75010',
      country: 'France',
      isDefault: true
    },
    {
      id: 'addr-2',
      label: 'Bureau',
      fullName: 'Alexandre Fontaine',
      email: 'ajefnel@gmail.com',
      phone: '+33 1 44 55 66 77',
      street: '42 Rue du Faubourg Saint-Antoine',
      city: 'Paris',
      postalCode: '75012',
      country: 'France',
      isDefault: false
    }
  ],
  savedCards: [
    {
      id: 'card-1',
      cardHolder: 'ALEXANDRE FONTAINE',
      last4: '4242',
      brand: 'visa',
      expiry: '08/28',
      isDefault: true
    },
    {
      id: 'card-2',
      cardHolder: 'ALEXANDRE FONTAINE',
      last4: '5590',
      brand: 'mastercard',
      expiry: '11/27',
      isDefault: false
    }
  ]
};
