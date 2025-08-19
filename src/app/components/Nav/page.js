import React from 'react'
import Image from "next/image";
import { BiUser } from "react-icons/bi";

function page() {
  return (
     <nav className="w-[100%] py-[34px] flex justify-between px-[50px] items-center">
          <Image src="/logo.png" alt="Logo"  width={200} height={19}   />
          <div className="flex gap-[30px] items-center">
            <ul className="flex gap-[30px] text-white font-[600]">
              <li>Home</li>
              <li>Marketplace</li>
              <li>Rankings</li>
              <li>Connect a wallet</li>
              {/* <Link href={`/`}>Marketplace</Link>
              <Link href={`/`}>Rankings</Link>
              <Link href={`/`}>Connect a wallet</Link> */}
            </ul>
            <button className="w-[152px] py-[19px] bg-[#A259FF] text-white flex items-center justify-center gap-[12px] rounded-[20px] font-[600]"><BiUser className="w-[20px] h-[20px]"/> Sign Up</button>
          </div>
    </nav>
  )
}

export default page
