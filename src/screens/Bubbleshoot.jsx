import { Heading1 } from "lucide-react";
import React, { useEffect, useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../components/ui/alert-dialog";
import { AlertDialogDescription } from "@radix-ui/react-alert-dialog";

const Bubbleshoot = () => {
  const [gameover, setgameover] = useState(false);

  const [randomBubbles, setRandomBubbles] = useState();
  console.log(randomBubbles);

  const generateBubble = () => {
    const arr = [];
    for (let i = 1; i < 200; i++) {
      const random = Math.floor(Math.random() * 10);
      arr.push(random);
    }
    setRandomBubbles(arr);
  };
  const [hit, sethit] = useState();
  const generateHit = () => {
    let randomhit = Math.floor(Math.random() * 10);
    sethit(randomhit);
  };
  const [score, setscore] = useState(0);

  const generateScore = () => {
    setscore((prev) => prev + 1);
  };
  const [time, settime] = useState(30);

  const settimer = () => {
    let intervalId = setInterval(() => {
      settime((prev) => {
        if (prev > 0) {
          return prev - 1;
        } else {
          clearInterval(intervalId);
          setgameover(true);
          return 0;
        }
      });
    }, 1000);
  };

  useEffect(() => {
    settimer();
  }, []);
  useEffect(() => {
    generateHit();
  }, []);
  useEffect(() => {
    generateBubble();
  }, []);

  const handleIncreaseScore = (item) => {
    if (hit == item) {
      setscore(score + 1);
      generateBubble();
      generateHit();
    }
  };

  return (
    <div className="h-screen w-full  bg-green-500 flex flex-col items-center justify-center">
      {gameover &&  (
        <>
          <div className=" h-screen w-full  bg-black/70 fixed z-10 inset-0"></div>
          <div className="font-erode  font-semibold text-[20px] text-center p-5 gap-5 flex flex-col items-center absolute w-[300px] bg-white rounded-md z-20">
            <div className="">

            <h1 className="italic">GAME OVER</h1>
            <h1 className="italic">SCORE:{score}</h1>
            </div>
            <button
              onClick={() => {
                generateHit();
                generateBubble();
                setscore(0);
                settime(30);
                settimer();
                setgameover(false);
              }}
              class=" bg-blue-500 font-mono hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md"
            >
              Play Again
            </button>
          </div>
        </>
      ) }

      <div className="h-3/4 w-3/4  bg-white  rounded-md overflow-hidden ">
        <div className="h-20 bg-green-700 flex justify-between pl-52 pr-52 items-center">
          <div className="flex gap-3">
            <div className="font-erode font-semibold text-white text-xl">
              Hit
            </div>

            <div className="h-15 w-8 rounded-sm bg-white text-center">
              {hit}
            </div>
          </div>
          <div className="flex gap-3">
            <div className="font-erode font-semibold text-white text-xl">
              Timer
            </div>
            <div className="h-15 w-8 rounded-sm bg-white text-center">
              {time}
            </div>
          </div>
          <div className="flex gap-3">
            <div className="font-erode font-semibold text-white text-xl ">
              Score
            </div>
            <div className="h-15 w-8 rounded-sm bg-white text-center ">
              {score}
            </div>
          </div>
        </div>
        <div className="h-full w-full p-4 flex flex-wrap gap-2">
          {randomBubbles?.map((item, index) => (
            <button
              onClick={() => handleIncreaseScore(item)}
              className="h-10 w-10 rounded-full bg-green-700 flex flex-col justify-center items-center text-white"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Bubbleshoot;
