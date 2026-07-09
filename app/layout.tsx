import type { Metadata } from "next";
import "./globals.css";

const title = "岳医生科普｜微博开放平台应用";
const description = "医学科普内容发布与微博 OAuth 授权工具的应用说明、数据范围和隐私政策。";

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000/";
  const metadataBase = new URL(siteUrl);
  const faviconUrl = new URL("favicon.png", metadataBase).toString();
  const socialImageUrl = new URL("og.png", metadataBase).toString();

  return {
    metadataBase,
    title,
    description,
    icons: {
      icon: faviconUrl,
      shortcut: faviconUrl,
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: metadataBase,
      images: [{ url: socialImageUrl, width: 1536, height: 1024 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImageUrl],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
