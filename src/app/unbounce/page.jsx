
import Link from "next/link";

export default function HomeUnbounce(){
    return(
        <>
        <header className="bg-white">
            <div className="
            w-[80vw] m-auto 
            flex flex-col md:flex-row
            justify-between items-center gap-8
            py-5
            ">
            
            {/*LOGO E LINK*/}
            <div className="
            flex flex-col md:flex-row
            justify-between items-center gap-8
            ">

            {/* LOGO */}
            <div className="flex gap-2">
                <img src="/logo.png" alt="" className="h-auto w-8"/>
                <Link href="/unbounce" className="font-bold text-xl">
                Unbouce
                </Link>
            </div>

            {/* LINKS */}
            <ul className="
            flex flex-col md:flex-row
            justify-between items-center
            gap-8
            ">
                <li>Product</li>
                <li>Solutions</li>
                <li>Princing</li>
                <li>Learn</li>
                <li>Contact</li>
            </ul> 
        </div>

            <div className="
            hidden lg:flex
            gap-8
            ">
                <button type="button"
                className="rounded-none border-2 border-blue-600 p-2
                 text-blue-600"
                >Log in</button>
                <button type="button"
                className="rounded-none bg-blue-600 text-white p-2"
                >Start my Free Trial</button>
            </div>

            </div>

            <div className="h-190 w-full bg-[#3ac95e]">

            <div className="flex flex-col xl:flex-row gap-5 w-full justify-center items-center px-4 md:px-70">
        <div className="gap-5 mt-10 md:mt-40 ">
          <h1 className="text-black text-7xl ">Convert More</h1>
          <h1 className="text-black text-7xl ">Leads</h1>
          <p className="text-black text-lg mt-20">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sint corporis tempora ut doloremque quasi rerum quam, nesciunt cumque iste nam quibusdam deleniti adipisci consectetur dolore. Ipsam esse voluptas unde corrupti.Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sint corporis tempora ut doloremque quasi rerum quam</p>
          <button className="bg-black text-white font-bold px-6 py-3  mt-15">Start My Free Trial</button>
        </div>
        <img src="/grammarly.png" className="w-full md:w-280 h-120 mt-5 md:mt-25"></img>
      </div>

            </div>


        </header>
        </>
    )
}


