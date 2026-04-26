// prisma/seed.js
// Run via: node prisma/seed.js
// This creates:
//   1. An admin account (email/password you set below)
//   2. 8 dummy sister profiles for testing
//   3. 3 dummy brother accounts

import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

// ════════════════════════════════════════════════
//  SET YOUR ADMIN CREDENTIALS HERE
// ════════════════════════════════════════════════
const ADMIN_EMAIL    = 'admin@nikahlink.com';
const ADMIN_PASSWORD = 'NikahLink@Admin2025';
// ════════════════════════════════════════════════

async function main() {
  console.log('🌱 Seeding NikahLink database...\n');

  // ── Admin account ─────────────────────────────
  const adminHash = await bcrypt.hash(ADMIN_PASSWORD, 12);
  const admin = await prisma.user.upsert({
    where: { email: ADMIN_EMAIL },
    update: {},
    create: {
      email:           ADMIN_EMAIL,
      passwordHash:    adminHash,
      role:            'admin',
      emailVerified:   true,
      profileComplete: true,
      subscriptionStatus: 'none',
    }
  });
  console.log(`✅ Admin created: ${ADMIN_EMAIL} / ${ADMIN_PASSWORD}`);

  // ── Sister accounts + profiles ────────────────
  const sisters = [
    {
      email: 'fatima.abdullahi@nikahlink.com',
      password: 'Sister@2025',
      profile: {
        displayName: 'Fatima A.', gender: 'female', age: 26,
        city: 'Abuja', country: 'Nigeria', nationality: 'Nigerian',
        tribe: 'Hausa', sect: 'Sunni (General)',
        salahFrequency: 'All 5 daily prayers',
        hijabStatus: 'Hijab with abaya',
        maritalStatus: 'never_married', numberOfChildren: 0,
        educationLevel: 'Masters Degree', occupation: 'Pharmacist',
        aboutMe: 'Assalamu alaikum. I am a practising Muslimah who loves learning the deen and hopes to build a righteous home upon the sunnah. I am calm, family-oriented, and take marriage very seriously.',
        whatISeek: 'A God-fearing brother who prays his five daily salah, is kind, patient, and ready to build a home grounded in Islamic values.',
        waliName: 'Malam Abdullahi Sani', waliRelationship: 'Father',
        waliPhone: '+2348012345678',
        photoUrl: null,
        approvalStatus: 'approved', isApproved: true,
        openToPolygamy: false, openToRelocation: true,
      }
    },
    {
      email: 'khadijah.musa@nikahlink.com',
      password: 'Sister@2025',
      profile: {
        displayName: 'Khadijah M.', gender: 'female', age: 28,
        city: 'Kano', country: 'Nigeria', nationality: 'Nigerian',
        tribe: 'Hausa', sect: 'Sunni - Maliki',
        salahFrequency: 'All 5 daily prayers',
        hijabStatus: 'Full niqab',
        maritalStatus: 'never_married', numberOfChildren: 0,
        educationLevel: 'Bachelors Degree', occupation: 'Nurse',
        aboutMe: 'Alhamdulillah, I am a Hausa sister from Kano. I wear niqab and strive to follow the sunnah in all aspects of my life. I enjoy reading Islamic books and cooking.',
        whatISeek: 'A brother who is knowledgeable in the deen, has a good character, and is ready to settle down and start a family.',
        waliName: 'Umar Musa Katsina', waliRelationship: 'Brother',
        waliPhone: '+2348023456789',
        photoUrl: null,
        approvalStatus: 'approved', isApproved: true,
        openToPolygamy: true, openToRelocation: false,
      }
    },
    {
      email: 'aisha.bello@nikahlink.com',
      password: 'Sister@2025',
      profile: {
        displayName: 'Aisha B.', gender: 'female', age: 24,
        city: 'Lagos', country: 'Nigeria', nationality: 'Nigerian',
        tribe: 'Yoruba', sect: 'Sunni (General)',
        salahFrequency: 'All 5 daily prayers',
        hijabStatus: 'Hijab (regular)',
        maritalStatus: 'never_married', numberOfChildren: 0,
        educationLevel: 'Bachelors Degree', occupation: 'Teacher',
        aboutMe: 'A young Muslimah from Lagos who loves education and da\'wah. I teach at an Islamic school and find fulfilment in contributing to the next generation of Muslims.',
        whatISeek: 'Someone who values knowledge of the deen, treats his wife with respect, and is not afraid to be a leader of the home.',
        waliName: 'Ibrahim Bello', waliRelationship: 'Father',
        waliPhone: '+2348034567890',
        photoUrl: null,
        approvalStatus: 'approved', isApproved: true,
        openToPolygamy: false, openToRelocation: true,
      }
    },
    {
      email: 'maryam.ibrahim@nikahlink.com',
      password: 'Sister@2025',
      profile: {
        displayName: 'Maryam I.', gender: 'female', age: 30,
        city: 'Ibadan', country: 'Nigeria', nationality: 'Nigerian',
        tribe: 'Yoruba', sect: 'Sunni - Shafi\'i',
        salahFrequency: 'All 5 daily prayers',
        hijabStatus: 'Hijab with abaya',
        maritalStatus: 'divorced', numberOfChildren: 1,
        educationLevel: 'PhD / Doctorate', occupation: 'University Lecturer',
        aboutMe: 'Divorced sister with one child. I am academically accomplished and spiritually grounded. Looking to start fresh with someone who understands that my past does not define my future.',
        whatISeek: 'A mature, understanding brother who is comfortable with a woman of substance and is ready to take on a ready-made family with love.',
        waliName: 'Shaykh Yusuf Ibrahim', waliRelationship: 'Uncle',
        waliPhone: '+2348045678901',
        photoUrl: null,
        approvalStatus: 'approved', isApproved: true,
        openToPolygamy: false, openToRelocation: false,
      }
    },
    {
      email: 'zainab.omar@nikahlink.com',
      password: 'Sister@2025',
      profile: {
        displayName: 'Zainab O.', gender: 'female', age: 25,
        city: 'Port Harcourt', country: 'Nigeria', nationality: 'Nigerian',
        tribe: 'Ijaw', sect: 'Sunni (General)',
        salahFrequency: 'All 5 daily prayers',
        hijabStatus: 'Hijab (regular)',
        maritalStatus: 'never_married', numberOfChildren: 0,
        educationLevel: 'Bachelors Degree', occupation: 'Nurse',
        aboutMe: 'A revert Muslimah from Port Harcourt. I accepted Islam six years ago and have been growing in the deen ever since. My faith is the most important thing in my life.',
        whatISeek: 'A patient and practising brother who will help me grow spiritually and build a home filled with the remembrance of Allah.',
        waliName: 'Imam Abdul-Kadir Omar', waliRelationship: 'Trusted Scholar',
        waliPhone: '+2348056789012',
        photoUrl: null,
        approvalStatus: 'approved', isApproved: true,
        openToPolygamy: false, openToRelocation: true,
      }
    },
    {
      email: 'halima.sule@nikahlink.com',
      password: 'Sister@2025',
      profile: {
        displayName: 'Halima S.', gender: 'female', age: 27,
        city: 'Kaduna', country: 'Nigeria', nationality: 'Nigerian',
        tribe: 'Fulani', sect: 'Sunni - Maliki',
        salahFrequency: 'All 5 daily prayers',
        hijabStatus: 'Hijab with abaya',
        maritalStatus: 'never_married', numberOfChildren: 0,
        educationLevel: 'Bachelors Degree', occupation: 'Accountant',
        aboutMe: 'A Fulani sister from Kaduna with a passion for Quranic recitation. I am hafidha and actively teach Quran to children on weekends.',
        whatISeek: 'A brother who values the Quran and its teachings, is financially responsible, and wants to raise a generation of hafidhs.',
        waliName: 'Alhaji Sule Maikano', waliRelationship: 'Father',
        waliPhone: '+2348067890123',
        photoUrl: null,
        approvalStatus: 'pending', isApproved: false,
        openToPolygamy: false, openToRelocation: false,
      }
    },
    {
      email: 'ruqayyah.tahir@nikahlink.com',
      password: 'Sister@2025',
      profile: {
        displayName: 'Ruqayyah T.', gender: 'female', age: 23,
        city: 'Sokoto', country: 'Nigeria', nationality: 'Nigerian',
        tribe: 'Hausa', sect: 'Sunni (General)',
        salahFrequency: 'All 5 daily prayers',
        hijabStatus: 'Full niqab',
        maritalStatus: 'never_married', numberOfChildren: 0,
        educationLevel: 'Bachelors Degree', occupation: 'Student',
        aboutMe: 'A young Muslimah completing her final year in Islamic Studies. I am passionate about women\'s fiqh and hope to continue studying after marriage.',
        whatISeek: 'A supportive brother who encourages his wife\'s education and personal growth in the deen.',
        waliName: 'Malam Tahir Usman', waliRelationship: 'Father',
        waliPhone: '+2348078901234',
        photoUrl: null,
        approvalStatus: 'pending', isApproved: false,
        openToPolygamy: false, openToRelocation: true,
      }
    },
    {
      email: 'safiyyah.khan@nikahlink.com',
      password: 'Sister@2025',
      profile: {
        displayName: 'Safiyyah K.', gender: 'female', age: 29,
        city: 'Abuja', country: 'Nigeria', nationality: 'Nigerian',
        tribe: 'Igbo', sect: 'Sunni (General)',
        salahFrequency: 'All 5 daily prayers',
        hijabStatus: 'Hijab with abaya',
        maritalStatus: 'never_married', numberOfChildren: 0,
        educationLevel: 'Masters Degree', occupation: 'Medical Doctor',
        aboutMe: 'An Igbo revert sister who has been Muslim for 10 years. I work as a doctor in Abuja. My faith and my patients are my priorities.',
        whatISeek: 'An educated, grounded brother who is open-minded and ready for a lifetime partnership grounded in tawakkul.',
        waliName: 'Sheikh Bilal Adewale', waliRelationship: 'Trusted Scholar',
        waliPhone: '+2348089012345',
        photoUrl: null,
        approvalStatus: 'pending', isApproved: false,
        openToPolygamy: false, openToRelocation: false,
      }
    },
  ];

  for (const s of sisters) {
    const hash = await bcrypt.hash(s.password, 12);
    const user = await prisma.user.upsert({
      where: { email: s.email },
      update: {},
      create: {
        email:           s.email,
        passwordHash:    hash,
        role:            'sister',
        emailVerified:   true,
        profileComplete: true,
      }
    });
    await prisma.profile.upsert({
      where: { userId: user.id },
      update: {},
      create: { userId: user.id, ...s.profile, approvedAt: s.profile.isApproved ? new Date() : null }
    });
    console.log(`✅ Sister created: ${s.email} → ${s.profile.displayName} (${s.profile.approvalStatus})`);
  }

  // ── Brother accounts ──────────────────────────
  const brothers = [
    { email: 'ibrahim.yusuf@nikahlink.com', name: 'Ibrahim Y.', age: 31, city: 'Abuja', sub: true },
    { email: 'abubakar.sani@nikahlink.com', name: 'Abubakar S.', age: 28, city: 'Lagos', sub: true },
    { email: 'yusuf.adamu@nikahlink.com',   name: 'Yusuf A.',    age: 34, city: 'Kano',  sub: false },
  ];

  for (const b of brothers) {
    const hash = await bcrypt.hash('Brother@2025', 12);
    const user = await prisma.user.upsert({
      where: { email: b.email },
      update: {},
      create: {
        email:             b.email,
        passwordHash:      hash,
        role:              'brother',
        emailVerified:     true,
        profileComplete:   true,
        subscriptionStatus: b.sub ? 'active' : 'none',
        subscriptionExpiresAt: b.sub ? new Date(Date.now() + 30*24*60*60*1000) : null,
      }
    });
    await prisma.profile.upsert({
      where: { userId: user.id },
      update: {},
      create: {
        userId: user.id,
        displayName:   b.name,
        gender:        'male',
        age:           b.age,
        city:          b.city,
        country:       'Nigeria',
        maritalStatus: 'never_married',
        salahFrequency:'All 5 daily prayers',
        approvalStatus:'approved',
        isApproved:    true,
        approvedAt:    new Date(),
      }
    });
    if (b.sub) {
      await prisma.subscription.create({
        data: {
          userId:         user.id,
          planName:       'Researcher',
          amount:         5000,
          status:         'active',
          interestsLimit: 30,
          expiresAt:      new Date(Date.now() + 30*24*60*60*1000),
        }
      });
    }
    console.log(`✅ Brother created: ${b.email} (subscribed: ${b.sub})`);
  }

  console.log('\n🎉 Seed complete!\n');
  console.log('═══════════════════════════════════════');
  console.log('  ADMIN LOGIN');
  console.log(`  Email:    ${ADMIN_EMAIL}`);
  console.log(`  Password: ${ADMIN_PASSWORD}`);
  console.log('═══════════════════════════════════════');
  console.log('  SISTER TEST LOGIN (any sister)');
  console.log('  Password: Sister@2025');
  console.log('═══════════════════════════════════════');
  console.log('  BROTHER TEST LOGIN (subscribed)');
  console.log('  ibrahim.yusuf@nikahlink.com');
  console.log('  Password: Brother@2025');
  console.log('═══════════════════════════════════════\n');
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
