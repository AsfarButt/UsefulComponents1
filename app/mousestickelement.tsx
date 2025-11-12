"use client"
import React,{useEffect, useRef, useState} from "react";
import {Righteous} from "next/font/google";

const anton = Righteous({
    subsets: ['latin'],
    weight: ['400']
})




export default function MouseStick(){
    const moveableelement = useRef<HTMLDivElement | null>(null);
    const [mousePosition, setmousePosition] = useState({x:0,y:0});
    const [color1, setcolor1] = useState("black");

    useEffect(() => {
        const element = moveableelement.current;
        if(!element) return ;

        const MouseMoveEvent = (e: MouseEvent) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            // console.log("Left Distance: ",x);
            // console.log("Top Distance: ",y);

            setmousePosition({x:x, y: y})


        }

        const MouseIn = () => {
            console.log("mouse track begins");
            setcolor1("white");
                    element.addEventListener("mousemove",MouseMoveEvent);
                    element.addEventListener("mouseleave",MouseLeave);

            };

        const MouseLeave = () => {
            console.log("mouse track ended");
            setcolor1("black");
        }

        element.addEventListener("mouseenter",MouseIn);
        
        // element.addEventListener("mousemove",MouseMoveEvent);

        return () => element.removeEventListener("mouseenter",MouseIn);
    },[])

    return(<div className="relative w-100px h-auto py-10 flex justify-center items-center"
     ref={moveableelement}>

        <h1 className={`relative w-full h-full py-16 px-10 flex items-center justify-center text-[140px] lg:text-[160px] font-bold text-transparent bg-cover bg-clip-text ${anton.className}`}
            style={{
            backgroundImage: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, ${color1} 1%, black 17% 95%)`,
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            }}>
            Cinemora Studios</h1>

    </div>)
}