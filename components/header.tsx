"use client";
import Image from "next/image";
import { MetaPublicPage } from "@/components/meta-pixel";
import Link from "@/components/interaction-feedback";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { applicationMenu, sectionForPath, sectionMenus, type Section } from "@/content/routes";
import { readingCenterPath } from "@/content/reading-center";

export function Brand({reading = false}: {reading?: boolean}) {
  if (reading) return <Link href={readingCenterPath} className="brand">
    <Image src="/images/reading-center/brand-logo.png" width={1930} height={365}
      sizes="212px" style={{width: 212, height: "auto"}} alt="생각글방 독서논술 · 생각을 글로 쓰다" />
  </Link>;

  return <Link href="/" className="brand writing-brand">
    <Image src="/images/writing-brand-logo.png" width={2049} height={2048}
      sizes="212px" alt="생각글방 글쓰기연구소 · 생각을 키우는 공간" />
  </Link>;
}

export function Header({reading = false}: {reading?: boolean}) {
  const pathname = usePathname();
  const [mobile, setMobile] = useState(false);
  const [expanded, setExpanded] = useState("");
  const headerRef = useRef<HTMLElement>(null);
  const section = sectionForPath(pathname);

  useEffect(() => {
    if (!expanded && !mobile) return;
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setExpanded("");
        setMobile(false);
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [expanded, mobile]);


  const readingMenu = sectionMenus.find(item => item.path === "/reading");
  const navigation: Section[] = reading
    ? [
        ...(readingMenu?.children ?? []).map(item =>
          item.path === readingCenterPath ? {...item, title: "독서논술 소개"} : item
        ),
        {path: "/", title: "글쓰기연구소 홈"},
      ]
    : [
        ...sectionMenus.map(item =>
          item.path === "/reading" ? {...item, children: undefined} : item
        ),
        {path: "/contact", title: "신청·문의", children: applicationMenu},
      ];
  const close = () => {setMobile(false); setExpanded("");};

  return <header ref={headerRef} className="site-header" onKeyDown={event => {
    if (event.key !== "Escape") return;
    if (expanded) {
      document.getElementById("toggle-" + expanded.slice(1).replaceAll("/", "-"))?.focus();
      setExpanded("");
    } else if (mobile) {
      document.getElementById("menu-toggle")?.focus();
      setMobile(false);
    }
  }}>
    <MetaPublicPage />
    <div className="header-inner">
      <Brand reading={reading} />
      <button id="menu-toggle" className="hamburger" type="button" aria-expanded={mobile} aria-controls="main-nav" onClick={() => {setMobile(!mobile);setExpanded("");}}>
        {mobile ? <X aria-hidden /> : <Menu aria-hidden />}<span>{mobile ? "메뉴 닫기" : "메뉴 열기"}</span>
      </button>
      <nav id="main-nav" aria-label="주 메뉴" className={mobile ? "nav open" : "nav"}>
        {navigation.map(item => {
          const key = item.path.slice(1).replaceAll("/", "-");
          const opensOnHover = Boolean(item.children?.length);
          return <div className={!reading && item.path === "/reading" ? "nav-item nav-item-direct-reading" : "nav-item"} key={item.path} data-active={pathname === item.path || (item.path === "/contact" && pathname === "/apply") || (!reading && section?.path === item.path) || (pathname === "/reading" && item.path === readingCenterPath)}
            onPointerEnter={event => {
              if (opensOnHover && event.pointerType === "mouse" && !mobile) setExpanded(item.path);
            }}
            onPointerLeave={event => {
              if (opensOnHover && event.pointerType === "mouse" && !mobile && !event.currentTarget.matches(":has(:focus-visible)")) {
                setExpanded(current => current === item.path ? "" : current);
              }
            }}>
            <Link className={item.path === "/contact" || (reading && item.path === "/") ? "pill filled" : undefined} href={item.path === "/reading" ? readingCenterPath : item.path === "/contact" ? "/apply" : item.children?.[0]?.path ?? item.path} aria-current={pathname === (item.path === "/contact" ? "/apply" : item.path) ? "page" : undefined} onClick={close}>{item.title}</Link>
            {item.children?.length ? <>
              <button id={"toggle-" + key} type="button" className="nav-toggle" aria-expanded={expanded === item.path} aria-controls={"nav-" + key} aria-label={item.title + " 하위 메뉴"} onClick={() => setExpanded(expanded === item.path ? "" : item.path)}><ChevronDown size={14} aria-hidden /></button>
              <div className="nav-dropdown" id={"nav-" + key} hidden={expanded !== item.path}>
                {item.children.map(child => <Link href={child.path} key={child.path} aria-current={pathname === child.path ? "page" : undefined} onClick={close}>{child.title}</Link>)}
              </div>
            </> : null}
          </div>;
        })}
      </nav>
    </div>
  </header>;
}
