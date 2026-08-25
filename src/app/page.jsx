import Image from "next/image";

export default function Home() {
  return (
    <>
    <div className="flex gap-12 w-[95vw] justify-between m-auto bg-white my-0 py-5">
      <div className="flex gap-5">
          <div className="flex gap-2 me-15 ms-9 mt-1">
            <img src="/icon-grammarly-1.png" className="h-7"></img>
            <p className="font-bold text-lg">grammarly</p>
          </div>
 
          <div className="flex gap-1 mt-2">
            <p>Why grammarly</p>
            <img src="/seta.png" className="h-5 mt-1"></img>
          </div>

          <div className="flex gap-1 mt-2">
            <p>For Work</p>
            <img src="/seta.png" className="h-5 mt-1"></img>
          </div>

          <div className="flex gap-1 mt-2">
            <p>For Education</p>
            <img src="/seta.png" className="h-5 mt-1"></img>
          </div>

          <p className="mt-2">Compare Plans</p>

          <div className="flex gap-1 mt-2">
            <p>Tools & Guides</p>
            <img src="/seta.png" className="h-5 mt-1"></img>
          </div>
  </div>


    <div className="flex gap-10 ">
        <p className="font-bold mt-2">My grammarly</p>
        <button className="bg-[#3a7d67] text-white font-bold p-2 border rounded-xl">Start a Free Trial</button>
      </div>


    </div>

    <div className="flex gap-12  bg-[#e9e9e9] py-4 px-12">
      <p className="font-bold text-lg ms-10 me-20">Business</p>
      <p>Pricing</p>
      <div className="flex gap-1">
            <p>Solucions</p>
            <img src="/seta.png" className="h-5 mt-1"></img>
      </div>
      <p>Learn</p>
      <p>Security</p>
    </div>

    <div className="h-190 w-full bg-[#080820]">

      <div className="flex gap-5 w-full justify-center items-center px-70">
        <div className="gap-5 mt-40 ">
          <h1 className="text-white text-5xl font-bold">AI Your Business Can Run With</h1>
          <p className="text-white text-lg mt-20">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sint corporis tempora ut doloremque quasi rerum quam, nesciunt cumque iste nam quibusdam deleniti adipisci consectetur dolore. Ipsam esse voluptas unde corrupti.Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sint corporis tempora ut doloremque quasi rerum quam</p>
          <button className="bg-white text-[#12123b] font-bold px-6 py-3 border rounded-xl mt-15">Start a Free Trial</button>
        </div>
        <img src="/grammarly.png" className="h-130 w-auto mt-25"></img>
      </div>


    </div>
    </>
  );
}
