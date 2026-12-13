"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { admissions, sections, writingJourneyRoute } from "@/content/routes";

export function Brand({reading = false}: {reading?: boolean}) {
  return <Link href={reading ? "/reading" : "/"} className="brand">
    <Image src="/images/logo.png" width={38} height={29} alt="" />
    <span><strong>생각글방 <b>{reading ? "독서논술" : "글쓰기연구소"}</b></strong><small>생각을 글로 쓰다</small></span>
  </Link>;
}

export function Header({reading = false}: {reading?: boolean}) {
  const pathname = usePathname();
  const [mobile, setMobile] = useState(false);
  const [expanded, setExpanded] = useState("");
  const headerRef = useRef<HTMLElement>(null);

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

  const navigation = reading
    ? (sections.find(section => section.path === "/reading")?.children ?? []).map(item => ({...item, children: undefined}))
    : [...sections.filter(section => section.path !== "/resources").map(section => {
      if (section.path === "/writing") {
        const paths = ["/writing/one-sentence", "/writing/challenge", "/writing/ebook", "/writing/brunch"];
        return {...section, children: [writingJourneyRoute, ...(section.children ?? []).filter(child => paths.includes(child.path))]};
      }
      if (section.path === "/book-writing") {
        return {...section, children: [...(section.children ?? []), {path: "/writing/coauthor", title: "공저 프로젝트"}]};
      }
      return section;
    }), {path:"/contact", title:"신청·문의", children:admissions}];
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
    <div className="header-inner">
      <Brand reading={reading} />
      <button id="menu-toggle" className="hamburger" type="button" aria-expanded={mobile} aria-controls="main-nav" onClick={() => {setMobile(!mobile);setExpanded("");}}>
        {mobile ? <X aria-hidden /> : <Menu aria-hidden />}<span>{mobile ? "메뉴 닫기" : "메뉴 열기"}</span>
      </button>
      <nav id="main-nav" aria-label={reading ? "독서논술 메뉴" : "주 메뉴"} className={mobile ? "nav open" : "nav"}>
        {navigation.map(item => {
          const key = item.path.slice(1).replaceAll("/", "-");
          const opensOnHover = Boolean(item.children?.length);
          return <div className="nav-item" key={item.path} data-active={pathname === "/writing/coauthor" ? item.path === "/book-writing" : pathname === item.path || pathname.startsWith(item.path + "/")}
            onPointerEnter={event => {
              if (opensOnHover && event.pointerType === "mouse" && !mobile) setExpanded(item.path);
            }}
            onPointerLeave={event => {
              if (opensOnHover && event.pointerType === "mouse" && !mobile && !event.currentTarget.matches(":has(:focus-visible)")) {
                setExpanded(current => current === item.path ? "" : current);
              }
            }}>
            <Link className={item.path === "/contact" ? "pill filled" : undefined} href={item.path} aria-current={pathname === item.path ? "page" : undefined} onClick={close} target={item.path === "/reading" ? "_blank" : undefined} rel={item.path === "/reading" ? "noopener" : undefined}>{item.title}</Link>
            {item.children?.length ? <>
              <button id={"toggle-" + key} type="button" className="nav-toggle" aria-expanded={expanded === item.path} aria-controls={"nav-" + key} aria-label={item.title + " 하위 메뉴"} onClick={() => setExpanded(expanded === item.path ? "" : item.path)}><ChevronDown size={14} aria-hidden /></button>
              <div className="nav-dropdown" id={"nav-" + key} hidden={expanded !== item.path}>
                {item.children.map(child => <Link href={child.path} key={child.path} aria-current={pathname === child.path ? "page" : undefined} onClick={close}>{child.title}</Link>)}
              </div>
            </> : null}
          </div>;
        })}
        {reading && <Link href="/" onClick={close}>글쓰기연구소 홈</Link>}
      </nav>
    </div>
  </header>;
}
