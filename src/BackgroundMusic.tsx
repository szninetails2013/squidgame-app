import { useEffect, useRef } from "react";
import squidGameSound from "./assets/squid-game-sound.mp3";

const BackgroundMusic = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(squidGameSound);
    audio.volume = 0.05;
    audio.loop = true;
    if(audioRef){        
        audioRef.current = audio;
    }

    const playAudio = () => {
      audio.play().catch((err) => {
        console.warn("Autoplay blocked:", err);
      });
    };

    document.body.addEventListener("click", playAudio, { once: true });

    return () => {
      document.body.removeEventListener("click", playAudio);
      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

  return null; // No UI needed
};

export default BackgroundMusic;