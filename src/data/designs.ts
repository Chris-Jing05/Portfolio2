import type { DesignAsset } from "@/types";

/* -------------------------------------------------------------------------- */
/*  GRAPHIC DESIGN GALLERY ("Design in Detail")                                */
/*  🖼 Put images in /public/images/designs/ and set `src`. Keep `ratio`       */
/*     matching the image (width/height) so the masonry layout stays tidy.    */
/* -------------------------------------------------------------------------- */

export const designs: DesignAsset[] = [
  { id: "launch-poster", title: "[Product Launch Poster]", type: "Poster", description: "[Placeholder] Launch poster for a product drop.", src: null, ratio: "3/4", tone: "dark" },
  { id: "ig-carousel", title: "[Instagram Carousel]", type: "Carousel", description: "[Placeholder] Educational 6-slide carousel.", src: null, ratio: "4/5", tone: "light" },
  { id: "promo-ad", title: "[Promotional Advertisement]", type: "Advertisement", description: "[Placeholder] Paid social ad variant.", src: null, ratio: "1/1", tone: "accent" },
  { id: "event-poster", title: "[Event Poster]", type: "Poster", description: "[Placeholder] Poster for a community event.", src: null, ratio: "2/3", tone: "stone" },
  { id: "ig-story", title: "[Instagram Story]", type: "Story", description: "[Placeholder] Story sequence with interactive stickers.", src: null, ratio: "9/16", tone: "dark" },
  { id: "brand-identity", title: "[Brand Identity System]", type: "Identity", description: "[Placeholder] Logo, colour and type system.", src: null, ratio: "4/3", tone: "light" },
  { id: "email-design", title: "[Email Marketing Design]", type: "Email", description: "[Placeholder] Launch email layout.", src: null, ratio: "3/5", tone: "stone" },
  { id: "landing-page", title: "[Landing Page Design]", type: "Web", description: "[Placeholder] Landing page hero and sections.", src: null, ratio: "16/10", tone: "accent" },
  { id: "type-experiment", title: "[Typography Experiment]", type: "Typography", description: "[Placeholder] Expressive type study.", src: null, ratio: "1/1", tone: "dark" },
];
