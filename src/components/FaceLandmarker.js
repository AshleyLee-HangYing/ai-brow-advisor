import { FaceLandmarker, FilesetResolver } from "@mediapipe/tasks-vision";

// Store the initialization promise
let faceLandmarkerPromise = null;

// Initialize MediaPipe only once
async function createFaceLandmarker() {
  const vision = await FilesetResolver.forVisionTasks("/wasm");

  const faceLandmarker = await FaceLandmarker.createFromOptions(vision, {
    baseOptions: {
      modelAssetPath: "/face_landmarker.task",
    },
    runningMode: "IMAGE",
    numFaces: 2,
  });

  return faceLandmarker;
}

// Reuse the initialized model
function getFaceLandmarker() {
  if (!faceLandmarkerPromise) {
    faceLandmarkerPromise = createFaceLandmarker().catch((error) => {
      faceLandmarkerPromise = null;
      throw error;
    });
  }

  return faceLandmarkerPromise;
}

// Detect facial landmarks
export async function detectFace(imageElement) {
  const faceLandmarker = await getFaceLandmarker();

  const results = faceLandmarker.detect(imageElement);

  return results.faceLandmarks ?? [];
}
