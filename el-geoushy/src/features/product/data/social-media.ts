import type { Localized } from "@/types/site";

export interface SocialImage {
  src: string;
  width: number;
  height: number;
  alt: Localized;
}

/**
 * Images published on the brand's Facebook page (facebook.com/CETRiS1.ElGioushy),
 * collected on 2026-12-28 and cropped only. Posts that carry unconfirmed product
 * claims are left out on purpose.
 */
export const heroImage: SocialImage = {
  src: "/assets/social/three-bottles.webp",
  width: 896,
  height: 1120,
  alt: {
    ar: "ثلاث عبوات نيو سيترس بنفسجي وأخضر وبرتقالي",
    en: "Three NEW CETRiS bottles in purple, green and orange",
  },
};

export const offerImage: SocialImage = {
  src: "/assets/social/offer-two-bottles.webp",
  width: 1024,
  height: 1024,
  alt: {
    ar: "إعلان عرض عبوتين نيو سيترس بـ100 جنيه بالإضافة إلى مصاريف الشحن",
    en: "Offer post: two NEW CETRiS bottles for EGP 100 plus shipping",
  },
};

export const galleryImages: SocialImage[] = [
  {
    src: "/assets/social/orange-citrus.webp",
    width: 732,
    height: 915,
    alt: {
      ar: "عبوة نيو سيترس البرتقالية وحولها ثمار برتقال",
      en: "Orange NEW CETRiS bottle surrounded by oranges",
    },
  },
  {
    src: "/assets/social/guests-coming.webp",
    width: 832,
    height: 1040,
    alt: {
      ar: "سيدة تمسك عبوة نيو سيترس قبل وصول الضيوف",
      en: "A woman holding a NEW CETRiS bottle as guests arrive",
    },
  },
  {
    src: "/assets/social/white-daisies.webp",
    width: 732,
    height: 915,
    alt: {
      ar: "عبوة نيو سيترس البيضاء وحولها زهور",
      en: "White NEW CETRiS bottle surrounded by daisies",
    },
  },
];
