import Link from "next/link";

export default function OAuthRevokePage() {
  return (
    <main className="callback-page">
      <section className="callback-panel" aria-labelledby="revoke-title">
        <p className="eyebrow">岳医生科普 OAuth</p>
        <h1 id="revoke-title">微博授权已撤销</h1>
        <p>
          应用将不再使用已撤销的 access token。再次使用微博接口前，需要由运营者本人重新完成授权。
        </p>
        <Link className="primary-link" href="/">
          返回应用说明
        </Link>
      </section>
    </main>
  );
}
