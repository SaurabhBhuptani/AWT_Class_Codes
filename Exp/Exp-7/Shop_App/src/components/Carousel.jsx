import { useState } from "react";
import { images } from "../data/images";

export default function Carousel() {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex(index === 0 ? images.length - 1 : index - 1);

  const next = () =>
    setIndex(index === images.length - 1 ? 0 : index + 1);

  return (
    <section>
      <h2>Image Carousel</h2>
      <div className="card" style={{ textAlign: "center" }}>
        <img
          src={images[index]}
          alt=""
          style={{
            width: "100%",
            borderRadius: "12px",
            marginBottom: "10px"
          }}
        />
        <button onClick={prev}>Prev</button>
        <button onClick={next}>Next</button>
      </div>
    </section>
  );
}