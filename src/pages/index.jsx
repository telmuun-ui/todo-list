import { Main } from "@/components/Main";
import { Inter } from "next/font/google";
import { useState } from "react";

const inter = Inter({ subsets: ["latin"] });
const Home = () => {
  return (
    <div className={inter.className}>
      <Main />
    </div>
  );
};
export default Home;
