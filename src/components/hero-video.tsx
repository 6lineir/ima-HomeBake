'use client';

export function HeroVideo() {
  return (
    <video
      autoPlay
      loop
      muted
      playsInline
      className="absolute z-0 w-auto min-w-full min-h-full max-w-none object-cover"
    >
      <source src="https://firebasestorage.googleapis.com/v0/b/firebase-studio-demos.appspot.com/o/side-view-confectioner-decorates-cake-with-creamy-white-relish-spoon.mp4?alt=media&token=c1e13813-ef07-4b13-a4c3-b788af94488b" type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  );
}
