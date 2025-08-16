import React, { ReactNode } from "react";
import TopBar from "./components/TopBar";
import Footer from "./components/Footer";
 import Navbar from "./components/Manual";
 

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
};

export default Layout;
 