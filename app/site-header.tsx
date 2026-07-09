import Image from "next/image";
import Link from "next/link";

const assetPrefix = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand-link" aria-label="岳医生科普首页">
          <Image
            src={`${assetPrefix}/favicon.png`}
            alt=""
            width={34}
            height={34}
          />
          <span>岳医生科普</span>
        </Link>
        <nav className="site-nav" aria-label="主要导航">
          <Link href="/#purpose">应用说明</Link>
          <Link href="/#privacy">数据范围</Link>
          <Link href="/privacy">隐私政策</Link>
        </nav>
      </div>
    </header>
  );
}
