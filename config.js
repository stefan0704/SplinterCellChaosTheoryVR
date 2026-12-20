// The only file to edit when there is new video.
//
// trailer: the YouTube link, to play it inside the page. Empty: the button opens YouTube.
//          Example: trailer: "https://www.youtube.com/watch?v=XXXXXXXXXXX",
//
// clips:   put a short, muted .mp4 in the "clips" folder and write its name here.
//          Example: lean: "clips/lean.mp4",
//          An empty "" keeps the illustration.
window.SITE = {
  trailer: "https://youtu.be/EhYKCkojESA",
  // Optional: a different video for the Spanish page. Empty uses the same one.
  trailerEs: "",
  clips: {
    lean: "",
    throw: "",
    screen: "",
    aim: "",
    sneak: "",
    climb: ""
  }
};
