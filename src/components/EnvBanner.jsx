export default function EnvBanner() {
  const bannerText = import.meta.env.VITE_ENV_BANNER?.trim();

  if (!bannerText) {
    return null;
  }

  return (
    <div
      role="status"
      className="bg-orange-600 px-4 py-2 text-center text-xs font-bold uppercase tracking-widest text-white shadow-sm sm:text-sm"
    >
      {bannerText}
    </div>
  );
}
