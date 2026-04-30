import React, { useMemo, useState } from "react";
import videos from "./data/videos";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import VideoCard from "./components/VideoCard";
import VideoPlayer from "./components/VideoPlayer";

function App() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedVideo, setSelectedVideo] = useState(videos[0]);

  const categories = useMemo(() => {
    return [...new Set(videos.map((video) => video.category))];
  }, []);

  const filteredVideos = useMemo(() => {
    return videos.filter((video) => {
      const matchesSearch =
        video.title.toLowerCase().includes(search.toLowerCase()) ||
        video.channel.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "All" || video.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <div className="app-shell">
      <Header search={search} setSearch={setSearch} />

      <div className="main-layout">
        <Sidebar
          categories={categories}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />

        <main className="content-area">
          <div className="page-title-row">
            <h1 className="page-title">Recommended</h1>
            <p className="page-subtitle">A YouTube-style React video player UI</p>
          </div>

          <VideoPlayer video={selectedVideo} />

          <section className="video-grid-section">
            <div className="section-header">
              <h2>More Videos</h2>
              <span>{filteredVideos.length} videos</span>
            </div>

            <div className="video-grid">
              {filteredVideos.map((video) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  onSelect={setSelectedVideo}
                />
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;