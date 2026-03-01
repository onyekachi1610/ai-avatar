const fs = require('fs');
let code = fs.readFileSync('src/app/page.tsx', 'utf8');

// The chunk we want to replace
const target = `      // Listen for the incoming video stream
      peerConnection.addEventListener("track", (event) => {
        if (!event.track) return;

        // Sometimes the stream arrives wrapped differently depending on browser
        let targetStream = event.streams[0];
        if (!targetStream) {
          targetStream = new MediaStream([event.track]);
        }

        setStream(targetStream);
        if (videoRef.current) {
          videoRef.current.srcObject = targetStream;
        }
      });`;

const replacement = `      // Unify incoming audio/video tracks into a single stream to prevent overwriting
      const mediaStream = new MediaStream();
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }

      // Listen for the incoming video and audio tracks
      peerConnection.addEventListener("track", (event) => {
        if (event.track) {
          mediaStream.addTrack(event.track);
          // Auto-play the video element to ensure the stream renders immediately
          videoRef.current?.play().catch(e => console.error("Playback failed:", e));
        }
      });`;

// Using split/join to bypass \r\n vs \n issues
const normalizedCode = code.replace(/\r\n/g, '\n');
const normalizedTarget = target.replace(/\r\n/g, '\n');

if (normalizedCode.includes(normalizedTarget)) {
    const freshCode = normalizedCode.replace(normalizedTarget, replacement);
    fs.writeFileSync('src/app/page.tsx', freshCode);
    console.log("SUCCESS: Replaced the WebRTC track listener.");
} else {
    // Fallback: manually slice lines if exact match fails
    const lines = normalizedCode.split('\n');
    const startIdx = lines.findIndex(l => l.includes('// Listen for the incoming video stream'));
    if (startIdx !== -1) {
        let endIdx = -1;
        for (let i = startIdx + 1; i < lines.length; i++) {
            if (lines[i].includes('});')) {
                endIdx = i;
                break;
            }
        }
        if (endIdx !== -1) {
            lines.splice(startIdx, endIdx - startIdx + 1, replacement);
            fs.writeFileSync('src/app/page.tsx', lines.join('\n'));
            console.log("SUCCESS: Sliced and replaced the WebRTC track listener.");
        } else {
            console.log("ERROR: Could not find end of track listener.");
        }
    } else {
        console.log("ERROR: Could not find track listener block.");
    }
}
