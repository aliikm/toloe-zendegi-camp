import HomePage from "@/app/home/page";

export const metadata = {
  title: "کمپ ترک اعتیاد طلوع زندگی | مرکز درمان و بازتوانی در تهران",

  description:
    "کمپ ترک اعتیاد طلوع زندگی در استان تهران، با ارائه خدمات درمان، مشاوره و بازتوانی، همراه مراجعان و خانواده‌ها در مسیر بهبودی است.",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function Home() {
  return <HomePage />;
}
