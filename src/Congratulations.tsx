import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import cheering from "./assets/cheering.mp3"; // add this
import confetti from "canvas-confetti";



export default function Congratulations() {
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" }); 
         // Confetti loop for 3 seconds
        const duration = 5000; // 3 seconds
        const end = Date.now() + duration;
        (function frame() {
            confetti({
            particleCount: 8,
            spread: 70,
            origin: { y: 0.6 }
            });

            if (Date.now() < end) {
            requestAnimationFrame(frame);
            }
        })();     
        setTimeout(() => {
            const audio = new Audio(cheering);
            audio.volume = 0.5;
            audio.play();   
        }, 100); // 10 seconds
         
    }, []);

    return (
        <div className="min-h-screen text-white font-sans w-full relative overflow-hidden">
        {/* Background Shapes */}
        <div className="absolute inset-0 -z-10">
            {/* Circle */}
            <motion.div
            initial={{ x: -200, y: -200, opacity: 0.3 }}
            animate={{ x: 50, y: 50, opacity: 0.5 }}
            transition={{ duration: 15, repeat: Infinity, repeatType: "reverse" }}
            className="absolute top-10 left-10 w-72 h-72 rounded-full border-8 border-pink-500 shadow-[0_0_50px_rgba(236,72,153,0.5)]"
            ></motion.div>

            {/* Triangle */}
            <motion.div
            initial={{ x: 200, y: -100, opacity: 0.3 }}
            animate={{ x: 0, y: 100, opacity: 0.5 }}
            transition={{ duration: 18, repeat: Infinity, repeatType: "reverse" }}
            className="absolute top-32 right-32"
            >
            <div
                className="w-0 h-0"
                style={{
                borderLeft: "90px solid transparent",
                borderRight: "90px solid transparent",
                borderBottom: "160px solid rgba(74,222,128,0.7)", // green with transparency
                filter: "drop-shadow(0 0 25px rgba(74,222,128,0.7))",
                }}
            />
            </motion.div>

            {/* Square */}
            <motion.div
            initial={{ x: -100, y: 200, opacity: 0.3 }}
            animate={{ x: 50, y: 250, opacity: 0.5 }}
            transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
            className="absolute bottom-80 left-1/2 w-44 h-44 border-8 border-yellow-400 shadow-[0_0_40px_rgba(250,204,21,0.5)]"
            ></motion.div>
        </div>

        

        {/* Hero Section */}
        <section className="flex flex-col items-center justify-center text-center w-full relative z-10 pt-20 h-screen">
            <motion.h1
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className={"text-6xl font-bold tracking-widest text-pink-500 mb-10"}
                
            >
                <div className="text-white text-2xl mb-2">Congratulations, for winning</div>
                H6 SQUID GAME
            </motion.h1>    
            <Link to="/">
            <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="cursor-pointer px-5 py-2 rounded-full border border-cyan-300 text-cyan-200 text-sm font-semibold
                        bg-white/5 backdrop-blur-md
                        hover:bg-cyan-300 hover:text-black
                        transition-all duration-300
                        shadow-[0_0_15px_rgba(34,211,238,0.4)]"
            >
                Back to Home
            </motion.button>
            </Link>

        </section>    
        <div className="flex justify-center gap-4 mt-6 pb-6">
            {/* Back to Home */}
           
        </div>
        {/* Footer */}
        <footer className="text-center py-6 border-t border-gray-800 text-gray-500 w-full relative z-10">
            © 2025 Squid Game for L10 Meeting created by JM :)
        </footer>
        </div>
    );
}
