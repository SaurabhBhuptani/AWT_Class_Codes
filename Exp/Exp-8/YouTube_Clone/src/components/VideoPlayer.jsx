import React from "react";

function VideoPlayer({ video }) {
  if (!video) return null;

  return (
    <section className="player-card">
      <div className="iframe-wrapper">
        <iframe
          src={video.embedUrl}
          title={video.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>

      <div className="player-info">
        <h2>{video.title}</h2>
        <div className="player-subinfo">
          <span>{video.channel}</span>
          <span>{video.views}</span>
          <span>{video.time}</span>
        </div>
        <p className="player-description">
          This is a YouTube-style frontend built with ReactJS. The video is
          loaded using an iframe embed, just like a simple video player clone.
        </p>
      </div>
    </section>
  );
}

export default VideoPlayer;