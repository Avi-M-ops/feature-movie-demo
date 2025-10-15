import React from "react";
import ReactPlayer from "react-player";

export default function VideoPlayer({ src, onEnd }) {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <ReactPlayer
        url={src}
        playing
        controls={false}
        width="80%"
        height="80%"
        onEnded={onEnd}
      />
    </div>
  );
}