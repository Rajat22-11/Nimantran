/** Public base URL of the deployed site. Set NEXT_PUBLIC_SITE_URL in the host's settings once the domain is final. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://nimantran-studio.onrender.com").replace(/\/$/, "");
export const STUDIO = {
  name: "Nimantran Studio",
  tagline: "Your wedding invite, but a movie",
  instagram: "https://www.instagram.com/nimantran.studio18/",
  instagramHandle: "@nimantran.studio18",
};
