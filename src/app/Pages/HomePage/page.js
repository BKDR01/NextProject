import React from 'react'
import Image from "next/image";
import Nav from './../../components/Nav/page';
import { LuRocket } from "react-icons/lu";

function page() {
  return (
    <div>
       <header>
        <Nav />
        <div className="w-[1100px] mx-auto flex justify-between mt-[80px]">
          <div className="w-[510px] ">
            <h1 className="text-white font-bold text-[67px] leading-[110%] tracking-normal align-middle capitalize">Discover digital art & Collect NFTs</h1>
            <p className="text-[22px] text-white mt-[20px]">NFT marketplace UI created with Anima for Figma. Collect, buy and sell art from more than 20k NFT artists.</p>
            <button className="w-[224px] py-[19px] bg-[#A259FF] mt-[30px] text-white flex items-center justify-center gap-[12px] rounded-[20px] font-[600]"><LuRocket  className="w-[20px] h-[20px]"/> Get Started</button>
            <div className="flex justify-between w-[510px] mt-[30px] text-white">
              <div>
                <h2 className="font-bold text-[28px]">240k+ </h2>
                <p className="text-[23px] ">Total Sale</p>
              </div>
              <div>
                <h2 className="font-bold text-[28px]">100k+ </h2>
                <p className="text-[23px] ">Auctions</p>
              </div>
              <div>
                <h2 className="font-bold text-[28px]">240k+ </h2>
                <p className="text-[23px] ">Artists</p>
              </div>
            </div>
          </div>
            <img src="/Walking.png" alt="walking"/>
        </div>
      </header>
      <main>
        <section className='w-[100%] h-[836px] mx-auto flex justify-center items-center'>
          <div className='w-[1100px] text-white'>
            <div className='mb-[60px]'>
              <h2 className='text-[38px] font-bold'>Trending Collection</h2>
              <p className='text-[22px] mt-[10px]'>Checkout our weekly updated trending collection.</p>
            </div>


            <div className='flex justify-between items-center'>

              <div>
                <Image src="/dogNFT.png" width={330} height={330}/>
                <div className='flex gap-[15px] mt-[15px]'>
                  <Image src="/dogNFT.png" width={100} height={100}/>
                  <Image src="/RoboNFT.png" width={100} height={100}/>
                  <div className='w-[100px] h-[100px] text-white bg-[#A259FF] rounded-[20px] text-center content-center text-[22px] font-bold'>1025+</div>
                </div>
                <div>
                  <h2 className='text-[22px] font-bold mt-[15px] '>DSGN Animals</h2>
                  <div className='flex gap-[12px] mt-[10px]'>
                    <Image src="/foxNFT.png" width={24} height={24} />
                    <p>MrFox</p>
                  </div>
                </div>
              </div>

              <div>
                <Image src="/gripNFT.png" width={330} height={330}/>
                <div className='flex gap-[15px] mt-[15px]'>
                  <Image src="/dogNFT.png" width={100} height={100}/>
                  <Image src="/RoboNFT.png" width={100} height={100}/>
                  <div className='w-[100px] h-[100px] text-white bg-[#A259FF] rounded-[20px] text-center content-center text-[22px] font-bold'>1025+</div>
                </div>
                <div>
                  <h2 className='text-[22px] font-bold mt-[15px] '>Magic Mushrooms</h2>
                  <div className='flex gap-[12px] mt-[10px]'>
                    <Image src="/foxNFT.png" width={24} height={24} />
                    <p>Shroomie</p>
                  </div>
                </div>
              </div>

              <div>
                <Image src="/RoboNFT.png" width={330} height={330}/>
                <div className='flex gap-[15px] mt-[15px]'>
                  <Image src="/RoboNFT.png" width={100} height={100}/>
                  <Image src="/RoboNFT.png" width={100} height={100}/>
                  <div className='w-[100px] h-[100px] text-white bg-[#A259FF] rounded-[20px] text-center content-center text-[22px] font-bold'>1025+</div>
                </div>
                <div>
                  <h2 className='text-[22px] font-bold mt-[15px] '>Disco Machines</h2>
                  <div className='flex gap-[12px] mt-[10px]'>
                    <Image src="/foxNFT.png" width={24} height={24} />
                    <p>BeKind2Robots</p>
                  </div>
                </div>
              </div>
            </div>


          </div>
        </section>
      </main>
    </div>
  )
}

export default page
