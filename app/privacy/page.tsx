import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";

export default function PrivacyPage() {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="privacy-main">
        <section className="privacy-hero">
          <div className="container">
            <p className="eyebrow">岳医生科普</p>
            <h1 className="privacy-title">隐私与数据处理说明</h1>
            <p>
              本说明适用于“岳医生科普”微博开放平台网页应用，说明应用为何使用数据、如何保存凭据，以及用户如何撤销授权。
            </p>
          </div>
        </section>
        <article className="container privacy-prose">
          <section>
            <h2>1. 使用范围</h2>
            <p>
              应用目前只供开发者与运营者本人使用，不向公众提供账号注册、第三方代运营、在线问诊或其他医疗服务。
            </p>
          </section>
          <section>
            <h2>2. 使用的数据</h2>
            <ul>
              <li>微博账号 UID，用于确认授权账号身份。</li>
              <li>OAuth access token，用于调用微博官方接口。</li>
              <li>经人工确认的待发布正文、图片及微博接口返回结果。</li>
            </ul>
            <p>
              微博授权页可能展示基础信息、好友关系和评论权限。当前版本不读取、不整理也不存储好友列表或评论内容。
            </p>
          </section>
          <section>
            <h2>3. 保存与安全</h2>
            <p>
              App Secret 与 access token 只保存在运营者本人设备的系统钥匙串中，不写入公开网页、项目仓库或云端同步目录。应用不出售数据，也不向广告商或数据经纪人提供数据。
            </p>
          </section>
          <section>
            <h2>4. 内容发布</h2>
            <p>
              应用不进行无人值守的公开医学内容发布。待发布内容由运营者人工复核后提交；医学科普内容遵守来源标注、AI 辅助标识和不替代面诊等要求。
            </p>
          </section>
          <section>
            <h2>5. 撤销授权与联系</h2>
            <p>
              用户可在微博“我的应用”中取消授权。取消后，应用不再使用该 access token。有关隐私和数据处理的问题，可通过微博账号“岳文昌医生”联系运营者。
            </p>
          </section>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
