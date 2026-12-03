import { DogComingSoon } from "../components/DogComingSoon";

export const metadata = {
  title: "Labrador Retriever Sires — Coming Soon",
  description: "Information about Lake Byron Retrievers' Labrador retriever sires is coming soon. Contact Jackson Lake with breeding questions in the meantime.",
  alternates: { canonical: "/sires/" },
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    title: "Labrador Retriever Sires | Lake Byron Retrievers",
    description: "Details about our Labrador retriever sires are coming soon.",
    url: "/sires/",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Labrador Retriever Sires | Lake Byron Retrievers",
    description: "Details about our Labrador retriever sires are coming soon.",
    images: ["/og.png"],
  },
};
export const dynamic = "force-static";

export default function SiresPage() {
  return <DogComingSoon title="Sires" />;
}
