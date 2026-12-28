import BrowStudio from "./BrowStudio";
import { useRef, useState } from "react";
import { detectFace } from "./FaceLandmarker";
import { getFaceMeasurements } from "./FaceAnalysis";
import { styles, matches, guide } from "./styles";

function Overlay({ result, name, mode }) {
  const { points, w, h } = result;
  return (
    <svg className="overlay" viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      {mode === "Points" &&
        points.map(({ x, y }, i) => (
          <circle key={i} cx={x * w} cy={y * h} r={w / 390} fill="#acf8de" />
        ))}
      {mode === "Guide" &&
        [
          [107, 70],
          [336, 300],
        ].map(([start, end]) => {
          const a = points[start],
            b = points[end];
          const dx = (b.x - a.x) * w,
            dy = (b.y - a.y) * h;
          const scale = Math.hypot(dx, dy) / 100;
          const sign = Math.sign(dx);
          const angle = (Math.atan2(dy * sign, Math.abs(dx)) * 180) / Math.PI;
          return (
            <g
              key={start}
              transform={`translate(${a.x * w} ${a.y * h}) rotate(${angle}) scale(${scale * sign} ${scale})`}
            >
              <path
                d={guide(name)}
                stroke="#421b24"
                strokeWidth="7"
                fill="none"
              />
              <path
                d={guide(name)}
                stroke="#ffdec2"
                strokeWidth="4"
                fill="none"
              />
            </g>
          );
        })}
    </svg>
  );
}

export default function ImageUploader() {
  const input = useRef(null),
    sequence = useRef(0);
  const [photo, setPhoto] = useState("");
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState("");
  const [name, choose] = useState("Soft arch");
  const [mode, setMode] = useState("Guide");
  function clear() {
    sequence.current++;
    setPhoto("");
    setResult(null);
    setMessage("");
    setMode("Guide");
  }
  async function load(file) {
    if (!file) return;
    clear();
    const id = sequence.current;
    if (
      !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
      file.size > 12 * 1024 ** 2
    )
      return setMessage("Choose a JPG, PNG or WebP file up to 12 MB.");
    setMessage("Opening photo…");
    const url = URL.createObjectURL(file);
    const img = new Image();
    try {
      img.src = url;
      await img.decode();
      if (id !== sequence.current) return;
      const factor = Math.min(1, 1600 / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      const w = (canvas.width = Math.max(1, Math.round(img.width * factor)));
      const h = (canvas.height = Math.max(1, Math.round(img.height * factor)));
      canvas.getContext("2d").drawImage(img, 0, 0, w, h);
      setPhoto(canvas.toDataURL("image/png"));
      setMessage("Mapping your features…");
      const faces = await detectFace(canvas);
      if (id !== sequence.current) return;
      if (faces.length !== 1)
        return setMessage(
          faces.length
            ? "Choose a photo with just one person."
            : "No face found. Try a brighter, front-facing portrait.",
        );
      const points = faces[0];
      const measurements = getFaceMeasurements(points, w, h);
      choose(matches[measurements.faceShape][0]);
      setResult({ points, w, h, ...measurements });
      setMessage("");
    } catch {
      if (id === sequence.current)
        setMessage(
          img.naturalWidth
            ? "Analysis failed. Refresh the page and try again."
            : "Could not open this photo. Try another JPG or PNG.",
        );
    } finally {
      URL.revokeObjectURL(url);
    }
  }
  const match = result && matches[result.faceShape];
  return (
    <>
      <header>
        <strong>AI Brow Advisor</strong>
        <small>Processed on this device</small>
      </header>
      <main>
        <section
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            load(e.dataTransfer.files[0]);
          }}
        >
          {photo ? (
            <div className="frame">
              <img src={photo} alt="Selected portrait" />
              {result && <Overlay {...{ result, name, mode }} />}
            </div>
          ) : (
            <BrowStudio />
          )}
          {result && (
            <nav>
              {["Original", "Guide", "Points"].map((m) => (
                <button
                  key={m}
                  aria-pressed={mode === m}
                  onClick={() => setMode(m)}
                >
                  {m}
                </button>
              ))}
            </nav>
          )}
        </section>
        <article>
          {result ? (
            <>
              <label>{result.faceShape} · estimated face shape</label>
              <h1>{name}</h1>
              <p>
                {name === match[0]
                  ? match[1]
                  : "Compare this look with your suggested style, " +
                    match[0].toLowerCase() +
                    "."}
              </p>
              <div className="choices">
                {Object.keys(styles).map((s) => (
                  <button
                    key={s}
                    aria-pressed={name === s}
                    onClick={() => {
                      choose(s);
                      setMode("Guide");
                    }}
                  >
                    <svg viewBox="-6 -38 112 49">
                      <path
                        d={guide(s)}
                        stroke="currentColor"
                        strokeWidth="7"
                        fill="none"
                        strokeLinecap="round"
                      />
                    </svg>
                    {s}
                    {match[0] === s ? " ★" : ""}
                  </button>
                ))}
              </div>
              <p>{styles[name][1]}</p>
              <details>
                <summary>How was this suggested?</summary>
                <p>
                  MediaPipe locates facial points. Simple rules compare
                  proportions against cheek width. Pose and lighting can change
                  the estimate. The guide is a styling sketch.
                </p>
                Length {result.lengthToWidthRatio.toFixed(2)} · Forehead{" "}
                {result.foreheadToCheekRatio.toFixed(2)} · Jaw{" "}
                {result.jawToCheekRatio.toFixed(2)}
                <p>Chin estimate · {result.chinShape}</p>
              </details>
            </>
          ) : (
            <>
              <label>Personal brow studio</label>
              <h1>
                Find your
                <br />
                <em>natural arch.</em>
              </h1>
              <p>
                Preview four brow shapes on your own photo and get styling tips
                based on your facial proportions.
              </p>
              <p>Face the camera in even light, with both brows visible.</p>
            </>
          )}
          <div role="status">{message}</div>
          <input
            hidden
            type="file"
            ref={input}
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => {
              load(e.target.files[0]);
              e.target.value = "";
            }}
          />
          <button className="primary" onClick={() => input.current.click()}>
            {photo ? "Change photo" : "Choose a photo"} ↑
          </button>
          {photo ? (
            <button onClick={clear}>Remove</button>
          ) : (
            <small>
              or drop an image on the illustration · JPG, PNG, WebP up to 12 MB
            </small>
          )}
        </article>
      </main>
    </>
  );
}
