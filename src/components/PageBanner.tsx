type PageBannerProps = {
  title: string;
  description: string;
  image: string;
};

const PageBanner = ({ title, description, image }: PageBannerProps) => (
  <section
    aria-labelledby="page-banner-title"
    className="relative isolate mt-16 flex h-[40vh] min-h-[260px] items-center justify-center overflow-hidden md:mt-20 md:h-[50vh]"
  >
    <img
      src={image}
      alt=""
      aria-hidden="true"
      className="absolute inset-0 -z-20 h-full w-full object-cover"
    />
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/55 to-black/45"
    />
    <div className="container mx-auto px-5 text-center animate-fade-in-up">
      <h1
        id="page-banner-title"
        className="mb-3 font-serif text-3xl font-bold text-white sm:text-4xl md:mb-4 md:text-6xl"
      >
        {title}
      </h1>
      <p className="text-base text-gold-light md:text-xl">{description}</p>
    </div>
  </section>
);

export default PageBanner;
