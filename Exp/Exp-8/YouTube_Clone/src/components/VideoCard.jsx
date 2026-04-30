import React from "react";

function VideoCard({ video, onSelect }) {
  return (
    <div className="video-card" onClick={() => onSelect(video)}>
      <img className="thumbnail" src={video.thumbnail} alt={video.title} />
      <div className="video-meta">
        <h3 className="video-title">{video.title}</h3>
        <p className="video-channel">{video.channel}</p>
        <p className="video-stats">
          {video.views} • {video.time}
        </p>
      </div>
    </div>
  );
}

export default VideoCard;