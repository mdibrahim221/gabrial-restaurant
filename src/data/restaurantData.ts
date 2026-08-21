import { MenuItem, ReviewItem, GalleryPhoto, PopularTimeData } from '../types';

export const RESTAURANT_INFO = {
  name: 'Restaurant Gabriel Barcelona',
  tagline: 'Seafood, Tapas & Paellas',
  cuisine: 'Mediterranean & Catalan Cuisine',
  rating: 4.7,
  reviewCount: 11014,
  priceRange: '€20–30 per person',
  address: 'Placeta del Pi, 5, Ciutat Vella, 08002 Barcelona, Spain',
  neighborhood: 'Gothic Quarter (Barri Gòtic)',
  landmark: 'Right next to Basílica de Santa Maria del Pi & 2 min from La Rambla',
  phone: '+34 650 87 92 65',
  phoneClean: '+34650879265',
  plusCode: '95JF+QQ Barcelona, Spain',
  hoursDescription: 'Open Daily: 12:00 PM – 12:00 AM (Midnight)',
  openHour: 12,
  closeHour: 24,
  features: [
    'Outdoor Historic Terrace Seating on Placeta del Pi',
    'Fresh Mediterranean Seafood Daily',
    'Handcrafted Sangrias & Catalan Cava',
    'Dine-in, Kerbside Pickup & Local Delivery',
    'LGBTQ+ Friendly & Welcoming Environment',
    'Vegetarian & Gluten-Free Friendly Options'
  ]
};

export const MENU_ITEMS: MenuItem[] = [
  // Paellas & Rice
  {
    id: 'paella-marisco',
    name: 'Seafood Paella Gabriel',
    nameEs: 'Paella de Marisco Gabriel',
    category: 'paellas',
    price: 24.50,
    description: 'Our house specialty made with bomba rice simmered in rich saffron shellfish fumet, laden with red Mediterranean prawns, mussels, Norwegian scampi, tender squid & clams.',
    descriptionEs: 'Especialidad de la casa con arroz bomba, azafrán, gambas rojas, mejillones del Mediterráneo, cigalas, calamares y almejas frescas.',
    image: 'https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=1000&q=80',
    popular: true,
    chefSpecial: true,
    dietary: { hasSeafood: true, isGlutenFree: true },
    servings: 'Min. 2 persons or individual pan',
    prepTimeMinutes: 22,
    pairingNote: 'Pairs exceptionally with our Sangria de Cava or chilled Albariño.'
  },
  {
    id: 'arros-negre',
    name: 'Black Rice with Cuttlefish & Alioli',
    nameEs: 'Arròs Negre con Sepia y Alioli Casero',
    category: 'paellas',
    price: 23.50,
    description: 'Traditional Catalan black rice infused with natural cuttlefish ink, tender squid rings, rockfish stock, crowned with house-whipped garlic alioli.',
    descriptionEs: 'Arroz negro tradicional catalán con tinta natural de sepia, calamar tierno y servido con alioli artesanal recién ligado.',
    image: 'https://images.unsplash.com/photo-1515443961218-a51367888e4b?auto=format&fit=crop&w=1000&q=80',
    popular: true,
    dietary: { hasSeafood: true, isGlutenFree: true },
    prepTimeMinutes: 20,
    pairingNote: 'Best paired with crisp Verdejo or chilled Spanish lager.'
  },
  {
    id: 'paella-valenciana',
    name: 'Paella Valenciana Tradicional',
    nameEs: 'Paella Valenciana con Pollo y Verduras',
    category: 'paellas',
    price: 21.00,
    description: 'Classic Spanish saffron rice slowly cooked with farm-raised chicken, rosemary sprigs, flat green beans (bajoqueta), butter beans (garrofó), and sweet paprika.',
    descriptionEs: 'Arroz al azafrán tradicional con pollo campero, romero silvestre, judías verdes y garrofó.',
    image: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=1000&q=80',
    dietary: { isGlutenFree: true },
    prepTimeMinutes: 20,
    pairingNote: 'Complements a full-bodied Rioja Crianza red wine.'
  },
  {
    id: 'fideua-marisco',
    name: 'Fideuà de Marisco con Gambas',
    nameEs: 'Fideuà Marinera con Alioli Suave',
    category: 'paellas',
    price: 22.50,
    description: 'Catalan toasted short pasta noodles cooked in rich seafood bisque with baby squid, tiger prawns, and served with a golden dollop of garlic alioli.',
    descriptionEs: 'Fideos dorados en caldo concentrado de marisco con calamar, gambas y alioli suave.',
    image: 'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?auto=format&fit=crop&w=1000&q=80',
    dietary: { hasSeafood: true },
    prepTimeMinutes: 18,
    pairingNote: 'Pairs delightfully with refreshing Rosé or Sangria de Vino Blanco.'
  },
  {
    id: 'paella-verduras',
    name: 'Organic Garden Vegetable Paella',
    nameEs: 'Paella de la Huerta con Verduras de Temporada',
    category: 'paellas',
    price: 18.50,
    description: 'Slow-simmered saffron bomba rice with Catalan artichokes, grilled sweet bell peppers, zucchini, wild mushrooms, cherry tomatoes, and fresh rosemary.',
    descriptionEs: 'Arroz con alcachofas del Prat, pimientos asados, setas silvestres, calabacín y romero.',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=80',
    dietary: { isVegetarian: true, isVegan: true, isGlutenFree: true },
    prepTimeMinutes: 18,
    pairingNote: 'Enjoy with a fresh Catalan White Wine (Penedès D.O.).'
  },

  // Tapas
  {
    id: 'patatas-bravas',
    name: 'Patatas Bravas Gabriel',
    nameEs: 'Patatas Bravas Crujientes con Salsa Secreta y Alioli',
    category: 'tapas',
    price: 7.90,
    description: 'Crispy hand-cut golden potatoes served with our legendary spicy smoked pimentón brava sauce and velvety homemade garlic alioli.',
    descriptionEs: 'Patatas crujientes cortadas a mano con salsa brava artesanal de pimentón de la Vera y alioli sedoso.',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1000&q=80',
    popular: true,
    chefSpecial: true,
    dietary: { isVegetarian: true, isGlutenFree: true, isSpicy: true },
    prepTimeMinutes: 10,
    pairingNote: 'Classic pairing with cold draft Estrella Damm or Spanish vermouth.'
  },
  {
    id: 'pan-con-tomate',
    name: 'Pan con Tomate & Jamón Ibérico',
    nameEs: 'Pan de Cristal con Tomate de Colgar y Jamón Ibérico de Bellota',
    category: 'tapas',
    price: 14.50,
    description: 'Toasted artisan Catalan crystal bread rubbed with ripe hanging tomatoes, drizzled with cold-pressed extra virgin olive oil, topped with 100% Acorn-fed Ibérico Ham.',
    descriptionEs: 'Pan de cristal tostado con tomate de colgar frotado, aceite de oliva virgen extra y jamón ibérico 100% de bellota.',
    image: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=1000&q=80',
    popular: true,
    chefSpecial: true,
    dietary: {},
    prepTimeMinutes: 6,
    pairingNote: 'Pairs sublimely with Catalan Cava Brut Nature.'
  },
  {
    id: 'gambas-ajillo',
    name: 'Gambas al Ajillo Sizzling Garlic Prawns',
    nameEs: 'Gambas al Ajillo con Guindilla y Aceite Virgen Extra',
    category: 'tapas',
    price: 13.50,
    description: 'Fresh wild prawns sizzling in clay pot with abundant golden slivered garlic, dried bird’s eye chili pepper, fresh parsley, and crusty bread for dipping.',
    descriptionEs: 'Gambas frescas chisporroteantes en cazuela de barro con láminas de ajo dorado, guindilla y perejil fresco.',
    image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=1000&q=80',
    popular: true,
    dietary: { hasSeafood: true, isGlutenFree: true, isSpicy: true },
    prepTimeMinutes: 8,
    pairingNote: 'Sensational with dry Rías Baixas Albariño.'
  },
  {
    id: 'navajas-plancha',
    name: "Gould's Razor Shell Clams (Navajas)",
    nameEs: 'Navajas de la Costa a la Plancha',
    category: 'tapas',
    price: 15.00,
    description: 'Plump coastal razor clams seared over volcanic plancha with virgin olive oil, minced garlic, sea salt crystals, and freshly squeezed lemon juice.',
    descriptionEs: 'Navajas frescas a la plancha con aceite de oliva virgen, ajo picado, escamas de sal y limón.',
    image: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=1000&q=80',
    popular: true,
    dietary: { hasSeafood: true, isGlutenFree: true },
    prepTimeMinutes: 10,
    pairingNote: 'Recommended with Godello or crisp sparkling Cava.'
  },
  {
    id: 'pulpo-gallega',
    name: 'Pulpo a la Gallega con Patatas',
    nameEs: 'Pulpo a la Gallega sobre Cama de Patata Cocida',
    category: 'tapas',
    price: 16.50,
    description: 'Tender octopus medallion slices served over soft boiled potato medallions, generously dusted with sweet and spicy smoked Pimentón de la Vera and sea salt flakes.',
    descriptionEs: 'Pulpo tierno sobre patata cocida aromatizado con pimentón dulce y picante de la Vera y aceite de oliva virgen.',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1000&q=80',
    popular: true,
    dietary: { hasSeafood: true, isGlutenFree: true },
    prepTimeMinutes: 8,
    pairingNote: 'Pairs wonderfully with Ribeiro or Albariño.'
  },
  {
    id: 'calamares-romana',
    name: 'Calamares a la Romana con Limón y Tártara',
    nameEs: 'Calamares Fritos a la Andaluza con Alioli de Cítricos',
    category: 'tapas',
    price: 11.50,
    description: 'Fresh squid rings lightly coated in artisan flour, flash-fried until golden and tender, accompanied by citrus alioli and fresh lemon wedges.',
    descriptionEs: 'Anillas de calamar fresco rebozadas y fritas al punto crujiente con alioli de limón.',
    image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=1000&q=80',
    dietary: { hasSeafood: true },
    prepTimeMinutes: 8,
    pairingNote: 'Enjoy with a cold Estrella Damm draft beer.'
  },
  {
    id: 'champinones-ajillo',
    name: 'Champiñones Salteados al Ajillo',
    nameEs: 'Champiñones Silvestres al Ajillo y Vino Blanco',
    category: 'tapas',
    price: 8.50,
    description: 'Fresh button mushrooms sautéed in olive oil, toasted garlic, splash of white wine, and aromatic chopped flat-leaf parsley.',
    descriptionEs: 'Champiñones salteados al momento con ajo tostado, vino blanco y perejil fresco.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80',
    dietary: { isVegetarian: true, isVegan: true, isGlutenFree: true },
    prepTimeMinutes: 7,
    pairingNote: 'Delightful with light Tempranillo or Sangria.'
  },
  {
    id: 'pimientos-padron',
    name: 'Pimientos de Padrón Fritos',
    nameEs: 'Pimientos de Padrón con Escamas de Sal Marina',
    category: 'tapas',
    price: 8.00,
    description: 'Blistered sweet green Galician peppers fried in hot olive oil and sprinkled with crunchy Maldon salt flakes. "Some are hot, some are not!"',
    descriptionEs: 'Pimientos verdes de Galicia fritos en aceite de oliva virgen y espolvoreados con sal Maldon.',
    image: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=1000&q=80',
    dietary: { isVegetarian: true, isVegan: true, isGlutenFree: true },
    prepTimeMinutes: 6,
    pairingNote: 'The ultimate bar snack with draft beer or dry Sherry.'
  },
  {
    id: 'vieiras-gratinadas',
    name: 'Vieiras del Cantábrico Gratinadas',
    nameEs: 'Vieiras con Jamón Ibérico y Gratinado Suave',
    category: 'tapas',
    price: 15.50,
    description: 'Two large scallops baked in their shells with sweet caramelized onions, bits of crispy Ibérico ham, and a delicate herb breadcrumb crust.',
    descriptionEs: 'Dos vieiras grandes en su concha con sofrito de cebolla, virutas de jamón ibérico y gratén crujiente.',
    image: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&w=1000&q=80',
    dietary: { hasSeafood: true },
    prepTimeMinutes: 12,
    pairingNote: 'Superb with a glass of chilled Catalan Cava.'
  },

  // Seafood Specialties & Cazuelas
  {
    id: 'cazuela-mariscos',
    name: 'Cazuela de Mariscos Variados Gabriel',
    nameEs: 'Gran Cazuela de Mariscos Gabriel con Salsa Marinera',
    category: 'seafood',
    price: 28.50,
    description: 'A lavish clay pot overflowing with red prawns, scampi, mussels, clams, razor shells, and fresh fish simmered in rich saffron & white wine marinera broth.',
    descriptionEs: 'Gran cazuela marinera con gambas rojas, cigalas, mejillones, almejas, navajas y pescado del día en salsa marinera de azafrán.',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=1000&q=80',
    popular: true,
    chefSpecial: true,
    dietary: { hasSeafood: true, isGlutenFree: true },
    prepTimeMinutes: 20,
    pairingNote: 'Recommended with our pitcher of Sangria de Cava or a bottle of Priorat Blanco.'
  },
  {
    id: 'lubina-plancha',
    name: 'Lubina a la Espalda con Verduras Asadas',
    nameEs: 'Filete de Lubina Fresca a la Plancha con Aceite de Ajos',
    category: 'seafood',
    price: 22.00,
    description: 'Fresh grilled Mediterranean Sea Bass fillet cooked skin-side crispy, dressed with sizzling garlic chili olive oil, served with roasted rosemary potatoes and grilled vegetables.',
    descriptionEs: 'Filete de lubina fresca con refrito de ajos y guindilla, patatas al horno y verduras a la brasa.',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1000&q=80',
    dietary: { hasSeafood: true, isGlutenFree: true },
    prepTimeMinutes: 16,
    pairingNote: 'A crisp, mineral Catalan Penedès White Wine.'
  },

  // Pastas & Entrées
  {
    id: 'seafood-pasta',
    name: 'Seafood Spaghetti alla Marinera',
    nameEs: 'Espaguetis a la Marinera con Frutos del Mar',
    category: 'pastas',
    price: 19.50,
    description: 'Al dente Italian spaghetti tossed with juicy prawns, mussels, baby calamari, and cherry tomatoes in a fragrant garlic, white wine and parsley bisque sauce.',
    descriptionEs: 'Espaguetis al dente con gambas, mejillones, calamares y tomates cherry en salsa de vino blanco y albahaca fresca.',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1000&q=80',
    popular: true,
    dietary: { hasSeafood: true },
    prepTimeMinutes: 14,
    pairingNote: 'Pairs beautifully with Pinot Grigio or chilled Sangria.'
  },
  {
    id: 'entrecote-brasa',
    name: 'Grilled Beef Entrecôte with Piquillo Peppers',
    nameEs: 'Entrecot de Ternera a la Brasa con Pimientos del Piquillo',
    category: 'pastas',
    price: 23.50,
    description: '300g Prime cut grilled beef steak cooked to your liking, seasoned with rosemary sea salt, served with confit piquillo peppers and golden roasted potatoes.',
    descriptionEs: '300g de lomo de ternera madurada a la brasa con pimientos de piquillo confitados y patatas rústicas.',
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1000&q=80',
    dietary: { isGlutenFree: true },
    prepTimeMinutes: 15,
    pairingNote: 'Pair with our intense Priorat or Rioja Reserva red wine.'
  },

  // Desserts
  {
    id: 'crema-catalana',
    name: 'Authentic Crema Catalana Flambée',
    nameEs: 'Crema Catalana Tradicional Caramelizada',
    category: 'desserts',
    price: 6.50,
    description: 'Silky rich citrus & cinnamon custard topped with a crunchy glass-like layer of blowtorch-caramelized raw sugar. Made strictly to grandmother’s recipe.',
    descriptionEs: 'Crema sedosa aromatizada con canela y piel de limón, caramelizada al momento con costra de azúcar crujiente.',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=1000&q=80',
    popular: true,
    chefSpecial: true,
    dietary: { isVegetarian: true, isGlutenFree: true },
    prepTimeMinutes: 4,
    pairingNote: 'Enjoy with a glass of chilled sweet Moscatel or Spanish espresso.'
  },
  {
    id: 'churros-chocolate',
    name: 'Churros Artesanales con Chocolate Caliente',
    nameEs: 'Ración de Churros Crujientes con Chocolate Puro Espeso',
    category: 'desserts',
    price: 6.00,
    description: 'Freshly piped fried churros dusted in sugar and cinnamon, served with a cup of thick, decadent 70% dark Spanish dipping chocolate.',
    descriptionEs: 'Churros recién fritos crujientes con azúcar y chocolate caliente espeso para mojar.',
    image: 'https://images.unsplash.com/photo-1624300629298-e9de39c13be5?auto=format&fit=crop&w=1000&q=80',
    dietary: { isVegetarian: true },
    prepTimeMinutes: 5,
    pairingNote: 'Pairs perfectly with a Cortado or Carajillo.'
  },
  {
    id: 'tarta-santiago',
    name: 'Traditional Tarta de Santiago',
    nameEs: 'Tarta de Santiago Tradicional con Helado de Vainilla',
    category: 'desserts',
    price: 6.50,
    description: 'Classic Galician flourless almond cake flavored with lemon zest, dusted with powdered sugar displaying the iconic St. James Cross, served with vanilla bean ice cream.',
    descriptionEs: 'Tarta tradicional de almendra molida con ralladura de limón, cruz de Santiago y bola de helado de vainilla.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=80',
    dietary: { isVegetarian: true, isGlutenFree: true },
    prepTimeMinutes: 4,
    pairingNote: 'Pairs delightfully with sweet Pedro Ximénez sherry.'
  },

  // Drinks & Sangria
  {
    id: 'sangria-tinto',
    name: 'Gabriel Signature Red Sangria (Pitcher 1L)',
    nameEs: 'Jarra de Sangría Tradicional de Tinto (1 Litro)',
    category: 'drinks',
    price: 18.50,
    description: 'Our famous house sangria crafted with aged Tempranillo red wine, brandy, Triple Sec, fresh sliced oranges, lemons, green apples, and a touch of cinnamon.',
    descriptionEs: 'Jarra de 1L con vino tinto de la casa, licor de naranja, brandy, fruta fresca troceada y canela en rama.',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1000&q=80',
    popular: true,
    chefSpecial: true,
    dietary: { isVegan: true, isGlutenFree: true },
    servings: 'Serves 3-4 glasses',
    pairingNote: 'Perfect all-around companion for Paellas & Tapas on our terrace.'
  },
  {
    id: 'sangria-cava',
    name: 'Sangria de Cava con Frutos Rojos (Pitcher 1L)',
    nameEs: 'Jarra de Sangría de Cava y Frutas del Bosque',
    category: 'drinks',
    price: 21.00,
    description: 'Sparkling Catalan Brut Cava infused with fresh strawberries, raspberries, mint leaves, peach schnapps, and citrus zest. Incredibly refreshing.',
    descriptionEs: 'Jarra de 1L con Cava catalán Brut, frutos rojos silvestres, menta fresca y licor de melocotón.',
    image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=1000&q=80',
    popular: true,
    dietary: { isVegan: true, isGlutenFree: true },
    servings: 'Serves 3-4 glasses',
    pairingNote: 'Our guests’ highest rated drink for seafood casseroles and warm afternoons.'
  },
  {
    id: 'vino-rioja',
    name: 'Rioja Reserva D.O. (Bottle 75cl)',
    nameEs: 'Vino Tinto Rioja Reserva Bodegas Especial',
    category: 'drinks',
    price: 24.00,
    description: 'Elegant oak-aged Tempranillo with complex notes of ripe blackberry, vanilla, toasted cedar, and velvety soft tannins.',
    descriptionEs: 'Vino tinto crianza en barrica con notas de frutos negros maduros y taninos elegantes.',
    image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=1000&q=80',
    dietary: { isVegan: true, isGlutenFree: true },
    pairingNote: 'Ideal with Entrecôte, Jamón Ibérico, and mature cheeses.'
  },
  {
    id: 'estrella-damm',
    name: 'Estrella Damm Draught Beer (Pint 500ml)',
    nameEs: 'Caña de Cerveza Estrella Damm de Barril',
    category: 'drinks',
    price: 4.80,
    description: 'Barcelona’s signature Mediterranean lager brewed with 100% natural ingredients, barley malt, rice, and hops since 1876. Ice cold.',
    descriptionEs: 'Cerveza mediterránea rubia de barril servida muy fría en copa helada.',
    image: 'https://images.unsplash.com/photo-1608270119859-9943621415df?auto=format&fit=crop&w=1000&q=80',
    dietary: { isVegan: true },
    pairingNote: 'The quintessential companion for Patatas Bravas and Calamares.'
  }
];

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Vanja Šajić',
    authorSubtitle: '3 reviews · 6 photos',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    date: '4 months ago',
    content: 'I recently had the pleasure of dining at Restaurant Gabriel, and it was a truly delightful experience. The food was exceptional—each dish was beautifully presented, full of flavor, and clearly made with fresh, high-quality ingredients. From the mixed seafood to the sangria and crema catalana, everything exceeded our expectations!',
    tags: ['seafood paella', 'sangria', 'outdoor seating'],
    photosCount: 6,
    likesCount: 14,
    ownerReply: {
      date: '4 months ago',
      text: 'Thank you for your wonderful feedback, Vanja! We’re thrilled you enjoyed our Mediterranean flavors and fresh ingredients on the terrace. Looking forward to welcoming you back soon to Placeta del Pi!'
    },
    verified: true
  },
  {
    id: 'rev-2',
    author: 'Samir kazi-tani',
    authorSubtitle: 'Local Guide · 184 reviews · 359 photos',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    date: '1 month ago',
    content: 'I was very skeptical at first seeing it in the heart of the tourist area. We ordered paella, champiñones, and pan con tomate and it was very good. Hamza was fantastic, always smiling, helpful, and the complete opposite of in your face.. he was simply a very nice person who made our evening memorable.',
    tags: ['seafood paella', 'pan con tomate', 'great service'],
    photosCount: 8,
    likesCount: 29,
    ownerReply: {
      date: '1 month ago',
      text: "Thank you so much for your kind words! We're thrilled you enjoyed the paella, champiñones, and pan con tomate. Hamza will be delighted to hear your compliments. We hope to welcome you back soon!"
    },
    verified: true
  },
  {
    id: 'rev-3',
    author: 'Justin Kordis',
    authorSubtitle: '2 reviews · 5 photos',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    date: '3 weeks ago',
    content: 'This restaurant has a really nice atmosphere and is in a great location next to La Rambla and right next to a Basílica (Santa Maria del Pi). The food was very good, and the service was excellent. Our waitress was very friendly and made us feel welcome. I would definitely recommend this restaurant.',
    tags: ['outdoor seating', 'seafood paella', 'atmosphere'],
    photosCount: 5,
    likesCount: 9,
    ownerReply: {
      date: '3 weeks ago',
      text: "Thanks so much for the lovely review! We're thrilled you enjoyed the atmosphere, the spot by La Rambla and the Basílica, the food, and our friendly service. Hope to welcome you back soon for more seafood, tapas, and paella!"
    },
    verified: true
  },
  {
    id: 'rev-4',
    author: 'Elena Rostova',
    authorSubtitle: 'Visitor Review',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    date: '11 hours ago',
    content: 'Еда очень вкусная, цены приятные, большое меню, есть из чего выбирать: паста, паэлья, тапас, много коктейлей. В целом очень понравилось! Атмосфера на площади просто волшебная.',
    tags: ['seafood pasta', 'sangria', 'tapas'],
    photosCount: 3,
    likesCount: 5,
    verified: true
  },
  {
    id: 'rev-5',
    author: 'Claire & Thomas Martin',
    authorSubtitle: 'Food & Travel Enthusiasts · 42 reviews',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    date: '2 weeks ago',
    content: 'The Gould’s razor shell clams (navajas) and the Cazuela de Mariscos were the highlight of our Barcelona trip! Sitting under the stone arches facing the basilica with a pitcher of Sangria de Cava is unforgettable.',
    tags: ["gould's razor shell", 'cazuela de mariscos', 'sangria'],
    photosCount: 4,
    likesCount: 18,
    verified: true
  },
  {
    id: 'rev-6',
    author: 'Alejandro Morales',
    authorSubtitle: 'Barcelona Resident · 95 reviews',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    date: '1 month ago',
    content: 'Las mejores patatas bravas del Barrio Gótico. La textura del arroz negro es perfecta, con socarrat en su punto justo. Gran trato del personal y precios muy razonables para la calidad de producto.',
    tags: ['arròs negre', 'patatas bravas', 'outdoor seating'],
    photosCount: 2,
    likesCount: 11,
    verified: true
  }
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Signature Seafood Paella',
    category: 'paella',
    imageUrl: 'https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=1200&q=80',
    caption: 'Fresh Mediterranean red prawns, mussels, and saffron rice simmered over open flame.'
  },
  {
    id: 'gal-2',
    title: 'Placeta del Pi Historic Terrace',
    category: 'vibe',
    imageUrl: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1200&q=80',
    caption: 'Outdoor dining surrounded by 14th-century Gothic architecture and lively Barcelona charm.'
  },
  {
    id: 'gal-3',
    title: 'Gambas al Ajillo Sizzling in Clay',
    category: 'tapas',
    imageUrl: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=1200&q=80',
    caption: 'Garlic prawns infused with chili and virgin olive oil.'
  },
  {
    id: 'gal-4',
    title: 'Handcrafted Sangria de Cava',
    category: 'drinks',
    imageUrl: 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=1200&q=80',
    caption: 'Sparkling Cava, fresh summer berries, and citrus slices.'
  },
  {
    id: 'gal-5',
    title: 'Cazuela de Mariscos Variados',
    category: 'seafood',
    imageUrl: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=1200&q=80',
    caption: 'Lavish seafood casserole in saffron white wine broth.'
  },
  {
    id: 'gal-6',
    title: 'Authentic Crema Catalana',
    category: 'tapas',
    imageUrl: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=1200&q=80',
    caption: 'Crispy caramelized glass sugar over citrus cinnamon custard.'
  },
  {
    id: 'gal-7',
    title: 'Gould’s Razor Clams a la Plancha',
    category: 'seafood',
    imageUrl: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=1200&q=80',
    caption: 'Seared on volcanic hot plate with garlic and fresh lemon juice.'
  },
  {
    id: 'gal-8',
    title: 'Traditional Black Rice Arròs Negre',
    category: 'paella',
    imageUrl: 'https://images.unsplash.com/photo-1515443961218-a51367888e4b?auto=format&fit=crop&w=1200&q=80',
    caption: 'Squid ink bomba rice with garlic alioli.'
  }
];

export const POPULAR_TIMES_DATA: PopularTimeData[] = [
  { hour: '12 PM', busyLevel: 30, label: 'Opens' },
  { hour: '1 PM', busyLevel: 65, label: 'Lunch rush' },
  { hour: '2 PM', busyLevel: 90, label: 'Peak lunch' },
  { hour: '3 PM', busyLevel: 75 },
  { hour: '4 PM', busyLevel: 45, label: 'Tapas & Drinks' },
  { hour: '5 PM', busyLevel: 40 },
  { hour: '6 PM', busyLevel: 55 },
  { hour: '7 PM', busyLevel: 70, label: 'Aperitivo' },
  { hour: '8 PM', busyLevel: 95, label: 'Dinner starts' },
  { hour: '9 PM', busyLevel: 100, label: 'Peak evening' },
  { hour: '10 PM', busyLevel: 85 },
  { hour: '11 PM', busyLevel: 50, label: 'Late Sangria' }
];

export const FAQ_ITEMS = [
  {
    question: 'Where is Restaurant Gabriel located in Barcelona?',
    answer: 'We are situated at Placeta del Pi, 5, 08002 Barcelona, in the historic Ciutat Vella / Gothic Quarter. We are directly adjacent to the famous 14th-century Gothic Basilica of Santa Maria del Pi, just a 2-minute stroll from La Rambla and Liceu Metro Station.'
  },
  {
    question: 'Do you offer outdoor terrace seating?',
    answer: 'Yes! Our open-air terrace sits directly on the charming pedestrian square of Placeta del Pi, surrounded by historic stone facades and orange trees. You can request terrace seating when booking a table online.'
  },
  {
    question: 'What are your most popular dishes and drinks?',
    answer: 'Our signature dishes include the Seafood Paella Gabriel, Arròs Negre (Black Rice with Squid Ink), Cazuela de Mariscos Variados, Gould’s Razor Clams (Navajas), Patatas Bravas with our secret sauce, authentic Crema Catalana, and our famous 1L pitchers of Red and Cava Sangria.'
  },
  {
    question: 'Do you have vegetarian and gluten-free options?',
    answer: 'Absolutely. We offer an Organic Vegetable Paella, Champiñones al Ajillo, Pimientos de Padrón, Patatas Bravas, and most of our seafood paellas are naturally gluten-free. Please let your server know of any allergies.'
  },
  {
    question: 'Do I need to make a reservation?',
    answer: 'While walk-ins are warmly welcomed, we strongly recommend reserving in advance—especially for dinner (8:00 PM – 10:30 PM) and weekend terrace dining due to high demand.'
  },
  {
    question: 'Is takeaway or delivery available?',
    answer: 'Yes, you can order online directly through this website for fast kerbside pickup or local delivery.'
  }
];
