import React, { createContext, useContext, useState, useEffect } from 'react';

// Import category images
import categoryElectronicsImg from '@/assets/category-electronics.jpg';
import categoryElectronicsVariantImg from '@/assets/category-electronics_variant_1.jpg';
import categoryFashionImg from '@/assets/category-fashion.jpg';
import categoryHomeImg from '@/assets/category-home.jpg';

const ProductContext = createContext(undefined);

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    // Mock data - in real app, this would be an API call
    const mockProducts = [
      {
        id: 1,
        name: 'Wireless Headphones',
        price: 99.99,
        originalPrice: 129.99,
        description: 'High-quality wireless headphones with noise cancellation and premium sound quality.',
        images: [
          'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Electronics',
        rating: 4.5,
        reviewCount: 128,
        supplierName: 'AudioTech Inc.',
        stock: 25,
        isFlashSale: false,
        specifications: {
          'Driver Size': '40mm',
          'Battery Life': '30 hours',
          'Connectivity': 'Bluetooth 5.0',
          'Weight': '250g'
        }
      },
      {
        id: 2,
        name: 'Smart Watch',
        price: 199.99,
        description: 'Fitness tracking smart watch with heart rate monitor and GPS.',
        images: [
          'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Electronics',
        rating: 4.2,
        reviewCount: 89,
        supplierName: 'WearTech Corp.',
        stock: 15,
        isFlashSale: true,
        specifications: {
          'Display': '1.4" AMOLED',
          'Battery Life': '7 days',
          'Water Resistance': '50m',
          'Sensors': 'Heart Rate, GPS, Accelerometer'
        }
      },
      {
        id: 8,
        name: 'Garden Tools Set',
        price: 59.99,
        description: 'Complete set of essential garden tools for professional gardening.',
        images: [
          'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Home & Garden',
        rating: 4.3,
        reviewCount: 89,
        supplierName: 'GardenMaster Tools',
        stock: 18,
        isFlashSale: false,
        specifications: {
          'Tools Included': 'Shovel, Rake, Pruner, Gloves',
          'Material': 'Steel & Wood',
          'Warranty': '1 Year',
          'Storage': 'Carrying Case'
        }
      },
      {
        id: 4,
        name: 'Mechanical Keyboard',
        price: 129.99,
        description: 'RGB mechanical gaming keyboard with blue switches for tactile feedback.',
        images: [
          'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Electronics',
        rating: 4.6,
        reviewCount: 342,
        supplierName: 'KeyMaster Gaming',
        stock: 12,
        isFlashSale: false,
        specifications: {
          'Switch Type': 'Blue Mechanical',
          'Backlighting': 'RGB',
          'Connectivity': 'USB-C',
          'Key Layout': 'Full Size'
        }
      },
      {
        id: 5,
        name: 'Wireless Mouse',
        price: 39.99,
        originalPrice: 49.99,
        description: 'Ergonomic wireless mouse with precision tracking and long battery life.',
        images: [
          'https://images.unsplash.com/photo-1527814050087-3793815479db?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1605773527852-c546a8584ea3?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Electronics',
        rating: 4.3,
        reviewCount: 178,
        supplierName: 'PointerPro',
        stock: 30,
        isFlashSale: false,
        specifications: {
          'DPI': '1600',
          'Battery Life': '12 months',
          'Connectivity': '2.4GHz Wireless',
          'Buttons': '6 programmable'
        }
      },
      {
        id: 6,
        name: 'Running Shoes',
        price: 89.99,
        description: 'Comfortable running shoes designed for all terrains and weather conditions.',
        images: [
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Sports',
        rating: 4.4,
        reviewCount: 203,
        supplierName: 'RunFit Athletics',
        stock: 22,
        isFlashSale: false,
        specifications: {
          'Sole': 'Cushioned EVA',
          'Upper': 'Mesh',
          'Weight': '280g',
          'Sizes': '6-12 US'
        }
      },
      {
        id: 7,
        name: 'Cotton T-Shirt',
        price: 24.99,
        originalPrice: 34.99,
        description: 'Soft 100% cotton t-shirt available in multiple colors.',
        images: [
          'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Fashion',
        rating: 4.1,
        reviewCount: 156,
        supplierName: 'CottonComfort',
        stock: 50,
        isFlashSale: false,
        specifications: {
          'Material': '100% Cotton',
          'Fit': 'Regular',
          'Care': 'Machine Wash',
          'Sizes': 'S-XXL'
        }
      },
      {
        id: 3,
        name: 'Laptop Stand',
        price: 49.99,
        originalPrice: 69.99,
        description: 'Ergonomic aluminum laptop stand for better posture and cooling.',
        images: [
          'https://images.unsplash.com/photo-1587614295999-6c1f4c4b98ea?w=400&h=400&fit=crop&crop=center'
        ],
        category: 'Home & Garden',
        rating: 4.7,
        reviewCount: 256,
        supplierName: 'ErgoTech Solutions',
        stock: 40,
        isFlashSale: false,
        specifications: {
          'Material': 'Aluminum',
          'Height Adjustable': 'Yes (3 levels)',
          'Max Load': '15kg',
          'Dimensions': '40x25x10cm'
        }
      },
      // Books Category
      {
        id: 9,
        name: 'The Psychology of Money',
        price: 16.99,
        originalPrice: 24.99,
        description: 'Timeless lessons on wealth, greed, and happiness by Morgan Housel.',
        images: [
          'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Books',
        rating: 4.8,
        reviewCount: 1247,
        supplierName: 'BookWise Publishers',
        stock: 35,
        isFlashSale: false,
        specifications: {
          'Author': 'Morgan Housel',
          'Pages': '256',
          'Format': 'Paperback',
          'Language': 'English',
          'ISBN': '978-0857197689'
        }
      },
      {
        id: 10,
        name: 'Atomic Habits',
        price: 18.99,
        description: 'An Easy & Proven Way to Build Good Habits & Break Bad Ones.',
        images: [
          'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Books',
        rating: 4.9,
        reviewCount: 2156,
        supplierName: 'BookWise Publishers',
        stock: 28,
        isFlashSale: true,
        specifications: {
          'Author': 'James Clear',
          'Pages': '320',
          'Format': 'Hardcover',
          'Language': 'English',
          'ISBN': '978-0735211292'
        }
      },
      // Beauty Category
      {
        id: 11,
        name: 'Luxury Skincare Set',
        price: 89.99,
        originalPrice: 129.99,
        description: 'Complete skincare routine with cleanser, toner, serum, and moisturizer.',
        images: [
          'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Beauty',
        rating: 4.6,
        reviewCount: 423,
        supplierName: 'GlowBeauty Co.',
        stock: 22,
        isFlashSale: false,
        specifications: {
          'Skin Type': 'All Skin Types',
          'Products': '4-piece set',
          'Cruelty Free': 'Yes',
          'Vegan': 'Yes',
          'Volume': '30ml each'
        }
      },
      {
        id: 12,
        name: 'Professional Hair Dryer',
        price: 79.99,
        description: 'Ionic hair dryer with multiple heat settings and diffuser attachment.',
        images: [
          'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1582095133179-bfd08e2fc6b3?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Beauty',
        rating: 4.4,
        reviewCount: 189,
        supplierName: 'StylePro Beauty',
        stock: 15,
        isFlashSale: false,
        specifications: {
          'Power': '1800W',
          'Heat Settings': '3',
          'Speed Settings': '2',
          'Attachments': 'Diffuser, Concentrator',
          'Cord Length': '3m'
        }
      },
      // Toys Category
      {
        id: 13,
        name: 'Building Blocks Set',
        price: 34.99,
        originalPrice: 49.99,
        description: 'Creative building blocks set with 500+ pieces for endless imagination.',
        images: [
          'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Toys',
        rating: 4.7,
        reviewCount: 567,
        supplierName: 'PlayMaster Toys',
        stock: 40,
        isFlashSale: false,
        specifications: {
          'Pieces': '500+',
          'Age Range': '3-12 years',
          'Material': 'Plastic',
          'Compatible': 'LEGO compatible',
          'Storage': 'Plastic container'
        }
      },
      {
        id: 14,
        name: 'Remote Control Car',
        price: 45.99,
        description: 'High-speed RC car with rechargeable battery and LED lights.',
        images: [
          'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Toys',
        rating: 4.3,
        reviewCount: 234,
        supplierName: 'SpeedRacer Toys',
        stock: 18,
        isFlashSale: true,
        specifications: {
          'Speed': 'Up to 15km/h',
          'Battery': 'Rechargeable Li-ion',
          'Range': '50m',
          'Features': 'LED lights, Forward/Reverse',
          'Charge Time': '2 hours'
        }
      },
      // Automotive Category
      {
        id: 15,
        name: 'Car Air Freshener Set',
        price: 12.99,
        description: 'Premium car air fresheners with long-lasting fragrance in multiple scents.',
        images: [
          'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Automotive',
        rating: 4.2,
        reviewCount: 145,
        supplierName: 'AutoEssentials',
        stock: 60,
        isFlashSale: false,
        specifications: {
          'Scents': 'Lavender, Citrus, Ocean',
          'Duration': '60 days',
          'Quantity': '3 pack',
          'Attachment': 'Vent clip',
          'Size': '2.5" x 1.5"'
        }
      },
      {
        id: 16,
        name: 'Dashboard Camera',
        price: 89.99,
        originalPrice: 119.99,
        description: 'Full HD dashboard camera with night vision and loop recording.',
        images: [
          'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Automotive',
        rating: 4.5,
        reviewCount: 312,
        supplierName: 'SafeDrive Tech',
        stock: 12,
        isFlashSale: false,
        specifications: {
          'Resolution': '1080p Full HD',
          'Night Vision': 'Yes',
          'Storage': 'MicroSD up to 128GB',
          'Viewing Angle': '140°',
          'Power': 'Car charger included'
        }
      },
      // Health Category
      {
        id: 17,
        name: 'Fitness Resistance Bands',
        price: 24.99,
        description: 'Set of 5 resistance bands for full-body workout and strength training.',
        images: [
          'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Health',
        rating: 4.4,
        reviewCount: 278,
        supplierName: 'FitLife Essentials',
        stock: 45,
        isFlashSale: false,
        specifications: {
          'Resistance Levels': '5 (Extra Light to Heavy)',
          'Material': 'Natural Latex',
          'Length': '48"',
          'Includes': 'Door anchor, ankle straps',
          'Carry Bag': 'Yes'
        }
      },
      {
        id: 18,
        name: 'Digital Blood Pressure Monitor',
        price: 39.99,
        originalPrice: 59.99,
        description: 'Automatic blood pressure monitor with large display and memory function.',
        images: [
          'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Health',
        rating: 4.6,
        reviewCount: 189,
        supplierName: 'HealthTech Medical',
        stock: 25,
        isFlashSale: false,
        specifications: {
          'Measurement': 'Upper Arm',
          'Memory': '90 readings',
          'Display': 'Large LCD',
          'Power': '4 AA batteries',
          'Cuff Size': '22-42cm'
        }
      },
      // Jewelry Category
      {
        id: 19,
        name: 'Silver Necklace Set',
        price: 79.99,
        description: 'Elegant sterling silver necklace with matching earrings and bracelet.',
        images: [
          'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Jewelry',
        rating: 4.7,
        reviewCount: 156,
        supplierName: 'SilverCraft Jewelry',
        stock: 8,
        isFlashSale: true,
        specifications: {
          'Material': 'Sterling Silver (925)',
          'Plating': '18K Gold',
          'Chain Length': '18"',
          'Clasp': 'Lobster claw',
          'Includes': 'Necklace, Earrings, Bracelet'
        }
      },
      {
        id: 20,
        name: 'Crystal Stud Earrings',
        price: 29.99,
        originalPrice: 49.99,
        description: 'Beautiful crystal stud earrings in various colors, hypoallergenic.',
        images: [
          'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Jewelry',
        rating: 4.3,
        reviewCount: 89,
        supplierName: 'CrystalClear Accessories',
        stock: 30,
        isFlashSale: false,
        specifications: {
          'Material': 'Crystal & Silver',
          'Back': 'Push back',
          'Colors': 'Clear, Blue, Pink, Purple',
          'Size': '6mm',
          'Hypoallergenic': 'Yes'
        }
      },
      // Music Category
      {
        id: 21,
        name: 'Bluetooth Speaker',
        price: 69.99,
        description: 'Portable Bluetooth speaker with 360° sound and waterproof design.',
        images: [
          'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Music',
        rating: 4.5,
        reviewCount: 423,
        supplierName: 'SoundWave Audio',
        stock: 20,
        isFlashSale: false,
        specifications: {
          'Output': '10W',
          'Battery Life': '12 hours',
          'Waterproof': 'IPX7',
          'Range': '33ft (10m)',
          'Connectivity': 'Bluetooth 5.0'
        }
      },
      {
        id: 22,
        name: 'Guitar Strings Set',
        price: 14.99,
        originalPrice: 19.99,
        description: 'Premium acoustic guitar strings, phosphor bronze for rich tone.',
        images: [
          'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Music',
        rating: 4.4,
        reviewCount: 167,
        supplierName: 'StringMaster Music',
        stock: 50,
        isFlashSale: false,
        specifications: {
          'Type': 'Acoustic Guitar',
          'Material': 'Phosphor Bronze',
          'Gauge': 'Light (12-53)',
          'Quantity': '6 strings',
          'Coating': 'Anti-rust'
        }
      },
      // Pet Supplies Category
      {
        id: 23,
        name: 'Dog Chew Toys Set',
        price: 19.99,
        description: 'Durable rubber chew toys for dogs, promotes dental health.',
        images: [
          'https://images.unsplash.com/photo-1544568100-847a948585b9?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Pet Supplies',
        rating: 4.3,
        reviewCount: 234,
        supplierName: 'PetPlay Toys',
        stock: 35,
        isFlashSale: false,
        specifications: {
          'Material': 'Natural Rubber',
          'Size': 'Medium',
          'Quantity': '3 toys',
          'Features': 'Dental cleaning ridges',
          'Age Suitability': 'All dog sizes'
        }
      },
      {
        id: 24,
        name: 'Cat Scratching Post',
        price: 34.99,
        originalPrice: 49.99,
        description: 'Multi-level cat scratching post with sisal rope and perch.',
        images: [
          'https://images.unsplash.com/photo-1544568100-847a948585b9?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Pet Supplies',
        rating: 4.6,
        reviewCount: 145,
        supplierName: 'CatComfort Essentials',
        stock: 15,
        isFlashSale: false,
        specifications: {
          'Height': '28"',
          'Base Diameter': '12"',
          'Material': 'Sisal rope, Carpet, Wood',
          'Features': '3 scratching levels, Toy attachment',
          'Stability': 'Weighted base'
        }
      },
      // Office Supplies Category
      {
        id: 25,
        name: 'Ergonomic Office Chair',
        price: 199.99,
        description: 'Adjustable ergonomic office chair with lumbar support and breathable mesh.',
        images: [
          'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Office Supplies',
        rating: 4.7,
        reviewCount: 312,
        supplierName: 'OfficeComfort Pro',
        stock: 8,
        isFlashSale: true,
        specifications: {
          'Material': 'Mesh & Plastic',
          'Adjustable Height': 'Yes (16"-21")',
          'Lumbar Support': 'Yes',
          'Armrests': 'Adjustable',
          'Weight Capacity': '300 lbs'
        }
      },
      {
        id: 26,
        name: 'Wireless Charging Pad',
        price: 29.99,
        originalPrice: 39.99,
        description: 'Fast wireless charging pad compatible with all Qi-enabled devices.',
        images: [
          'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Office Supplies',
        rating: 4.4,
        reviewCount: 189,
        supplierName: 'TechCharge Solutions',
        stock: 25,
        isFlashSale: false,
        specifications: {
          'Charging Speed': '10W Fast Charge',
          'Compatibility': 'Qi-enabled devices',
          'Input': 'USB-C',
          'LED Indicator': 'Yes',
          'Size': '4" x 4"'
        }
      },
      // Baby & Kids Category
      {
        id: 27,
        name: 'Baby Monitor Camera',
        price: 79.99,
        description: 'HD baby monitor with night vision, two-way audio, and smartphone app.',
        images: [
          'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1584704131168-0006cd5b9b6f?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Baby & Kids',
        rating: 4.5,
        reviewCount: 267,
        supplierName: 'BabyGuard Tech',
        stock: 12,
        isFlashSale: false,
        specifications: {
          'Resolution': '1080p HD',
          'Night Vision': 'Yes',
          'Audio': 'Two-way talk',
          'Range': '300m',
          'App Control': 'iOS & Android'
        }
      },
      {
        id: 28,
        name: 'Kids Learning Tablet',
        price: 49.99,
        originalPrice: 69.99,
        description: 'Educational tablet for kids with interactive games and parental controls.',
        images: [
          'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1588072432836-e10032774350?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Baby & Kids',
        rating: 4.3,
        reviewCount: 145,
        supplierName: 'KidLearn Tech',
        stock: 18,
        isFlashSale: false,
        specifications: {
          'Screen Size': '7"',
          'Battery Life': '6 hours',
          'Games': '100+ educational games',
          'Age Range': '3-8 years',
          'Parental Controls': 'Yes'
        }
      },
      // Groceries Category
      {
        id: 29,
        name: 'Organic Coffee Beans',
        price: 24.99,
        description: 'Premium organic coffee beans, medium roast, 1kg bag.',
        images: [
          'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Groceries',
        rating: 4.6,
        reviewCount: 389,
        supplierName: 'OrganicBrew Co.',
        stock: 40,
        isFlashSale: false,
        specifications: {
          'Origin': 'Ethiopia',
          'Roast Level': 'Medium',
          'Weight': '1kg',
          'Organic': 'Certified',
          'Grind': 'Whole beans'
        }
      },
      {
        id: 30,
        name: 'Artisan Honey Set',
        price: 19.99,
        originalPrice: 29.99,
        description: 'Variety pack of raw, local honey in different flavors.',
        images: [
          'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Groceries',
        rating: 4.4,
        reviewCount: 156,
        supplierName: 'GoldenHive Farms',
        stock: 25,
        isFlashSale: true,
        specifications: {
          'Type': 'Raw, Unfiltered',
          'Flavors': 'Wildflower, Orange Blossom, Clover',
          'Quantity': '3 x 250g jars',
          'Origin': 'Local farms',
          'Storage': 'Room temperature'
        }
      },
      {
        id: 31,
        name: 'Gaming Monitor 27"',
        price: 349.99,
        originalPrice: 399.99,
        description: '27-inch 144Hz gaming monitor with QHD resolution and 1ms response time.',
        images: [
          'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1586210579191-33b45e38fa2c?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Electronics',
        rating: 4.6,
        reviewCount: 234,
        supplierName: 'GameView Displays',
        stock: 12,
        isFlashSale: false,
        specifications: {
          'Screen Size': '27"',
          'Resolution': 'QHD (2560x1440)',
          'Refresh Rate': '144Hz',
          'Response Time': '1ms',
          'Panel Type': 'IPS'
        }
      },
      {
        id: 32,
        name: 'Tablet Pro 10.5"',
        price: 499.99,
        originalPrice: 599.99,
        description: 'Professional tablet with stylus support, perfect for artists and designers.',
        images: [
          'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1587614295999-6c1f4c4b98ea?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Electronics',
        rating: 4.7,
        reviewCount: 189,
        supplierName: 'TechPad Solutions',
        stock: 8,
        isFlashSale: false,
        specifications: {
          'Screen Size': '10.5"',
          'Resolution': '2224x1668',
          'Storage': '256GB',
          'Battery Life': '10 hours',
          'Stylus': 'Pressure-sensitive'
        }
      },
      {
        id: 33,
        name: 'Yoga Mat Premium',
        price: 79.99,
        originalPrice: 99.99,
        description: 'Extra-thick yoga mat with non-slip surface and carrying strap, perfect for all yoga practices.',
        images: [
          'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Sports',
        rating: 4.5,
        reviewCount: 312,
        supplierName: 'ZenFitness Gear',
        stock: 25,
        isFlashSale: false,
        specifications: {
          'Thickness': '6mm',
          'Material': 'TPE (Thermoplastic Elastomer)',
          'Size': '68" x 24"',
          'Weight': '2.5 lbs',
          'Features': 'Non-slip, Eco-friendly'
        }
      },
      {
        id: 34,
        name: 'Wireless Earbuds Pro',
        price: 149.99,
        originalPrice: 199.99,
        description: 'Premium wireless earbuds with active noise cancellation, 30-hour battery life, and touch controls.',
        images: [
          'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1606220945770-b5b6c2c4b5e?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Electronics',
        rating: 4.8,
        reviewCount: 567,
        supplierName: 'SoundTech Audio',
        stock: 20,
        isFlashSale: true,
        specifications: {
          'Driver Size': '13mm',
          'Battery Life': '30 hours (with case)',
          'Connectivity': 'Bluetooth 5.2',
          'Waterproof': 'IPX4',
          'Features': 'ANC, Touch controls, Voice assistant'
        }
      },
      {
        id: 35,
        name: 'Smart Home Security Camera',
        price: 89.99,
        originalPrice: 119.99,
        description: 'Wireless smart security camera with 1080p HD video, night vision, motion detection, and smartphone app control.',
        images: [
          'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=300&h=300&fit=crop&crop=center'
        ],
        category: 'Electronics',
        rating: 4.4,
        reviewCount: 423,
        supplierName: 'SecureHome Tech',
        stock: 15,
        isFlashSale: false,
        specifications: {
          'Resolution': '1080p Full HD',
          'Night Vision': 'Yes (up to 30ft)',
          'Motion Detection': 'Yes',
          'Audio': 'Two-way talk',
          'Storage': 'Cloud & Local (MicroSD)',
          'Connectivity': 'Wi-Fi, App Control'
        }
      }
    ];

    setTimeout(() => {
      setProducts(mockProducts);
      setLoading(false);
    }, 500);
  }, []);

  const getProductById = (id) => {
    const productId = typeof id === 'string' ? parseInt(id) : id;
    return products.find(product => product.id === productId);
  };

  const searchProducts = (query) => {
    if (!query || query.trim() === '') {
      return products;
    }
    const lowerQuery = query.toLowerCase();
    return products.filter(product =>
      product.name.toLowerCase().includes(lowerQuery) ||
      product.description.toLowerCase().includes(lowerQuery) ||
      product.category.toLowerCase().includes(lowerQuery)
    );
  };

  const getProductsByCategory = (category) => {
    if (!category) {
      return products;
    }
    return products.filter(product => 
      product.category.toLowerCase() === category.toLowerCase()
    );
  };

  const getFlashSaleProducts = () => {
    return products.filter(product => product.onSale === true);
  };

  const categories = [
    { id: 1, name: 'Electronics', image: categoryElectronicsImg },
    { id: 2, name: 'Fashion', image: categoryFashionImg },
    { id: 3, name: 'Home & Garden', image: categoryHomeImg },
    { id: 4, name: 'Sports', image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=300&h=200&fit=crop&crop=center' }, // Sports equipment
    { id: 5, name: 'Books', image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=200&fit=crop&crop=center' }, // Books
    { id: 6, name: 'Beauty', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&h=200&fit=crop&crop=center' }, // Beauty products
    { id: 7, name: 'Toys', image: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=300&h=200&fit=crop&crop=center' }, // Toys
    { id: 8, name: 'Automotive', image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=300&h=200&fit=crop&crop=center' }, // Automotive
    { id: 9, name: 'Health', image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=200&fit=crop&crop=center' }, // Health
    { id: 10, name: 'Jewelry', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300&h=200&fit=crop&crop=center' }, // Jewelry
    { id: 11, name: 'Music', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=200&fit=crop&crop=center' }, // Music
    { id: 12, name: 'Pet Supplies', image: 'https://images.unsplash.com/photo-1544568100-847a948585b9?w=300&h=200&fit=crop&crop=center' }, // Pet Supplies
    { id: 13, name: 'Office Supplies', image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=300&h=200&fit=crop&crop=center' }, // Office Supplies
    { id: 14, name: 'Baby & Kids', image: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=300&h=200&fit=crop&crop=center' }, // Baby & Kids
    { id: 15, name: 'Groceries', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop&crop=center' }, // Groceries
  ];

  const getFeaturedProducts = (limit = 4) => {
    return products
      .sort((a, b) => b.rating - a.rating)
      .slice(0, limit);
  };

  const getRelatedProducts = (productId, limit = 4) => {
    const product = getProductById(productId);
    if (!product) return [];
    
    return products
      .filter(p => p.id !== productId && p.category === product.category)
      .slice(0, limit);
  };

  const value = {
    products,
    loading,
    error,
    getProductById,
    searchProducts,
    getProductsByCategory,
    getFlashSaleProducts,
    getFeaturedProducts,
    getRelatedProducts,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    categories,
  };

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
};