import MouseStick from "./mousestickelement";
import AnimatedText from "./animatedtext";



export default function Page(){

  return(<div className="relative w-screen h-screen bg-white before:absolute before:inset-0 before:bg-blue-950 before:brightness-10 flex justify-center items-center">

    {/* <div className="relative w-full h-70 flex items-center bg-[url('/image1.jpg')] bg-cover bg-clip-text leading-24 text-[120px] [-webkit-text-stroke:2px_white] font-bold font-sans text-center text-transparent">CENIMORA STUDIOS</div> */}

    {/* <MouseStick /> */}

    <AnimatedText />

  </div>)
}