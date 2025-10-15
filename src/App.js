import { useState } from "react";
import VideoPlayer from "./components/VideoPlayer";
import PersonalityForm from "./components/PersonalityForm";

function App() {
  const [step, setStep] = useState(0);
  const [trait, setTrait] = useState(null);

  const videos = {
    intro: "/videos/intro.mp4",
    comedy1: "/videos/comedy_scene.mp4",
    horror1: "/videos/horror_scene.mp4",
    comedyEnd: "/videos/ending_comedy.mp4",
    horrorEnd: "/videos/ending_horror.mp4",
  };

  const handleFormSubmit = (result) => {
    setTrait(result);
    setStep((s) => s + 1);
  };

  const getVideo = () => {
    if (step === 2 && trait === "COMEDY") return videos.comedy1;
    if (step === 2 && trait === "HORROR") return videos.horror1;
    if (step === 4 && trait === "COMEDY") return videos.comedyEnd;
    if (step === 4 && trait === "HORROR") return videos.horrorEnd;
    return videos.intro;
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-black text-white">
      {step === 0 && (
        <VideoPlayer
          src={videos.intro}
          onEnd={() => setStep(1)}
        />
      )}

      {step === 1 && <PersonalityForm onSubmit={handleFormSubmit} />}

      {step === 2 && (
        <VideoPlayer
          src={getVideo()}
          onEnd={() => setStep(3)}
        />
      )}

      {step === 3 && <PersonalityForm onSubmit={handleFormSubmit} />}

      {step === 4 && <VideoPlayer src={getVideo()} />}
    </div>
  );
}

export default App;