/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, Cat, Review, CafeEvent, GalleryItem } from './types';

// Let's use the generated image paths precisely as they are saved
export const IMAGES = {
  heroCafe: 'https://i.ibb.co/LdGxLs8q/pexels-eyupcan-timur-424989336-34006891.jpg',
  strawberryPancakes: 'https://i.ibb.co/6RtDrf26/image.png',
  matchaLatte: 'https://i.ibb.co/dJtxWMvR/image.png',
};

export const menuItems: MenuItem[] = [
  {
    id: 'm1',
    name: 'Strawberry Soufflé Pancakes',
    category: 'Breakfast',
    price: 1260,
    description: 'Ultra-fluffy Japanese soufflé pancakes topped with fresh strawberries, pure maple syrup, and hand-whipped cream.',
    image: IMAGES.strawberryPancakes,
    tags: ['Vegetarian', 'Warm', 'Signature'],
    chefRecommendation: true
  },
  {
    id: 'm2',
    name: 'Classic Cheeseburger',
    category: 'Lunch',
    price: 1300,
    description: 'Juicy grass-fed beef patty with melted cheddar cheese, fresh lettuce, tomato, and house burger sauce on a toasted brioche bun.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&h=600&fit=crop',
    tags: ['Warm', 'Hearty'],
    chefRecommendation: false
  },
  {
    id: 'm3',
    name: 'Creamy Alfredo Pasta',
    category: 'Dinner',
    price: 1435,
    description: 'Fettuccine pasta tossed in a rich, velvety Parmesan garlic butter cream sauce, topped with fresh parsley and a dash of white pepper.',
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=600&h=600&fit=crop',
    tags: ['Vegetarian', 'Warm'],
    chefRecommendation: true
  },
  {
    id: 'm4',
    name: 'Cat-Art Matcha Latte',
    category: 'Drinks',
    price: 565,
    description: 'Premium organic Uji matcha whisked with warm milk of your choice and finished with an adorable kitty-face latte art.',
    image: IMAGES.matchaLatte,
    tags: ['Vegan Option', 'Warm', 'Signature'],
    chefRecommendation: true
  },
  {
    id: 'm5',
    name: 'Strawberry Shortcake',
    category: 'Desserts',
    price: 740,
    description: 'Light, airy sponge cake layered with sweet strawberry glaze, fresh strawberry slices, and soft whipped cream.',
    image: 'https://i.ibb.co/6RLcsHqF/classic-Strawberry-shortcake-dessert-recipe.jpg',
    tags: ['Vegetarian', 'Sweet'],
    chefRecommendation: false
  },
  {
    id: 'm6',
    name: 'Cozy Caramel Latte',
    category: 'Drinks',
    price: 520,
    description: 'Espresso with steamed oat milk, velvety micro-foam, and a sweet, house-made salted caramel drizzle.',
    image: 'https://i.ibb.co/QFSbLbx5/cozy-morning-scene-with-a-steaming-cup-of-caramel-latte-on-a-wooden-table-next-to-a-book-photo.jpg',
    tags: ['Vegetarian', 'Warm'],
    chefRecommendation: false
  },
  {
    id: 'm7',
    name: 'Garden Avocado Toast',
    category: 'Breakfast',
    price: 1000,
    description: 'Smashed Haas avocado on toasted artisanal sourdough, topped with heirloom cherry tomatoes, microgreens, and a drizzle of balsamic glaze.',
    image: 'https://i.ibb.co/0jz9z9fb/brain-nourishing-food-whole-grain-toast-topped-smashed-avocado-cheese-345627539.jpg',
    tags: ['Vegan', 'Healthy'],
    chefRecommendation: false
  },
  {
    id: 'm8',
    name: 'Caprese Panini',
    category: 'Lunch',
    price: 1090,
    description: 'Fresh mozzarella, vine-ripened tomatoes, and house-made basil pesto pressed on sourdough bread, toasted to golden perfection.',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=600&h=600&fit=crop',
    tags: ['Vegetarian', 'Nut-Free Option'],
    chefRecommendation: false
  },
  {
    id: 'm9',
    name: 'Margherita Hearth Pizza',
    category: 'Dinner',
    price: 1480,
    description: 'Thin-crust stone-baked pizza topped with aromatic vine tomato marinara sauce, fresh milk mozzarella pearls, and torn organic sweet basil.',
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=600&h=600&fit=crop',
    tags: ['Vegetarian', 'Warm'],
    chefRecommendation: false
  },
  {
    id: 'm10',
    name: 'Rainbow French Macarons',
    category: 'Desserts',
    price: 780,
    description: 'A delicate box of four hand-crafted French macarons in pastel lavender, rose, matcha, and vanilla cream flavors.',
    image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?q=80&w=600&h=600&fit=crop',
    tags: ['Gluten-Free', 'Sweet'],
    chefRecommendation: true
  },
  {
    id: 'm11',
    name: 'Chocolate Lava Blossom',
    category: 'Desserts',
    price: 825,
    description: 'Decadent chocolate fudge cake with a rich molten lava core, served warm with a scoop of organic vanilla bean ice cream.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=600&h=600&fit=crop',
    tags: ['Vegetarian', 'Warm', 'Sweet'],
    chefRecommendation: false
  },
  {
    id: 'm12',
    name: 'Hibiscus Rose Tea Sparkler',
    category: 'Drinks',
    price: 480,
    description: 'A refreshing iced sparkling tea infused with organic wild hibiscus flowers, rose petals, and a squeeze of fresh key lime.',
    image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?q=80&w=600&h=600&fit=crop',
    tags: ['Vegan', 'Iced', 'Refreshing'],
    chefRecommendation: false
  }
];

export const catsList: Cat[] = [
  {
    id: 'c1',
    name: 'Mochi',
    age: 2,
    breed: 'Scottish Fold',
    favoriteSnack: 'Freeze-dried Salmon',
    personality: 'Sleepy',
    bio: 'Mochi is the undisputed king of afternoon naps. His favorite hobbies include finding the warmest ray of sunlight on the floor and subtly reclaiming customers warm chairs the second they stand up.',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=600&h=600&fit=crop',
    purrCount: 1420,
    lovePoints: 340
  },
  {
    id: 'c2',
    name: 'Biscuit',
    age: 3,
    breed: 'Orange Tabby',
    favoriteSnack: 'Creamy Lickable Treats',
    personality: 'Sweet',
    bio: 'Biscuit runs the professional "kneading bakery" here at the café. He is exceptionally affectionate, has a constant gentle motor-purr, and will happily crawl into your lap if you are wearing a soft sweater.',
    image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=600&h=600&fit=crop',
    purrCount: 1890,
    lovePoints: 420
  },
  {
    id: 'c3',
    name: 'Luna',
    age: 1,
    breed: 'Bombay Cat',
    favoriteSnack: 'Catnip Mice crumbs',
    personality: 'Playful',
    bio: 'Luna is a sleek black beauty with infinite energy. She loves to hunt red laser dots, chase feather wands, and show off her high-jumping skills. She is guaranteed to make you laugh with her playful acrobatics.',
    image: 'https://i.ibb.co/ZzBnmk6G/ce28b6ed9dba3a7a027fbbf538e9dd8e.jpg',
    purrCount: 950,
    lovePoints: 210
  },
  {
    id: 'c4',
    name: 'Chai',
    age: '6 months',
    breed: 'Siamese Point',
    favoriteSnack: 'Tuna flakes',
    personality: 'Sweet',
    bio: 'Chai is our youngest resident! She is incredibly social and curious, often tilting her head and letting out soft chirps to greet visitors. She loves being cradled like a baby and taking naps in cozy baskets.',
    image: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?q=80&w=600&h=600&fit=crop',
    purrCount: 2210,
    lovePoints: 512
  },
  {
    id: 'c5',
    name: 'Oreo',
    age: 4,
    breed: 'Tuxedo Domestic',
    favoriteSnack: 'Chicken Jerky',
    personality: 'Sassy',
    bio: 'Oreo is dressed to impress in a permanent tuxedo. He is a cat of high standards; he loves being praised and getting chin scratches on his own terms, and enjoys observing the café from the highest shelf on the cat wall.',
    image: 'https://images.unsplash.com/photo-1533743983669-94fa5c4338ec?q=80&w=600&h=600&fit=crop',
    purrCount: 680,
    lovePoints: 180
  },
  {
    id: 'c6',
    name: 'Lily',
    age: 2,
    breed: 'Calico Longhair',
    favoriteSnack: 'Freeze-dried Chicken',
    personality: 'Playful',
    bio: 'Lily is a gorgeous fluffy calico who loves to interact with people. Her favorite toy is a soft hair-tie or wool balls, and she will fetch them and bring them back to your table so you can throw them again!',
    image: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?q=80&w=600&h=600&fit=crop',
    purrCount: 1100,
    lovePoints: 295
  }
];

export const reviewsList: Review[] = [
  {
    id: 'r1',
    author: 'Emily Watson',
    rating: 5,
    text: 'Whiskers & Whisk is literally the cutest café I have ever visited! The Japanese-style interior is so serene, and Mochi fell asleep right on my lap. The strawberry soufflé pancakes were like fluffy sweet clouds!',
    date: 'June 18, 2026'
  },
  {
    id: 'r2',
    author: 'Chloe Simmons',
    rating: 5,
    text: 'A cozy little escape from the busy city. The cat-art matcha latte is almost too adorable to drink, and Biscuit made me biscuits on my cardigan. I spent three hours here writing and felt so peaceful.',
    date: 'June 30, 2026'
  },
  {
    id: 'r3',
    author: 'Sophia Martinez',
    rating: 5,
    text: 'The warm pancakes and cute cats made my entire week. I love that all the cats are rescues and looking for forever homes. The staff are incredibly friendly and teach you how to safely play with the kitties.',
    date: 'July 2, 2026'
  }
];

export const eventsList: CafeEvent[] = [
  {
    id: 'e1',
    title: 'Purrs & Poses: Cat Yoga',
    date: 'Saturday, September 12',
    time: '9:00 AM - 10:30 AM',
    description: 'A gentle vinyasa flow class guided by an expert instructor, surrounded by our playful resident cats who might join you on your mat or nap under your bridge pose.',
    price: 2175,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&h=400&fit=crop',
    category: 'Relaxation',
    spotsLeft: 4
  },
  {
    id: 'e2',
    title: 'Meow & Matcha Social',
    date: 'Wednesday, September 16',
    time: '5:00 PM - 7:00 PM',
    description: 'An evening of premium matcha tasting, delicious strawberry desserts, and a presentation on Japanese cat-café history, followed by dedicated one-on-one play sessions with our cats.',
    price: 1565,
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?q=80&w=600&h=400&fit=crop',
    category: 'Social',
    spotsLeft: 8
  },
  {
    id: 'e3',
    title: 'Cozy Book Club Night',
    date: 'Thursday, September 24',
    time: '6:30 PM - 8:00 PM',
    description: 'Bring your current read and join our book club for a peaceful reading hour in the presence of purring cats, followed by sweet treats and cozy conversations with fellow book and animal lovers.',
    price: 1045,
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=600&h=400&fit=crop',
    category: 'Workshop',
    spotsLeft: 6
  },
  {
    id: 'e4',
    title: 'Sweet Sunday Adoption Day',
    date: 'Sunday, September 27',
    time: '1:00 PM - 4:00 PM',
    description: 'We partner with the local animal shelter to bring down wonderful adoptable rescue kittens! Meet potential family members and learn about safe fostering in a supportive, cozy atmosphere.',
    price: 0,
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=600&h=400&fit=crop',
    category: 'Adoption',
    spotsLeft: 20
  }
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'g1',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=600&h=600&fit=crop',
    category: 'Cats',
    caption: 'Mochi peacefully dreaming in the afternoon sun.'
  },
  {
    id: 'g2',
    image: IMAGES.strawberryPancakes,
    category: 'Food',
    caption: 'Our signature fluffy Strawberry Soufflé Pancakes.'
  },
  {
    id: 'g3',
    image: 'https://i.ibb.co/1tG759x8/image.png',
    category: 'Interior',
    caption: 'A glimpse into our sunlit, cozy seating corner.'
  },
  {
    id: 'g4',
    image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=600&h=600&fit=crop',
    category: 'Cats',
    caption: 'Biscuit checking in on a customer study session.'
  },
  {
    id: 'g5',
    image: IMAGES.matchaLatte,
    category: 'Food',
    caption: 'Organic Matcha Latte with a custom sleeping kitty design.'
  },
  {
    id: 'g6',
    image: 'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?q=80&w=600&h=600&fit=crop',
    category: 'Cats',
    caption: 'Curious Chai investigating a stray toy.'
  },
  {
    id: 'g7',
    image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?q=80&w=600&h=600&fit=crop',
    category: 'Food',
    caption: 'Handmade colorful French macarons in cute boxes.'
  },
  {
    id: 'g8',
    image: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?q=80&w=600&h=600&fit=crop',
    category: 'Moments',
    caption: 'A heartwarming cuddle with Lily near the window.'
  }
];
