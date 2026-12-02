import { redirect } from 'next/navigation';

type PageProps = { params: Promise<{ locale: string }> };

export default async function LegacyTutorRegistrationPage({ params }: PageProps) {
  const { locale } = await params;
  redirect(`/${locale}/tutor/register`);
}
