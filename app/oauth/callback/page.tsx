"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function OAuthCallbackPage() {
  useEffect(() => {
    const query = window.location.search;
    if (!query) return;
    const localTarget = `http://127.0.0.1:8765/weibo/callback${query}`;
    const timeout = window.setTimeout(() => {
      window.location.replace(localTarget);
    }, 500);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <main className="callback-page">
      <section className="callback-panel" aria-labelledby="callback-title">
        <p className="eyebrow">岳医生科普 OAuth</p>
        <h1 id="callback-title">正在完成微博授权</h1>
        <p>
          授权结果将转交给运营者本机的授权工具。本页面不保存授权码或 access token。
        </p>
        <button
          className="primary-link"
          type="button"
          onClick={() => {
            const query = window.location.search;
            if (query) {
              window.location.href = `http://127.0.0.1:8765/weibo/callback${query}`;
            }
          }}
        >
          继续授权
        </button>
        <Link className="text-link callback-home-link" href="/">
          返回应用说明
        </Link>
      </section>
    </main>
  );
}
