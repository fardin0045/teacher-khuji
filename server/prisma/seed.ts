import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const subjects = [
  { slug: "mathematics", nameBn: "গণিত", nameEn: "Mathematics", sortOrder: 1 },
  { slug: "physics", nameBn: "পদার্থবিজ্ঞান", nameEn: "Physics", sortOrder: 2 },
  { slug: "chemistry", nameBn: "রসায়ন", nameEn: "Chemistry", sortOrder: 3 },
  { slug: "biology", nameBn: "জীববিজ্ঞান", nameEn: "Biology", sortOrder: 4 },
  { slug: "english", nameBn: "ইংরেজি", nameEn: "English", sortOrder: 5 },
  { slug: "bangla", nameBn: "বাংলা", nameEn: "Bangla", sortOrder: 6 },
  { slug: "ict", nameBn: "তথ্য ও যোগাযোগ প্রযুক্তি", nameEn: "ICT", sortOrder: 7 },
  { slug: "accounting", nameBn: "হিসাববিজ্ঞান", nameEn: "Accounting", sortOrder: 8 },
  { slug: "general-science", nameBn: "সাধারণ বিজ্ঞান", nameEn: "General Science", sortOrder: 9 },
];

const areas = [
  { slug: "santosh", nameBn: "সন্তোষ", nameEn: "Santosh", sortOrder: 1 },
  { slug: "kagmari", nameBn: "কাগমারী", nameEn: "Kagmari", sortOrder: 2 },
  { slug: "sabalia", nameBn: "সাবালিয়া", nameEn: "Sabalia", sortOrder: 3 },
  { slug: "biswas-betka", nameBn: "বিশ্বাস বেতকা", nameEn: "Biswas Betka", sortOrder: 4 },
  { slug: "akur-takur-para", nameBn: "আকুর টাকুর পাড়া", nameEn: "Akur Takur Para", sortOrder: 5 },
  { slug: "victoria-road", nameBn: "ভিক্টোরিয়া রোড", nameEn: "Victoria Road", sortOrder: 6 },
];

const institutions = [
  { slug: "mbstu", nameBn: "মাওলানা ভাসানী বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়", nameEn: "Mawlana Bhashani Science and Technology University", sortOrder: 1 },
  { slug: "govt-saadat-college", nameBn: "সরকারি সা'দত কলেজ", nameEn: "Govt. Saadat College", sortOrder: 2 },
  { slug: "kumudini-govt-college", nameBn: "কুমুদিনী সরকারি কলেজ", nameEn: "Kumudini Govt. College", sortOrder: 3 },
];

async function main() {
  for (const subject of subjects) {
    await prisma.subject.upsert({ where: { slug: subject.slug }, update: { ...subject, isActive: true }, create: subject });
  }

  for (const area of areas) {
    await prisma.area.upsert({ where: { slug: area.slug }, update: { ...area, isActive: true }, create: area });
  }

  for (const institution of institutions) {
    await prisma.institution.upsert({ where: { slug: institution.slug }, update: { ...institution, isActive: true }, create: institution });
  }

  console.info(`Seeded ${subjects.length} subjects, ${areas.length} Tangail areas and ${institutions.length} institutions.`);
}

main()
  .catch((error: unknown) => {
    console.error("Database seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
