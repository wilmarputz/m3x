export default function HeroSection() {
  return (
    <section className="relative h-screen bg-secondary overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="object-cover w-full h-full"
          style={{ 
            position: 'absolute',
            top: 0,
            left: 0,
            pointerEvents: 'none'
          }}
        >
          <source src="/videos/heroVideo.mp4" type="video/mp4" />
        </video>
        {/* Overlay para opacidade */}
        <div className="absolute inset-0 bg-black/30"></div>
      </div>
      <div className="container mx-auto px-4 flex flex-col items-center relative z-10">
      </div>
    </section>
  );
}
