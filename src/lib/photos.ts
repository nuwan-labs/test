// Representative model photos from Wikimedia Commons (free licences), cropped to 16:9 and re-encoded as WebP.
// They show the model, not the actual stock unit. Production listings use the dealership's own photos.
export type PhotoCredit = { file: string; author: string; license: string; licenseUrl: string | null; source: string };

export const photoCredits: Record<string, PhotoCredit> = {
  "v-1001": {
    "file": "Toyota AQUA S\"Rirvie\" (DAA-NHP10-VWMVE) front.jpg",
    "author": "Tokumeigakarinoaoshima",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Toyota_AQUA_S%22Rirvie%22_(DAA-NHP10-VWMVE)_front.jpg"
  },
  "v-1002": {
    "file": "Suzuki Wagon R Stingray MH23S.jpg",
    "author": "TTTNIS",
    "license": "CC0",
    "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "source": "https://commons.wikimedia.org/wiki/File:Suzuki_Wagon_R_Stingray_MH23S.jpg"
  },
  "v-1003": {
    "file": "Honda HR-V Hybrid DSC 7131.jpg",
    "author": "Alexander Migl",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Honda_HR-V_Hybrid_DSC_7131.jpg"
  },
  "v-1004": {
    "file": "2018 Nissan Leaf Tekna Front.jpg",
    "author": "Vauxford",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:2018_Nissan_Leaf_Tekna_Front.jpg"
  },
  "v-1005": {
    "file": "2018 Perodua Axia base front.jpg",
    "author": "LuvsMG481",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:2018_Perodua_Axia_base_front.jpg"
  },
  "v-1006": {
    "file": "TOYOTA PREMIO T260 20160704 01.jpeg",
    "author": "CEFICEFI",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:TOYOTA_PREMIO_T260_20160704_01.jpeg"
  },
  "v-2001": {
    "file": "Bajaj auto-rickshaw in Sri Lanka.jpg",
    "author": "calflier001, cropped by uploader Mr.choppers",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Bajaj_auto-rickshaw_in_Sri_Lanka.jpg"
  },
  "v-2002": {
    "file": "TVS tuktuk in Chennai.jpg",
    "author": "shankar s. from sharjah, united arab emirates, cropped and rotated by uploader Mr.choppers",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:TVS_tuktuk_in_Chennai.jpg"
  },
  "v-2003": {
    "file": "Bajaj Maxima C.jpg",
    "author": "Oleg Yunakov",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Bajaj_Maxima_C.jpg"
  },
  "v-2004": {
    "file": "Tuk-Tuk Sri Lanka.jpg",
    "author": "Bernard Gagnon",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Tuk-Tuk_Sri_Lanka.jpg"
  },
  "v-3001": {
    "file": "Honda Dio.jpg",
    "author": "TTTNIS",
    "license": "Public domain",
    "licenseUrl": null,
    "source": "https://commons.wikimedia.org/wiki/File:Honda_Dio.jpg"
  },
  "v-3002": {
    "file": "Red Bajaj Pulsar outside hotel in Goa.jpg",
    "author": "Subhash Chandra from Bangalore, India",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Red_Bajaj_Pulsar_outside_hotel_in_Goa.jpg"
  },
  "v-3003": {
    "file": "Yamaha FZS.jpg",
    "author": "Ganesh Mohan T",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Yamaha_FZS.jpg"
  },
  "v-3004": {
    "file": "Apache RTR 160 4V.jpg",
    "author": "Ganesh Mohan T",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Apache_RTR_160_4V.jpg"
  },
  "v-3005": {
    "file": "Hero Honda Pleasure (side view).jpg",
    "author": "David Brossard; cropped by Physikusin",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Hero_Honda_Pleasure_(side_view).jpg"
  },
  "v-3006": {
    "file": "Honda Shine.JPG",
    "author": "Perumalnadar",
    "license": "CC0",
    "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "source": "https://commons.wikimedia.org/wiki/File:Honda_Shine.JPG"
  }
};

export const photoSrc = (id: string) => (photoCredits[id] ? `/photos/${id}.webp` : null);
