export default function BackgroundVideo() {
  return (
    <video
      autoPlay
      muted
      loop
      playsInline
      className="fixed inset-0 w-full h-full object-cover -z-20"
    >
      <source src="/bg-video.mp4" type="video/mp4" />
    </video>
  );
}
