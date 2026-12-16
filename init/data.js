const mongoose = require("mongoose");

let sampleListing = [
  {
    title: "Pinewood Alpine Hideaway",
    description: "A contemporary wooden cabin surrounded by tall pine trees and breathtaking mountain scenery.",
    image: {
      url: "https://www.bernerbauern.ch/de/berufsbildung/lehrstellenboerse/bilder/phpVJC1izSennerBirchlauibergweltendavidbirri1.jpg",
      filename: "listingImage1"
    },
    price: 4500,
    location: "Manali",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [77.1887, 32.2396]
    }
  },
  {
    title: "The Skyline Residence",
    description: "A sophisticated city apartment featuring elegant interiors, natural light and panoramic urban views.",
    image: {
      url: "https://res.cloudinary.com/luxuryp/images/w_960%2Cc_limit%2Cf_auto%2Cq_auto/ola6hrsnoaaezxventtu/novo_19207191200",
      filename: "listingImage2"
    },
    price: 3200,
    location: "Mumbai",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [72.8777, 19.076]
    }
  },
  {
    title: "Azure Coastline Estate",
    description: "An exclusive tropical villa with a swimming pool, palm trees and beautiful ocean surroundings.",
    image: {
      url: "https://images.luxgive.com/548/best-auction-travel-packages-charity-fundraising-events.jpg",
      filename: "listingImage3"
    },
    price: 7800,
    location: "Goa",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [73.8278, 15.4909]
    }
  },
  {
    title: "Metropolitan Luxe Loft",
    description: "A spacious designer loft with contemporary furnishings and an impressive city atmosphere.",
    image: {
      url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=90",
      filename: "listingImage4"
    },
    price: 6200,
    location: "Delhi",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [77.209, 28.6139]
    }
  },
  {
    title: "Himalayan Cloud Sanctuary",
    description: "A peaceful mountain escape with sweeping views of the Himalayan peaks and surrounding valleys.",
    image: {
      url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1600&q=90",
      filename: "listingImage5"
    },
    price: 3900,
    location: "Shimla",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [77.1734, 31.1048]
    }
  },
  {
    title: "Stillwater Lakeside Retreat",
    description: "A charming lakeside cottage with scenic water views and a calm natural setting.",
    image: {
      url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1600&q=90",
      filename: "listingImage6"
    },
    price: 5100,
    location: "Nainital",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [79.4636, 29.3803]
    }
  },
  {
    title: "Rajputana Heritage Haveli",
    description: "A traditional Rajasthani haveli showcasing detailed frescoes, carved balconies and a beautiful courtyard.",
    image: {
      url: "https://picsum.photos/seed/unique-listing-7/1600/1000",
      filename: "listingImage7"
    },
    price: 5800,
    location: "Jaipur",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [75.7873, 26.9124]
    }
  },
  {
    title: "Whispering Woods Lodge",
    description: "A secluded forest home surrounded by lush greenery and peaceful woodland scenery.",
    image: {
      url: "https://picsum.photos/seed/unique-listing-8/1600/1000",
      filename: "listingImage8"
    },
    price: 4200,
    location: "Rishikesh",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [78.2676, 30.0869]
    }
  },
  {
    title: "Ocean Breeze Studio",
    description: "A bright coastal studio with a private balcony and relaxing sea views.",
    image: {
      url: "https://objectstore.true.nl/prijsvrij%3Aaccommodations/626x416/5WQCU47YKMJXC776NJTCC41MFPDJELE4OLLOZUEP.jpg",
      filename: "listingImage9"
    },
    price: 3500,
    location: "Pondicherry",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [79.8083, 11.9416]
    }
  },
  {
    title: "Meadowcrest Country Estate",
    description: "A spacious countryside farmhouse featuring open landscapes and a relaxing outdoor setting.",
    image: {
      url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=90",
      filename: "listingImage10"
    },
    price: 7000,
    location: "Chandigarh",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [76.7794, 30.7333]
    }
  },
  {
    title: "Peakview Modern Suites",
    description: "A stylish mountain-facing apartment with large windows and contemporary interiors.",
    image: {
      url: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1600&q=90",
      filename: "listingImage11"
    },
    price: 4700,
    location: "Dharamshala",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [76.3234, 32.219]
    }
  },
  {
    title: "Palmshore Holiday Residence",
    description: "A relaxing coastal residence with tropical surroundings and a beautiful seaside atmosphere.",
    image: {
      url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1600&q=90",
      filename: "listingImage12"
    },
    price: 6500,
    location: "Alibaug",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [72.8722, 18.6414]
    }
  },
  {
    title: "The Glasshouse Villa",
    description: "A modern architectural villa with expansive glass windows and elegant open spaces.",
    image: {
      url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=90",
      filename: "listingImage13"
    },
    price: 8500,
    location: "Lonavala",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [73.4062, 18.7546]
    }
  },
  {
    title: "The Old Quarter Residence",
    description: "A character-filled heritage home with traditional architecture near historic city streets.",
    image: {
      url: "https://picsum.photos/seed/unique-listing-14/1600/1000",
      filename: "listingImage14"
    },
    price: 3600,
    location: "Amritsar",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [74.8723, 31.634]
    }
  },
  {
    title: "Emerald Valley Retreat",
    description: "A peaceful hillside property surrounded by lush green valleys and beautiful natural scenery.",
    image: {
      url: "https://picsum.photos/seed/unique-listing-15/1600/1000",
      filename: "listingImage15"
    },
    price: 4300,
    location: "Mussoorie",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [78.0644, 30.4598]
    }
  },
  {
    title: "Riverstone Riverside Stay",
    description: "A cozy riverside cottage with scenic views and a peaceful natural atmosphere.",
    image: {
      url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1600&q=90",
      filename: "listingImage16"
    },
    price: 4800,
    location: "Rishikesh",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [78.2676, 30.0869]
    }
  },
  {
    title: "Golden Dune Desert Lodge",
    description: "A desert-inspired stay surrounded by golden sand dunes and traditional regional architecture.",
    image: {
      url: "https://cdn.enprimeurclub.com/storage/v1/object/public/images/hotels/3aaa9940-ee88-43c8-9c9a-de8d58a91cea/hero1.jpg?quality=90&width=1600",
      filename: "listingImage17"
    },
    price: 4100,
    location: "Jaisalmer",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [70.9083, 26.9157]
    }
  },
  {
    title: "Botanical Garden Residence",
    description: "A spacious villa with landscaped gardens, outdoor seating and a refreshing green environment.",
    image: {
      url: "https://cf-img.villa-finder.com/cf/l/villas/villa-umah-naga/villa-umah-naga-cz5430-68ca644131a4a.png",
      filename: "listingImage18"
    },
    price: 5900,
    location: "Bangalore",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [77.5946, 12.9716]
    }
  },
  {
    title: "Urban Nest Executive Stay",
    description: "A comfortable contemporary apartment close to city attractions, shopping and dining.",
    image: {
      url: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1600&q=90",
      filename: "listingImage19"
    },
    price: 3300,
    location: "Pune",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [73.8567, 18.5204]
    }
  },
  {
    title: "Cedar Ridge Hill Cottage",
    description: "A charming hillside cottage with beautiful views and warm wooden architecture.",
    image: {
      url: "https://picsum.photos/seed/unique-listing-20/1600/1000",
      filename: "listingImage20"
    },
    price: 4600,
    location: "Kasauli",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [76.965, 30.898]
    }
  },
  {
    title: "Maison Lumière Paris",
    description: "An elegant Parisian apartment with refined interiors and classic European charm.",
    image: {
      url: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=90",
      filename: "listingImage21"
    },
    price: 9500,
    location: "Paris",
    country: "France",
    geometry: {
      type: "Point",
      coordinates: [2.3522, 48.8566]
    }
  },
  {
    title: "Aegean Pearl White Villa",
    description: "A bright whitewashed island villa with a swimming pool and spectacular sea views.",
    image: {
      url: "https://www.exceptionalvillas.com/public/upload/listing_photos_resize/w1900xh1900-canaves-oia-3-bed-greece-exceptional-villas-308.jpg",
      filename: "listingImage22"
    },
    price: 12000,
    location: "Santorini",
    country: "Greece",
    geometry: {
      type: "Point",
      coordinates: [25.4615, 36.3932]
    }
  },
  {
    title: "Matterhorn Alpine Chalet",
    description: "A traditional wooden chalet surrounded by dramatic Alpine peaks and mountain scenery.",
    image: {
      url: "https://marketplace.iq-medien.com/seo/1-800x/53c3b73b-8b31-4daa-b108-b3766b65bfab/image.jpg",
      filename: "listingImage23"
    },
    price: 11000,
    location: "Zermatt",
    country: "Switzerland",
    geometry: {
      type: "Point",
      coordinates: [7.7491, 46.0207]
    }
  },
  {
    title: "Ubud Tropical Garden Villa",
    description: "A tropical Balinese villa with lush gardens, wooden details and a private pool.",
    image: {
      url: "https://picsum.photos/seed/unique-listing-24/1600/1000",
      filename: "listingImage24"
    },
    price: 7200,
    location: "Bali",
    country: "Indonesia",
    geometry: {
      type: "Point",
      coordinates: [115.1889, -8.4095]
    }
  },
  {
    title: "Tokyo Urban Micro Residence",
    description: "A smart, modern studio apartment designed for comfortable city living.",
    image: {
      url: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=90",
      filename: "listingImage25"
    },
    price: 8500,
    location: "Tokyo",
    country: "Japan",
    geometry: {
      type: "Point",
      coordinates: [139.6917, 35.6895]
    }
  },
  {
    title: "Brooklyn Bricklane Loft",
    description: "An industrial-inspired loft featuring exposed brick, open spaces and modern furnishings.",
    image: {
      url: "https://picsum.photos/seed/unique-listing-26/1600/1000",
      filename: "listingImage26"
    },
    price: 13000,
    location: "New York",
    country: "United States",
    geometry: {
      type: "Point",
      coordinates: [-74.006, 40.7128]
    }
  },
  {
    title: "Kensington Townhouse",
    description: "A classic London townhouse with elegant architecture and welcoming interiors.",
    image: {
      url: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1600&q=90",
      filename: "listingImage27"
    },
    price: 11500,
    location: "London",
    country: "United Kingdom",
    geometry: {
      type: "Point",
      coordinates: [-0.1276, 51.5072]
    }
  },
  {
    title: "Skyline Signature Suites",
    description: "A luxury high-rise apartment with sleek interiors and impressive city skyline views.",
    image: {
      url: "https://picsum.photos/seed/unique-listing-28/1600/1000",
      filename: "listingImage28"
    },
    price: 14000,
    location: "Dubai",
    country: "United Arab Emirates",
    geometry: {
      type: "Point",
      coordinates: [55.2708, 25.2048]
    }
  },
  {
    title: "Amalfi Cliffside Residence",
    description: "A Mediterranean villa overlooking the coastline with bright terraces and scenic sea views.",
    image: {
      url: "https://picsum.photos/seed/unique-listing-29/1600/1000",
      filename: "listingImage29"
    },
    price: 15500,
    location: "Amalfi",
    country: "Italy",
    geometry: {
      type: "Point",
      coordinates: [14.6029, 40.634]
    }
  },
  {
    title: "Aurora Wilderness Cabin",
    description: "A warm wooden cabin set in a dramatic Nordic landscape surrounded by natural beauty.",
    image: {
      url: "https://picsum.photos/seed/unique-listing-30/1600/1000",
      filename: "listingImage30"
    },
    price: 9000,
    location: "Reykjavik",
    country: "Iceland",
    geometry: {
      type: "Point",
      coordinates: [-21.9426, 64.1466]
    }
  },
  {
    title: "Evergreen Lakefront House",
    description: "A peaceful lake house with forest surroundings and beautiful waterfront scenery.",
    image: {
      url: "https://picsum.photos/seed/unique-listing-31/1600/1000",
      filename: "listingImage31"
    },
    price: 8000,
    location: "Toronto",
    country: "Canada",
    geometry: {
      type: "Point",
      coordinates: [-79.3832, 43.6532]
    }
  },
  {
    title: "Pacific Sandstone Beach House",
    description: "A contemporary coastal home with bright interiors and a relaxing beachside atmosphere.",
    image: {
      url: "https://picsum.photos/seed/unique-listing-32/1600/1000",
      filename: "listingImage32"
    },
    price: 10500,
    location: "Sydney",
    country: "Australia",
    geometry: {
      type: "Point",
      coordinates: [151.2093, -33.8688]
    }
  },
  {
    title: "Riad Jardin Marrakech",
    description: "A traditional Moroccan riad featuring an ornate courtyard, tiled details and a peaceful fountain.",
    image: {
      url: "https://picsum.photos/seed/unique-listing-33/1600/1000",
      filename: "listingImage33"
    },
    price: 6500,
    location: "Marrakech",
    country: "Morocco",
    geometry: {
      type: "Point",
      coordinates: [-7.9811, 31.6295]
    }
  },
  {
    title: "Tejo Riverfront Apartment",
    description: "A bright Lisbon apartment with stylish interiors and easy access to the waterfront.",
    image: {
      url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=90",
      filename: "listingImage34"
    },
    price: 7000,
    location: "Lisbon",
    country: "Portugal",
    geometry: {
      type: "Point",
      coordinates: [-9.1393, 38.7223]
    }
  },
  {
    title: "Mykonos Seabreeze House",
    description: "A charming Greek island home with traditional white architecture and beautiful sea views.",
    image: {
      url: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1600&q=90",
      filename: "listingImage35"
    },
    price: 8800,
    location: "Mykonos",
    country: "Greece",
    geometry: {
      type: "Point",
      coordinates: [25.3289, 37.4467]
    }
  },
  {
    title: "Southern Alps Panorama Lodge",
    description: "A contemporary mountain home with sweeping views of the Southern Alps and surrounding landscape.",
    image: {
      url: "https://picsum.photos/seed/unique-listing-36/1600/1000",
      filename: "listingImage36"
    },
    price: 9200,
    location: "Queenstown",
    country: "New Zealand",
    geometry: {
      type: "Point",
      coordinates: [168.6626, -45.0312]
    }
  },
  {
    title: "Malibu Oceanfront Modern",
    description: "A modern beach villa with expansive windows and a beautiful Pacific Ocean setting.",
    image: {
      url: "https://picsum.photos/seed/unique-listing-37/1600/1000",
      filename: "listingImage37"
    },
    price: 12500,
    location: "Malibu",
    country: "United States",
    geometry: {
      type: "Point",
      coordinates: [-118.7798, 34.0259]
    }
  },
  {
    title: "Canal House Amsterdam",
    description: "A charming canal-side residence inspired by the historic architecture of Amsterdam.",
    image: {
      url: "https://picsum.photos/seed/unique-listing-38/1600/1000",
      filename: "listingImage38"
    },
    price: 9800,
    location: "Amsterdam",
    country: "Netherlands",
    geometry: {
      type: "Point",
      coordinates: [4.9041, 52.3676]
    }
  },
  {
    title: "Vienna Grand Residence",
    description: "A refined European apartment with timeless architectural details and elegant interiors.",
    image: {
      url: "https://picsum.photos/seed/unique-listing-39/1600/1000",
      filename: "listingImage39"
    },
    price: 7600,
    location: "Vienna",
    country: "Austria",
    geometry: {
      type: "Point",
      coordinates: [16.3738, 48.2082]
    }
  },
  {
    title: "Bohemian Old Town House",
    description: "A welcoming historic-style residence near the beautiful streets of Prague's old town.",
    image: {
      url: "https://picsum.photos/seed/unique-listing-40/1600/1000",
      filename: "listingImage40"
    },
    price: 6900,
    location: "Prague",
    country: "Czech Republic",
    geometry: {
      type: "Point",
      coordinates: [14.4378, 50.0755]
    }
  },
  {
    title: "Kerala Lagoon Serenity Villa",
    description: "A tranquil waterfront villa surrounded by tropical greenery and Kerala's famous backwaters.",
    image: {
      url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=90",
      filename: "listingImage41"
    },
    price: 5400,
    location: "Alappuzha",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [76.3388, 9.4981]
    }
  },
  {
    title: "Lake Pichola Royal Residence",
    description: "A regal lakeside stay inspired by the grand palaces and heritage architecture of Rajasthan.",
    image: {
      url: "https://picsum.photos/seed/unique-listing-42/1600/1000",
      filename: "listingImage42"
    },
    price: 6800,
    location: "Udaipur",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [73.7125, 24.5854]
    }
  },
  {
    title: "Ganga Ghat Heritage Stay",
    description: "A traditional riverside guesthouse with a cultural atmosphere near the historic Ganges riverfront.",
    image: {
      url: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1600&q=90",
      filename: "listingImage43"
    },
    price: 2800,
    location: "Varanasi",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [82.9739, 25.3176]
    }
  },
  {
    title: "Kanchenjunga View Lodge",
    description: "A mountain lodge surrounded by Himalayan scenery and peaceful pine forests.",
    image: {
      url: "https://picsum.photos/seed/unique-listing-44/1600/1000",
      filename: "listingImage44"
    },
    price: 3700,
    location: "Gangtok",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [88.6138, 27.3389]
    }
  },
  {
    title: "Misty Coffee Plantation Homestay",
    description: "A countryside estate stay surrounded by lush coffee plantations and rolling green hills.",
    image: {
      url: "https://picsum.photos/seed/unique-listing-45/1600/1000",
      filename: "listingImage45"
    },
    price: 4500,
    location: "Coorg",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [75.7382, 12.3375]
    }
  },
  {
    title: "Bluebell Hill Garden Cottage",
    description: "A cozy cottage set among beautiful gardens and the scenic hills of the Nilgiris.",
    image: {
      url: "https://picsum.photos/seed/unique-listing-46/1600/1000",
      filename: "listingImage46"
    },
    price: 3400,
    location: "Ooty",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [76.695, 11.4102]
    }
  },
  {
    title: "Tea Valley View Bungalow",
    description: "A scenic bungalow overlooking lush green tea plantations and misty mountain slopes.",
    image: {
      url: "https://picsum.photos/seed/unique-listing-47/1600/1000",
      filename: "listingImage47"
    },
    price: 4300,
    location: "Munnar",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [77.062, 10.0889]
    }
  },
  {
    title: "Dal Lake Wooden Retreat",
    description: "A traditional wooden retreat with beautiful lake surroundings and views of the Kashmir valley.",
    image: {
      url: "https://picsum.photos/seed/unique-listing-48/1600/1000",
      filename: "listingImage48"
    },
    price: 5000,
    location: "Srinagar",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [74.7973, 34.0837]
    }
  },
  {
    title: "Ladakh Mountain Courtyard Stay",
    description: "A welcoming mountain homestay featuring traditional regional architecture and dramatic landscapes.",
    image: {
      url: "https://picsum.photos/seed/unique-listing-49/1600/1000",
      filename: "listingImage49"
    },
    price: 3000,
    location: "Leh",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [77.5771, 34.1526]
    }
  },
  {
    title: "Atlantic Horizon Apartment",
    description: "A modern ocean-view apartment with bright interiors and a beautiful coastal setting.",
    image: {
      url: "https://picsum.photos/seed/unique-listing-50/1600/1000",
      filename: "listingImage50"
    },
    price: 7800,
    location: "Cape Town",
    country: "South Africa",
    geometry: {
      type: "Point",
      coordinates: [18.4241, -33.9249]
    }
  },
  {
    title: "Savannah Sunset Safari Lodge",
    description: "A nature-inspired safari lodge with open landscapes and a peaceful wilderness atmosphere.",
    image: {
      url: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1600&q=90",
      filename: "listingImage51"
    },
    price: 8900,
    location: "Nairobi",
    country: "Kenya",
    geometry: {
      type: "Point",
      coordinates: [36.8219, -1.2921]
    }
  },
  {
    title: "Sahara Oasis Residence",
    description: "A desert-inspired villa with warm architectural tones and a peaceful oasis-style setting.",
    image: {
      url: "https://picsum.photos/seed/unique-listing-52/1600/1000",
      filename: "listingImage52"
    },
    price: 5700,
    location: "Cairo",
    country: "Egypt",
    geometry: {
      type: "Point",
      coordinates: [31.2357, 30.0444]
    }
  }
];

module.exports = { data: sampleListing };