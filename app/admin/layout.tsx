import "@/components/boards.css";
import type {ReactNode} from "react";
import type {Metadata} from "next";
export const metadata:Metadata={title:"생각글방 관리자",robots:{index:false,follow:false}};
export const dynamic="force-dynamic";
export default function AdminLayout({children}:{children:ReactNode}){return children;}
