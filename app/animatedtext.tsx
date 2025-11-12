"use client"
import React,{useEffect, useRef, useState} from "react";



export default function AnimatedText(){
    const [passion, setpassion] = useState("");
    const text = "Web Developer";
    

    useEffect(() => {
        setTimeout(() => {
            setpassion((prev) => prev+text.charAt(2))        //start from here work your way up this has to have (index, direciton, text) and also text array for multi passsions sosoooo..
        },100)
    },[passion])

    return(<div className="relative w-full h-80 flex justify-start">
        <div className="relative w-[80%] bg-white/10 h-full">
            <h1 className="text-[36px] font-bold text-white/80">
            Hi, I am a {passion}<span className="glowaffect font-semibold">_</span>
            </h1>
        </div>
    </div>)
}