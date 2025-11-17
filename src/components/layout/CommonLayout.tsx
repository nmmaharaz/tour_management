// import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import type { ReactNode } from "react";
import Navbar from "@/components/layout/Navbar";

export interface IProps {
  children: ReactNode
}

export default function CommonLayout({ children }: IProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar></Navbar>
      <div className="flex-1">
        {children}
      </div>
      <Footer></Footer>
    </div>
  )
}
