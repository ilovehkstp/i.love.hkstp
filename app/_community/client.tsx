"use client";

import { createContext, useCallback, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { ClerkProvider, SignInButton, UserButton, useAuth } from "@clerk/react";
import Link from "next/link";
import { localPath, type Language } from "../locale";

import { topics as categories } from "./topics.mjs";
import { key, local } from "./settings";
export { local, enabled, accepting } from "./settings";

type RequestData = Record<string, unknown>;
export type Call = <T>(data: RequestData) => Promise<T>;

async function request<T>(data: RequestData, token?: string): Promise<T> {
  const demoRole = local && !key ? sessionStorage.getItem("local-role") : "";
  const response = await fetch("/api/community", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(demoRole && { "X-Local-Role": demoRole }), ...(token && { Authorization: "Bearer " + token }) },
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(String(response.status));
  return response.json();
}

export function failure(error: unknown, en: boolean) {
  const code = error instanceof Error && error.message;
  if (code === "507") return en ? "Photo storage is full. Remove the photo to submit your story." : "相片儲存空間已滿，請移除相片再投稿。";
  if (code === "429") return en ? "Hourly limit reached. Please try again later." : "已達每小時上限，請稍後再試。";
  if (code === "404") return en ? "No matching story. Check your link or receipt." : "找不到文章，請檢查連結或收據。";
  if (code === "401") return en ? "Please sign in again." : "請重新登入。";
  if (code === "403") return en ? "Verification failed. Check your access and try again." : "驗證失敗，請確認權限再試。";
  if (code === "400") return en ? "Please check your entries." : "請檢查輸入的內容。";
  return en ? "Couldn’t complete the request. Please try again." : "未能完成，請稍後再試。";
}

type Account = { saved: string[]; admin: boolean; nickname: string; repliesOnly: boolean; unread: boolean };
type Session = {
  call: Call;
  member: boolean;
  loading?: boolean;
  account?: Account;
  syncFailed?: boolean;
  busy?: boolean;
  save?: (slug: string, saved: boolean) => Promise<void>;
  preferences?: (nickname: string, repliesOnly: boolean) => Promise<void>;
  refresh?: () => void;
};
const Context = createContext<Session>({ call: request, member: false });
export const useCommunity = () => useContext(Context);

function ClerkSession({ children }: { children: ReactNode }) {
  const { userId, getToken, isLoaded } = useAuth();
  return <SessionProvider userId={userId} getToken={getToken} loading={!isLoaded}>{children}</SessionProvider>;
}

function SessionProvider({ children, userId, getToken, loading }: {
  children: ReactNode; loading: boolean; userId?: string | null; getToken?: () => Promise<string | null>;
}) {
  const [data, setData] = useState<{ owner: string; account: Account }>();
  const [busy, setBusy] = useState(false);
  const [revision, setRevision] = useState(0);
  const [failedOwner, setFailedOwner] = useState<string>();
  const call: Call = useCallback(async (input: RequestData) => {
    if (!userId || !getToken || ["feed","submit","status","withdraw"].includes(String(input.action))) return request(input);
    const token = await getToken();
    if (!token) throw new Error("401");
    return request(input, token);
  }, [getToken, userId]);

  useEffect(() => {
    if (!userId || loading) return;
    let current = true;
    const sync = () => {
      call<Account>({ action: "account" }).then(account => {
        if (current) { setData({ owner: userId, account }); setFailedOwner(undefined); }
      }).catch(() => { if (current) setFailedOwner(userId); });
    };
    sync();
    window.addEventListener("focus", sync);
    return () => { current = false; window.removeEventListener("focus", sync); };
  }, [call, userId, revision, loading]);

  async function update(input: RequestData) {
    if (!userId || busy) return;
    setBusy(true);
    try {
      const account = await call<Account>(input);
      setFailedOwner(undefined);
      setData({ owner: userId, account });
    } finally { setBusy(false); }
  }
  return <Context.Provider value={{ call, loading, member: !!userId, account: data && data.owner === userId ? data.account : undefined,
    save: (slug, saved) => update({action:"bookmark", slug, saved}),
    preferences: (nickname, repliesOnly) => update({action:"preferences", nickname, repliesOnly}),
    refresh: () => setRevision(n => n + 1), busy, syncFailed: !!userId && failedOwner === userId }}>
    {children}
  </Context.Provider>;
}

export function CommunityProvider({ children }: { children: ReactNode }) {
  if (local && !key) return <LocalPreview>{children}</LocalPreview>;
  if (!key) return children;
  return <ClerkProvider publishableKey={key}><ClerkSession>{children}</ClerkSession></ClerkProvider>;
}

export function Login({ lang }: { lang: Language }) {
  const { member, account } = useCommunity();
  if (!key) return null;
  return member ? <>
    {account?.admin && <Link href={localPath(lang, "/admin")}>{lang === "en" ? "Review" : "審核"}</Link>}
    <UserButton />
  </> : <SignInButton mode="modal"><button className="sign-in">{lang === "en" ? "Sign in" : "登入"}</button></SignInButton>;
}

export { categories };
export type Story = { id: number; title: string; byline: string; category: keyof typeof categories; body: string; created: number; tags: string; pinned: number; poll: string | null; alt: string };
export function Byline({ post, en }: { post: Story; en: boolean }) {
  return <small>{post.pinned ? (en ? "Pinned · " : "置頂 · ") : ""}{categories[post.category][en ? 1 : 0]} · {post.byline || (en ? "Anonymous" : "匿名")} · {new Date(post.created * 1000).toLocaleDateString(en ? "en-GB" : "zh-HK")}{post.tags && " · #" + post.tags.split(" ").join(" #")}</small>;
}

// The local D1 emulator has no Clerk account. A tab can preview one role at a time.
const noSubscribe = () => () => {};
function LocalPreview({ children }: { children: ReactNode }) {
  const role = useSyncExternalStore<string | undefined>(noSubscribe, () => sessionStorage.getItem("local-role") || "", () => undefined);
  return <SessionProvider userId={role} loading={role === undefined}>
    <div className="local-preview">Local D1 · 本機測試 <select aria-label="Preview role" value={role ?? ""} onChange={event => {
      sessionStorage.setItem("local-role", event.target.value);
      location.reload();
    }}>
      <option value="">Guest · 訪客</option>
      <option value="member">Member · 會員</option>
      <option value="admin">Admin · 管理員</option>
    </select> {role === "admin" && <Link href="/admin">Review · 審核</Link>}</div>
    {children}
  </SessionProvider>;
}
