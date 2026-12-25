"use client";

import Image from "next/image";
import { useState } from "react";

export function BlogThumbnail({src}: {src?: string}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  return <div className="blog-post-thumbnail">
    <Image src="/images/blog.png" alt="" fill sizes="(max-width: 620px) 94vw, (max-width: 1000px) 46vw, 32vw" />
    {src && !failed && <Image src={src} alt="" fill unoptimized referrerPolicy="no-referrer"
      sizes="(max-width: 620px) 94vw, (max-width: 1000px) 46vw, 32vw" className={loaded ? "blog-post-remote is-loaded" : "blog-post-remote"}
      onLoad={() => setLoaded(true)} onError={() => setFailed(true)} />}
  </div>;
}
