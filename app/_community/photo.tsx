"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { failure, useCommunity } from "./client";

// Re-encode instead of sending original camera files, filenames and location metadata.
async function resize(file: File) {
  if (file.size > 8 * 1024 * 1024 || !["image/jpeg","image/png","image/webp"].includes(file.type)) throw new Error();
  const bitmap = await createImageBitmap(file);
  try {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error();
    for (const max of [1440,1024,720]) {
      const scale = Math.min(1,max/Math.max(bitmap.width,bitmap.height));
      canvas.width = Math.max(1,Math.round(bitmap.width*scale));
      canvas.height = Math.max(1,Math.round(bitmap.height*scale));
      ctx.fillStyle = "white";
      ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);
      const data = canvas.toDataURL("image/jpeg",0.8);
      if (data.startsWith("data:image/jpeg;base64,") && data.length <= 524311) return data;
    }
    throw new Error();
  } finally { bitmap.close(); }
}

export function Attachment({ en, processing }: { en: boolean; processing: (value:boolean) => void }) {
  const [src,setSrc] = useState("");
  const [error,setError] = useState(false);
  const [busy,setBusy] = useState(false);
  return <div>
    <label>{en ? "Photo (optional, up to 8 MB)" : "相片（選填，最多 8 MB）"}
      <input type="file" accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={async event => {
        const input = event.currentTarget;
        const file = input.files?.[0];
        input.value = "";
        setError(false);
        setSrc("");
        if (!file) return;
        setBusy(true);
        processing(true);
        try { setSrc(await resize(file)); }
        catch { setError(true); }
        finally { processing(false); setBusy(false); }
      }} />
    </label>
    {error && <p role="alert">{en ? "Photo not attached. Try a smaller JPEG, PNG or WebP." : "未能加入相片。請選擇較小的 JPEG、PNG 或 WebP。"}</p>}
    {src && <>
      <input type="hidden" name="photo" value={src} />
      <Image className="community-photo" alt={en ? "Photo preview" : "相片預覽"} src={src} width={800} height={500} unoptimized />
      <button type="button" className="text-action" onClick={() => setSrc("")}>{en ? "Remove photo" : "移除相片"}</button>
      <label>{en ? "Describe the photo" : "相片描述"}<input name="alt" required maxLength={200} /></label>
    </>}
  </div>;
}

export function Photo({id, alt, en}: {id:number; alt:string; en:boolean}) {
  const {call} = useCommunity();
  const [data,setData] = useState("");
  const [error,setError] = useState("");
  useEffect(() => {
    let active = true;
    call<{src:string}>({action:"photo",id}).then(result => {
      if (active) { setData(result.src); setError(""); }
    }).catch(err => { if (active) setError(failure(err,en)); });
    return () => { active=false; };
  },[id,en,call]);
  if (error) return <p role="alert">{error}</p>;
  return data ? <Image className="community-photo" alt={alt} src={data} width={800} height={500} unoptimized /> :
    <p role="status">{en ? "Loading photo…" : "載入相片中…"}</p>;
}
