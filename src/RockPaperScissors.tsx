import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import rockImg from "./assets/rock.png";
import paperImg from "./assets/paper.png";
import scissorsImg from "./assets/scissors.png";
import gunshotSound from "./assets/gunshot.mp3"; // add this
import celebration from "./assets/celebration.mp3"; // add this
import confetti from "canvas-confetti";
import bloodImg from "./assets/blood.png";


type Choice = "rock" | "paper" | "scissors";

const choices: { name: Choice; img: string }[] = [
  { name: "rock", img: rockImg },
  { name: "paper", img: paperImg },
  { name: "scissors", img: scissorsImg },
];

export default function RockPaperScissors() {
  const [startGame, setStartGame] = useState<boolean>(false);
  const [playerChoice, setPlayerChoice] = useState<Choice | null>(null);
  const [computerChoice, setComputerChoice] = useState<Choice | null>(null);
  const [result, setResult] = useState("");
  const [isComputerThinking, setIsComputerThinking] = useState(false);
  const [spinnerIndex, setSpinnerIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [isShot, setIsShot] = useState(false);
  const [isCelebrated, setIsCelebrated] = useState(false);
  const [isEliminated, setIsEliminated] = useState(false);
  const [showResetButton, setShowResetButton] = useState(false);


  function play(choice: Choice) {
      setPlayerChoice(choice);
      setComputerChoice(null);
      setResult("");
      setIsComputerThinking(true);

      // Start cycling images
      // let idx = 0;
      intervalRef.current = setInterval(() => {
        setSpinnerIndex((prev) => (prev + 1) % choices.length);
      }, 200);

      setTimeout(() => {
        if (intervalRef.current) clearInterval(intervalRef.current);

        // Pick random final choice
        const comp = choices[Math.floor(Math.random() * choices.length)].name;
        setComputerChoice(comp);
        setIsComputerThinking(false);

        // Determine result
        if (choice === comp) {
          setResult("draw");
          setShowResetButton(true);
        }
        else if (
          (choice === "rock" && comp === "scissors") ||
          (choice === "paper" && comp === "rock") ||
          (choice === "scissors" && comp === "paper")
        ) {
          setResult("win");
          setIsShot(true);
        } else {
          setResult("lose");
          setIsShot(true);   
        }

        setIsCelebrated(true);
         confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
        });
        setTimeout(() => {
          const audio = new Audio(celebration);
              audio.play();
        }, 500); // 10 seconds
        
      }, 4000); // 10 seconds
  }

  useEffect(() => {
    // Your side effect logic here
    if(isShot === true){      
        setTimeout(() => {
          setShowResetButton(true);
          setIsCelebrated(false);
          setIsEliminated(true);
          const audio = new Audio(gunshotSound);
              audio.play();
        }, 6000); // 10 seconds
    }  
  }, [isShot]);


  function resetGame() {
      setPlayerChoice(null);
      setComputerChoice(null);
      setResult("");
      setIsComputerThinking(false);
      setIsShot(false);
      setIsEliminated(false);
      setIsCelebrated(false);
      setShowResetButton(false);
  }

  useEffect(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
          
  }, []);

  const selectedChoice = (c: Choice) =>
    choices.find((ch) => ch.name === c)?.img ?? "";
  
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
            className={"text-6xl font-bold tracking-widest "+ (isEliminated === true ? 'text-yellow-400': 'text-pink-500')}
            
          >
            <div className="text-white text-2xl mb-2">1st Challenge</div>
            ROCK PAPER SCISSORS
          </motion.h1>
            {
            !startGame && (
                <div className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg space-y-6">
                    <p className="text-gray-600 text-center">
                      In this twist on <strong>Rock Paper Scissors</strong>, Player 1 makes their move, while Player 2 lets the computer do the battling.
                    </p>

                    <ul className="list-disc list-inside text-gray-700">
                      <li><span className="font-semibold">Rock</span> crushes <span className="italic">Scissors</span></li>
                      <li><span className="font-semibold">Scissors</span> cuts <span className="italic">Paper</span></li>
                      <li><span className="font-semibold">Paper</span> covers <span className="italic">Rock</span></li>
                    </ul>

                    <div className="bg-blue-50 p-4 rounded-md border border-blue-200">
                      <h2 className="text-lg font-semibold text-blue-700 mb-2">🎯 Win Conditions:</h2>
                      <ul className="space-y-1 text-blue-700 list-disc list-inside">
                        <li>If Player 1 defeats the computer, Player 1 wins 🎉 — and Player 2 is eliminated.</li>
                        <li>If you match the computer’s move, it’s a tie — and you both win! 🎉</li>
                        <li>If Player 1 is defeated by the computer, Player 2 wins 🎉 — and Player 1 is eliminated.</li>
                      </ul>
                    </div>

                    <p className="text-center text-sm text-gray-500">
                      Ready to play? Tap your gesture and challenge the computer!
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
                <div className="mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg space-y-6 text-gray-700">
                    {!playerChoice && (
                      <div className="flex gap-10">
                        {choices.map((c) => (
                          <motion.img
                            key={c.name}
                            src={c.img}
                            alt={c.name}
                            onClick={() => play(c.name)}
                            whileHover={{ scale: 1.15 }}
                            whileTap={{ scale: 0.9 }}
                            className="w-50 h-50 cursor-pointer border-4 border-pink-500 rounded-xl p-2 bg-black hover:bg-pink-600/20 transition"
                          />
                        ))}
                      </div>
                    )}

                    {playerChoice && (
                      <div className="flex flex-col items-center text-center">
                        <div className="flex gap-20 items-center">
                          {/* Player */}
                          <div>
                            <p className="mb-2 text-xl font-bold text-pink-400">Player 1</p>
                            <motion.img
                              src={selectedChoice(playerChoice)}
                              alt={playerChoice}
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="w-50 h-50 border-0 border-pink-500 rounded-xl p-2 transform -scale-x-100"
                            />
                          </div>

                          <div className="text-2xl font-bold">VS</div>

                          {/* Computer */}
                          <div>
                            <p className="mb-2 text-xl font-bold text-yellow-400">Player 2 (Computer)</p>

                            {isComputerThinking && (
                              <motion.img
                                key={spinnerIndex}
                                src={choices[spinnerIndex].img}
                                alt="thinking"
                                initial={{ scale: 0.5, rotate: -90 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{ duration: 0.2 }}
                                className="w-50 h-50 border-0 border-yellow-400 rounded-xl p-2"
                              />
                            )}

                            {!isComputerThinking && computerChoice && (
                              <motion.img
                                src={selectedChoice(computerChoice)}
                                alt={computerChoice}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="w-50 h-50 border-0 border-yellow-400 rounded-xl p-2"
                              />
                            )}
                          </div>
                        </div>

                        {!isComputerThinking && result && (
                          <>  

                              {

                                  isEliminated ? (
                                     result === "win" ? (
                                      <p className="text-2xl font-bold mt-6 text-red-400">
                                          Player 2, sorry you're eliminated.
                                      </p>
                                    ): (
                                      <p className="text-2xl font-bold mt-6 text-red-400">
                                          Player 1, sorry you're eliminated.
                                      </p>
                                    )
                                  ):(
                                    result === "win" ? (
                                      <p className="text-2xl font-bold mt-6 text-green-400">
                                          Player 1, You win. <br/> Congratulations, You passed the 1st challenge.🎉
                                      </p>
                                    ):
                                    result === "draw" ? (
                                      <p className="text-2xl font-bold mt-6 text-green-400">
                                          It's a draw.  <br/>Congratulations, You both passed the 1st challenge.🎉
                                      </p>
                                    ):
                                    (
                                      <p className="text-2xl font-bold mt-6 text-green-400">
                                          Player 2, You win. <br/> Congratulations, You passed the 1st challenge.🎉
                                      </p>
                                    )
                                  )                                    
                              }
                              {
                                showResetButton && (
                                    <motion.button
                                        onClick={() => resetGame()}
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="cursor-pointer mt-4 px-8 py-3 text-lg rounded-xl bg-pink-500 hover:bg-pink-600 text-white font-bold shadow-lg shadow-pink-500/50"
                                        >
                                        Play Again
                                    </motion.button>
                                )
                              }
                           
                          </>
                       
                        )}
                    </div>
                    )}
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
          <Link to="/tounge-twister">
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
      <AnimatePresence>
        {isEliminated && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-red-400 "
            />
            {/* Blood splatter spreading */}
              <motion.img
                src={bloodImg}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1.8, opacity: 0.9 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-10 w-[400px]"
            />
          </>
        
        )}
        {isCelebrated && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-green-400 "
          />
        )}
      </AnimatePresence>

   




      {/* Footer */}
      <footer className="text-center py-6 border-t border-gray-800 text-gray-500 w-full relative z-10">
        © 2025 Squid Game for L10 Meeting created by JM :)
      </footer>
    </div>
  );
}
