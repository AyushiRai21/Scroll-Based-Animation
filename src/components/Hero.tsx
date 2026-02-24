"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const carRef = useRef<HTMLImageElement>(null);
    const trailRef = useRef<HTMLDivElement>(null);
    const valueTextRef = useRef<HTMLDivElement>(null);

    const welcomeText = "WELCOME ITZFIZZ";

    useGSAP(() => {
        if (!carRef.current || !trailRef.current || !valueTextRef.current) return;

        const letters = gsap.utils.toArray<HTMLElement>(".value-letter");
        const car = carRef.current;
        const trail = trailRef.current;

        // Calculate width for car to travel
        const roadWidth = window.innerWidth;
        const carWidth = 150; // Approximated from reference
        const endX = roadWidth - carWidth;

        // Main animation for car and trail
        gsap.to(car, {
            x: endX,
            ease: "none",
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true,
                pin: trackRef.current,
            },
            onUpdate: function () {
                // Core logic: reveal letters as car passes them
                const carRect = car.getBoundingClientRect();
                const carX = carRect.left + carRect.width / 2;

                letters.forEach((letter) => {
                    const letterRect = letter.getBoundingClientRect();
                    if (carX >= letterRect.left) {
                        letter.style.opacity = "1";
                    } else {
                        letter.style.opacity = "0";
                    }
                });

                // Update trail width
                const currentX = gsap.getProperty(car, "x") as number;
                gsap.set(trail, { width: currentX + carWidth / 2 });
            }
        });

        // Animate stat boxes
        const boxConfigs = [
            { id: "#box1", start: 400, end: 600 },
            { id: "#box2", start: 600, end: 800 },
            { id: "#box3", start: 800, end: 1000 },
            { id: "#box4", start: 1000, end: 1200 },
        ];

        boxConfigs.forEach(config => {
            gsap.to(config.id, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: `top+=${config.start} top`,
                    end: `top+=${config.end} top`,
                    scrub: true,
                },
                opacity: 1,
                y: -20, // Added a slight lift for better feel
            });
        });

    }, { scope: sectionRef });

    return (
        <div ref={sectionRef} className="section min-h-[200vh] bg-[#121212]">
            <div ref={trackRef} className="track sticky top-0 h-screen w-full flex items-center justify-center bg-[#d1d1d1]">

                {/* Road strip */}
                <div className="road relative w-full h-[200px] bg-[#1e1e1e] overflow-hidden flex items-center">

                    {/* Animated Trail */}
                    <div ref={trailRef} className="trail absolute top-0 left-0 h-full bg-[#45db7d] z-0 w-0"></div>

                    {/* Car Image (Top View) */}
                    <img
                        ref={carRef}
                        src="https://raw.githubusercontent.com/paraschaturvedi/car-scroll-animation/main/McLaren%20720S%202022%20top%20view.png"
                        alt="car"
                        className="car relative z-10 h-full w-auto object-contain"
                        style={{ left: 0 }}
                    />

                    {/* Revealable Text */}
                    <div ref={valueTextRef} className="value-add absolute top-[30%] left-[10%] flex gap-4 z-20">
                        {welcomeText.split("").map((char, i) => (
                            <span
                                key={i}
                                className="value-letter text-8xl font-black text-[#111] opacity-0 transition-opacity duration-100"
                                style={{ minWidth: char === " " ? "2rem" : "auto" }}
                            >
                                {char === " " ? "\u00A0" : char}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Stat Boxes */}
                <div id="box1" className="text-box bg-[#def54f] text-[#111]" style={{ top: "5%", right: "30%" }}>
                    <span className="num-box">58%</span>
                    <p className="text-sm font-bold uppercase tracking-wider">Increase in pick up point use</p>
                </div>

                <div id="box2" className="text-box bg-[#6ac9ff] text-[#111]" style={{ bottom: "5%", right: "35%" }}>
                    <span className="num-box">23%</span>
                    <p className="text-sm font-bold uppercase tracking-wider">Decreased in customer phone calls</p>
                </div>

                <div id="box3" className="text-box bg-[#333] text-white" style={{ top: "5%", right: "10%" }}>
                    <span className="num-box">27%</span>
                    <p className="text-sm font-bold uppercase tracking-wider">Increase in delivery efficiency</p>
                </div>

                <div id="box4" className="text-box bg-[#fa7328] text-[#111]" style={{ bottom: "5%", right: "12.5%" }}>
                    <span className="num-box">40%</span>
                    <p className="text-sm font-bold uppercase tracking-wider">Cost reduction in logistics</p>
                </div>

            </div>
        </div>
    );
}
