import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

const assetPrefix = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const capabilities = [
  {
    number: "01",
    title: "微博账号授权",
    text: "通过微博 OAuth 2.0 完成运营者本人账号授权，不接收微博密码。",
  },
  {
    number: "02",
    title: "人工复核后发布",
    text: "待发布内容由运营者逐条审核；当前不提供面向第三方用户的自动发布服务。",
  },
  {
    number: "03",
    title: "结果留痕",
    text: "记录接口是否成功和微博返回的内容编号，便于核对与故障排查。",
  },
];

const dataRows = [
  ["账号标识", "用于确认授权账号与运营账号一致。"],
  ["OAuth access token", "仅用于向微博官方接口发起已获授权的请求。"],
  ["待发布正文与图片", "只在运营者确认发布时提交给微博。"],
  ["接口结果", "用于记录成功、失败和错误码，不建立用户画像。"],
];

export default function Home() {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main>
        <section className="intro-band" aria-labelledby="page-title">
          <div className="container intro-layout">
            <div className="intro-copy">
              <p className="eyebrow">微博开放平台网页应用</p>
              <h1 id="page-title">岳医生科普</h1>
              <p className="intro-lede">
                医学科普内容发布与微博 OAuth 授权工具
              </p>
              <dl className="identity-list">
                <div>
                  <dt>运营者</dt>
                  <dd>岳文昌医生</dd>
                </div>
                <div>
                  <dt>使用范围</dt>
                  <dd>运营者本人账号</dd>
                </div>
                <div>
                  <dt>发布方式</dt>
                  <dd>人工复核确认</dd>
                </div>
              </dl>
            </div>
            <div className="operator-mark" aria-label="应用运营者">
              <Image
                src={`${assetPrefix}/doctor-avatar.png`}
                alt="岳文昌医生头像"
                width={160}
                height={160}
                priority
              />
              <div>
                <strong>岳文昌医生</strong>
                <span>应用开发者与唯一运营者</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="purpose" aria-labelledby="purpose-title">
          <div className="container split-section">
            <div className="section-heading">
              <p className="eyebrow">应用说明</p>
              <h2 id="purpose-title">用途与边界</h2>
            </div>
            <div className="prose-block">
              <p>
                本应用用于运营“岳医生科普”微博账号。内容以医学指南、公开研究和临床常见问题为基础，经运营者人工复核后，再通过微博官方接口发布。
              </p>
              <p>
                应用不向公众提供注册、在线问诊、个体化诊断、处方、导诊或付费医疗服务，也不替代线下就医。
              </p>
              <div className="boundary-note">
                <span aria-hidden="true">!</span>
                <p>当前版本仅服务运营者本人，不向其他微博用户开放授权。</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-muted" aria-labelledby="capabilities-title">
          <div className="container">
            <div className="section-heading inline-heading">
              <p className="eyebrow">核心功能</p>
              <h2 id="capabilities-title">只做发布所需的最小功能</h2>
            </div>
            <ol className="capability-grid">
              {capabilities.map((item) => (
                <li key={item.number} className="capability-item">
                  <span>{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" id="privacy" aria-labelledby="data-title">
          <div className="container split-section">
            <div className="section-heading">
              <p className="eyebrow">数据与隐私</p>
              <h2 id="data-title">数据最小化</h2>
              <Link className="text-link" href="/privacy">
                查看完整隐私说明
              </Link>
            </div>
            <div className="data-table" role="table" aria-label="应用使用的数据">
              {dataRows.map(([name, description]) => (
                <div className="data-row" role="row" key={name}>
                  <strong role="cell">{name}</strong>
                  <span role="cell">{description}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-contact" id="contact" aria-labelledby="contact-title">
          <div className="container contact-layout">
            <div>
              <p className="eyebrow">联系与撤销授权</p>
              <h2 id="contact-title">由运营者本人处理</h2>
            </div>
            <div className="contact-copy">
              <p>
                如需了解应用用途、数据处理或撤销授权，请通过运营者微博账号联系，或在微博“我的应用”中取消授权。
              </p>
              <a
                className="primary-link"
                href="https://weibo.com/u/6448847945"
                target="_blank"
                rel="noreferrer"
              >
                联系岳文昌医生
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
