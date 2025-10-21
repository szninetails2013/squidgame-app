import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";




export default function ToungeTwister() {
    const [startGame, setStartGame] = useState<boolean>(false);
    const [currentToungeTwister, setCurrentToungeTwister] = useState<number>(0);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
            
    }, []);

    const ToungeTwisterItems : Array<string> = [
        "Pitumpu't-pitong puting tupa. Pitumpu't-pitong puting tupa",
        "Nakakapagpabagabag kapag kinakabag ka. Nakakapagpabagabag kapag kinakabag ka",
        "Sinusi ni Susan ang sisidlan ng sisiw. Sinusi ni Susan ang sisidlan ng sisiw"
    ]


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
        <section className="flex flex-col items-center justify-center text-center w-full relative z-10 pt-20">
            <motion.h1
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className={"text-6xl font-bold tracking-widest text-pink-500"}
                
            >
                <div className="text-white text-2xl mb-2">2nd Challenge</div>
                TOUNGE TWISTER
            </motion.h1>
                {
                !startGame && (
                    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg space-y-6">
                        <p className="text-gray-600 text-center">
                            This game is simple. If you read the sentences correctly, and you'll pass this second challenge.
                        </p>                      
                        <div className="bg-blue-50 p-4 rounded-md border border-blue-200">
                        <h2 className="text-lg font-semibold text-blue-700 mb-2">🎯 Rules and Notes:</h2>
                        <ul className="space-y-1 text-blue-700 list-disc list-inside">
                            <li>The player who raises their hand will be the one to read the tongue twister aloud.</li>
                            <li>If the player read the tongue twister correctly, the player will proceed to the next challenge.</li>
                            <li>The player must attempt to read the tongue twister once. If the player fail to read it correctly, the player cannot retry that same round, but they may join in the next tongue twister round.</li>
                            <li>If only one player remains on a round, the player automatically advance to the next challenge.</li>
                            <li>Only three players will proceed to the next challenge.</li>
                        </ul>
                        </div>

                        <p className="text-center text-sm text-gray-500">
                        Ready to play? Tap start button.
                        </p>
                        <motion.button
                        onClick={() => setStartGame(true)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="cursor-pointer mt-2 px-8 py-3 text-lg rounded-xl bg-pink-500 hover:bg-pink-600 text-white font-bold shadow-lg shadow-pink-500/50"
                        >
                        Start
                        </motion.button>
                    </div>
                )}
            
            {
                startGame && (
                    <div className="max-w-4xl mx-auto mt-10 px-10 py-10 bg-white rounded-lg shadow-lg space-y-6 text-gray-700">
                        <div className="text-6xl font-bold pb-2 leading-18">
                            {ToungeTwisterItems[currentToungeTwister]}
                        </div>
                            {
                                currentToungeTwister <= 1 &&(
                                    <motion.button
                                        onClick={() => setCurrentToungeTwister(currentToungeTwister+1)}
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="cursor-pointer mt-4 px-8 py-3 text-lg rounded-xl bg-pink-500 hover:bg-pink-600 text-white font-bold shadow-lg shadow-pink-500/50"
                                        >
                                        Next Tounge Twister
                                    </motion.button>
                                )
                            }
                         
                    </div>
                    
                ) 
            }        

        </section>    
        <div className="flex justify-center gap-4 mt-6 pb-6">
            {/* Back to Home */}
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

            {/* Next Game */}
            <Link to="/who-we-are">

              <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="cursor-pointer px-5 py-2 rounded-full border border-cyan-300 text-cyan-200 text-sm font-semibold
                                bg-white/5 backdrop-blur-md
                                hover:bg-cyan-300 hover:text-black
                                transition-all duration-300
                                shadow-[0_0_15px_rgba(34,211,238,0.4)]"
                    >
                    Next Game
                </motion.button>
            </Link>
          
        </div>
        {/* Footer */}
        <footer className="text-center py-6 border-t border-gray-800 text-gray-500 w-full relative z-10">
            © 2025 Squid Game for L10 Meeting created by JM :)
        </footer>
        </div>
    );
}
