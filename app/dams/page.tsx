import { DogComingSoon } from "../components/DogComingSoon";

export const metadata = {
  title: "Labrador Retriever Dams — Coming Soon",
  description: "Information about Lake Byron Retrievers' Labrador retriever dams is coming soon. Contact Jackson Lake with breeding questions in the meantime.",
  alternates: { canonical: "/dams/" },
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    title: "Labrador Retriever Dams | Lake Byron Retrievers",
    description: "Details about our Labrador retriever dams are coming soon.",
    url: "/dams/",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Labrador Retriever Dams | Lake Byron Retrievers",
    description: "Details about our Labrador retriever dams are coming soon.",
    images: ["/og.png"],
  },
};
export const dynamic = "force-static";

export default function DamsPage() {
  return <DogComingSoon title="Dams" />;
}
