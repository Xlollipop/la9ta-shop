interface HeroProps {
  onShopNow: () => void;
}

export default function Hero({ onShopNow }: HeroProps) {
  return (
    <section className="relative h-screen flex items-center justify-center">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/5709661/pexels-photo-5709661.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      >
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="relative z-10 text-center text-white px-6">
        <h1 className="text-6xl md:text-8xl font-bold tracking-wider mb-6">
          LA9TA
        </h1>
        <p className="text-xl md:text-2xl tracking-widest mb-12 font-light">
          Handmade. Unique. Yours.
        </p>
        <button
          onClick={onShopNow}
          className="bg-white text-neutral-900 px-8 py-4 text-sm tracking-wider font-medium hover:bg-neutral-100 transition-all transform hover:scale-105"
        >
          EXPLORE COLLECTION
        </button>
      </div>
    </section>
  );
}
