import {
  PrismaClient,
  UserRole,
  PropertyStatus,
  PropertyPurpose,
  BookingStatus,
  // NotificationType,
} from '@prisma/client';

import { AMENITIES, CITIES, PROPERTY_TYPES } from '@estatehub/shared';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');
  console.log('Reference data:', {
    cities: CITIES.length,
    propertyTypes: PROPERTY_TYPES.length,
    amenities: AMENITIES.length,
  });

  // Clean database
  await prisma.auditLog.deleteMany();
  await prisma.supportTicket.deleteMany();
  await prisma.wishlist.deleteMany();
  await prisma.article.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.review.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.chatMessage.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.property.deleteMany();
  await prisma.user.deleteMany();

  const hashedPassword = await bcrypt.hash('password123', 10);

  // Users
  const admin = await prisma.user.create({
    data: {
      name: 'System Admin',
      email: 'admin@estatehub.com',
      password: hashedPassword,
      role: UserRole.ADMIN,
      isVerified: true,
    },
  });

  const agent = await prisma.user.create({
    data: {
      name: 'Sarah Agent',
      email: 'agent@estatehub.com',
      password: hashedPassword,
      role: UserRole.AGENT,
      isVerified: true,
    },
  });

  const owner = await prisma.user.create({
    data: {
      name: 'John Owner',
      email: 'owner@estatehub.com',
      password: hashedPassword,
      role: UserRole.OWNER,
      isVerified: true,
    },
  });

  const buyer = await prisma.user.create({
    data: {
      name: 'David Buyer',
      email: 'buyer@estatehub.com',
      password: hashedPassword,
      role: UserRole.BUYER,
      isVerified: true,
    },
  });

  // Properties
  const property1 = await prisma.property.create({
    data: {
      title: 'Luxury Glass Villa in Beverly Hills',
      description:
        'Stunning modern villa with smart home features and panoramic views.',
      price: 4500000,
      address: 'Beverly Hills, CA',
      latitude: 34.0736,
      longitude: -118.4004,
      type: 'Villa',
      purpose: PropertyPurpose.SALE,
      amenities: ['Pool', 'Smart Home', 'Security'],
      images: [],
      videos: [],
      status: PropertyStatus.LIVE,
      ownerId: owner.id,
      agentId: agent.id,
    },
  });

  const property2 = await prisma.property.create({
    data: {
      title: 'Modern High-Rise Apartment',
      description: 'Luxury apartment in downtown NYC.',
      price: 3200,
      address: 'New York, NY',
      latitude: 40.7306,
      longitude: -73.9352,
      type: 'Apartment',
      purpose: PropertyPurpose.RENT,
      amenities: ['Gym', 'High-Speed Wi-Fi'],
      images: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80'],
      videos: [],
      status: PropertyStatus.LIVE,
      ownerId: owner.id,
      agentId: agent.id,
    },
  });

  // Generate 98 more properties to make it 100 total
  const houseImages = [
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1598257006458-087169a1f08d?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1602941525421-8f8b81d3edbb?auto=format&fit=crop&w=800&q=80',
  ];

  const descriptors = ['Luxury', 'Modern', 'Cozy', 'Elegant', 'Spacious', 'Charming', 'Sleek', 'Exclusive', 'Stunning', 'Historic'];
  const adjectives = ['Sun-drenched', 'Renovated', 'Scenic', 'Private', 'Quiet', 'Central', 'High-end', 'Chic', 'Comfortable'];

  console.log('Generating 98 additional properties...');
  for (let i = 1; i <= 98; i++) {
    const city = CITIES[i % CITIES.length];
    const type = PROPERTY_TYPES[i % PROPERTY_TYPES.length];
    const purpose = i % 2 === 0 ? PropertyPurpose.SALE : PropertyPurpose.RENT;
    const desc = descriptors[i % descriptors.length];
    const adj = adjectives[i % adjectives.length];
    const title = `${desc} ${type} in ${city.split(',')[0]}`;
    const description = `A ${adj.toLowerCase()} ${type.toLowerCase()} featuring premium finishes, ample natural light, and modern amenities. Perfect for comfortable living.`;
    
    const price = purpose === PropertyPurpose.SALE
      ? Math.floor((Math.random() * 2000000) + 150000)
      : Math.floor((Math.random() * 8000) + 1200);

    const shuffledAmenities = [...AMENITIES].sort(() => 0.5 - Math.random());
    const selectedAmenities = shuffledAmenities.slice(0, Math.floor(Math.random() * 3) + 3);

    const img1 = houseImages[i % houseImages.length];
    const img2 = houseImages[(i + 1) % houseImages.length];

    await prisma.property.create({
      data: {
        title,
        description,
        price,
        address: `${100 + i} Grand Avenue, ${city}`,
        latitude: 30 + (Math.random() * 15),
        longitude: -120 + (Math.random() * 45),
        type,
        purpose,
        amenities: selectedAmenities,
        images: [img1, img2],
        videos: [],
        status: PropertyStatus.LIVE,
        ownerId: owner.id,
        agentId: agent.id,
      },
    });
  }

  // Booking
  const booking = await prisma.booking.create({
    data: {
      propertyId: property2.id,
      userId: buyer.id,
      agentId: agent.id,
      date: '2026-06-25',
      time: '11:00',
      status: BookingStatus.PENDING,
    },
  });

  // Chat
  await prisma.chatMessage.create({
    data: {
      conversationId: `${buyer.id}-${agent.id}`,
      senderId: buyer.id,
      message: 'I want to schedule a visit for Thursday morning.',
    },
  });

  // Articles
  await prisma.article.createMany({
    data: [
      {
        title: 'Q2 2026 Market Outlook',
        content: 'Urban rental demand is rising...',
        authorId: admin.id,
        published: true,
      },
      {
        title: 'Luxury Market Trends',
        content: 'High-end properties are growing...',
        authorId: admin.id,
        published: true,
      },
    ],
  });

  // Wishlist
  await prisma.wishlist.create({
    data: {
      userId: buyer.id,
      propertyId: property1.id,
    },
  });

  // Notifications (MERGED PROPERLY)
  await prisma.notification.createMany({
    data: [
      {
        userId: buyer.id,
        title: 'Welcome to EstateHub',
        message: 'Your account is ready.',
        read: false,
      },
      {
        userId: agent.id,
        title: 'New Lead',
        message: 'Buyer scheduled a visit.',
        read: false,
      },
    ],
  });

  console.log('Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });