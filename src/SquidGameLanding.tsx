import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import jmdImg from "./assets/jmd.png";
import frontmanImg from "./assets/frontman.png";
import soldierImg from "./assets/soldier.png";
 
export default function SquidGameLanding() {

  //  useEffect(() => {
  //   // Your side effect logic here
  //       const audio = new Audio(squidGameSound);
  //       audio.volume = 0.2; // Set volume between 0.0 (silent) and 1.0 (full)
  //       audio.loop = true; // Repeat forever
  //       audio.play();
  // }, []);

  return (
    <div className="h-screen text-white font-sans w-full relative overflow-hidden">
      {/* Background Shapes */}
      <div className="absolute inset-0">
        <img src={frontmanImg} className="absolute top-0 opacity-30" width="600px"/>        
        <img src={jmdImg} className="absolute bottom-0 opacity-50"/>
        <img src={soldierImg} className="absolute bottom-0 right-0 opacity-50 w-[500px]"/>
      </div>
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
      <section className="flex flex-col items-center justify-center h-screen text-center w-full relative z-10">
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="text-6xl md:text-8xl font-bold tracking-widest text-pink-500"
        >
          SQUID GAME
        </motion.h1>
        <p className="mt-6 text-2xl text-gray-300 max-w-2xl">
          High6 Team are you ready?. <br/>
          Only one winner. Will you survive?
        </p>
        <Link
            to="/rock-paper-scissors"
            >
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="cursor-pointer mt-10 px-8 py-4 rounded-2xl bg-pink-500 hover:bg-pink-600 text-white text-xl font-bold shadow-lg shadow-pink-500/50"
                >
                Go to First Challenge
                </motion.button>

            </Link>
      </section>     

      {/* Footer */}
      <footer className="text-center py-6 text-gray-500 w-full relative z-10">
        © 2025 Squid Game for L10 Meeting created by JM :)
      </footer>
    </div>
  );
}
