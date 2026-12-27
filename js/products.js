// Single product list for the website AND PayPal. Keep PRODUCTS as strict JSON.
const SIZES = ["XS","S","M","L","XL","2XL"];
const PRODUCTS = [
 {
  "image": "images/midnight-whiskers.svg",
  "description": "A relaxed-fit sleep style with a cat print. Sample description: add fabric, measurements and care details from your supplier.",
  "id": "midnight-whiskers",
  "name": "Midnight Whiskers Pajama Set",
  "pet": "cat",
  "type": "sleepwear",
  "price": 44,
  "sale": 36,
  "colors": [
   "Cocoa",
   "Blush"
  ],
  "category": "for-humans/sleepwear"
 },
 {
  "image": "images/nap-club.svg",
  "description": "A relaxed-fit sleep style with a cat print. Sample description: add fabric, measurements and care details from your supplier.",
  "id": "nap-club",
  "name": "Cat Nap Club Sleep Shirt",
  "pet": "cat",
  "type": "sleepwear",
  "price": 32,
  "sale": null,
  "colors": [
   "Ivory",
   "Blush"
  ],
  "category": "for-humans/sleepwear"
 },
 {
  "image": "images/purr-lounge.svg",
  "description": "A relaxed-fit lounge pant with a cat print. Sample description: add fabric, measurements and care details from your supplier.",
  "id": "purr-lounge",
  "name": "Purr Print Lounge Pants",
  "pet": "cat",
  "type": "lounge",
  "price": 34,
  "sale": 28,
  "colors": [
   "Oat",
   "Cocoa"
  ],
  "category": "for-humans/lounge-pants"
 },
 {
  "image": "images/calico-pants.svg",
  "description": "A relaxed-fit lounge pant with a cat print. Sample description: add fabric, measurements and care details from your supplier.",
  "id": "calico-pants",
  "name": "Calico Corner Wide Pants",
  "pet": "cat",
  "type": "lounge",
  "price": 36,
  "sale": null,
  "colors": [
   "Ivory",
   "Oat"
  ],
  "category": "for-humans/lounge-pants"
 },
 {
  "image": "images/good-dog.svg",
  "description": "A relaxed-fit sleep style with a dog print. Sample description: add fabric, measurements and care details from your supplier.",
  "id": "good-dog",
  "name": "Good Dog Pajama Set",
  "pet": "dog",
  "type": "sleepwear",
  "price": 44,
  "sale": null,
  "colors": [
   "Oat",
   "Cocoa"
  ],
  "category": "for-humans/sleepwear"
 },
 {
  "image": "images/puppy-dream.svg",
  "description": "A relaxed-fit sleep style with a dog print. Sample description: add fabric, measurements and care details from your supplier.",
  "id": "puppy-dream",
  "name": "Puppy Dream Nightgown",
  "pet": "dog",
  "type": "sleepwear",
  "price": 38,
  "sale": 30,
  "colors": [
   "Blush",
   "Ivory"
  ],
  "category": "for-humans/sleepwear"
 },
 {
  "image": "images/walkies-pants.svg",
  "description": "A relaxed-fit lounge pant with a dog print. Sample description: add fabric, measurements and care details from your supplier.",
  "id": "walkies-pants",
  "name": "Sunday Walkies Lounge Pants",
  "pet": "dog",
  "type": "lounge",
  "price": 34,
  "sale": null,
  "colors": [
   "Cocoa",
   "Oat"
  ],
  "category": "for-humans/lounge-pants"
 },
 {
  "image": "images/dachshund-pants.svg",
  "description": "A relaxed-fit lounge pant with a dog print. Sample description: add fabric, measurements and care details from your supplier.",
  "id": "dachshund-pants",
  "name": "Long Dog Lounge Pants",
  "pet": "dog",
  "type": "lounge",
  "price": 36,
  "sale": 29,
  "colors": [
   "Blush",
   "Oat"
  ],
  "category": "for-humans/lounge-pants"
 },
 {
  "image": "images/cat-embroidered-pajama-set-women.jpg",
  "description": "These black cat pajamas for women feature an embroidered kitty peeking out of the chest pocket, finished with pink piping and matching pink buttons. The long sleeve set has a lapel collar, a button front top and ankle length pants in soft ivory. The fabric is 95% polyester and 5% spandex, with a gentle stretch that feels comfortable for cozy nights and lazy mornings. It is a thoughtful gift for cat lovers and cat moms who like cute details without a loud print. Sizing runs small, so compare your measurements with the size guide before choosing.",
  "id": "cat-embroidered-pajama-set-women",
  "name": "Black Cat Embroidered Pajama Set for Women",
  "tags": [
   "cat",
   "embroidered",
   "pajamas",
   "sleepwear",
   "women"
  ],
  "models": [
   [
    "Funny Cat",
    "cat-embroidered-pajama-set-women"
   ],
   [
    "Love",
    "floral-heart-ruffle-pajama-set-women"
   ]
  ],
  "pet": "cat",
  "type": "sleepwear",
  "price": 27.45,
  "sale": null,
  "colors": [
   "Ivory"
  ],
  "sizes": [
   "M",
   "L",
   "XL",
   "2XL"
  ],
  "videos": [
   {
    "src": "videos/cat-embroidered-pajama-set-women-fabric-detail.mp4",
    "poster": "images/cat-embroidered-pajama-set-women-video-fabric.jpg"
   },
   {
    "src": "videos/cat-embroidered-pajama-set-women-try-on.mp4",
    "poster": "images/cat-embroidered-pajama-set-women-video-try-on.jpg"
   }
  ],
  "photos": [
   "images/cat-embroidered-pajama-set-women-detail.jpg"
  ],
  "sizeGuide": [
   [
    "M",
    "38.6",
    "18.9",
    "24.8",
    "19.3",
    "23.6",
    "38.6",
    "36.2"
   ],
   [
    "L",
    "40.2",
    "19.3",
    "25.6",
    "19.7",
    "24.4",
    "40.2",
    "37.0"
   ],
   [
    "XL",
    "41.7",
    "20.1",
    "26.4",
    "20.1",
    "25.2",
    "41.7",
    "37.8"
   ],
   [
    "2XL",
    "43.3",
    "20.5",
    "27.2",
    "20.5",
    "26.0",
    "43.3",
    "38.6"
   ]
  ],
  "category": "for-humans/sleepwear",
  "collection": "Everyday",
  "seoTitle": "Black Cat Pajamas for Women, Long Sleeve Set",
  "hook": "Meet the little black cat who lives in your pocket.",
  "metaDescription": "Black cat pajamas for women with an embroidered pocket kitty, pink piping and long pants. A cozy gift for cat lovers.",
  "alt": "Ivory pajama set with pink piping and an embroidered black cat on the pocket"
 },
 {
  "image": "images/floral-heart-ruffle-pajama-set-women.jpg",
  "description": "This floral ruffle pajama set for women brings a sweet, feminine touch to bedtime. The long sleeve ivory top has a button front, a floral heart patch and ruffle trim on the collar and cuffs, and the ankle length pants repeat the same ruffled floral edge. Made from 95% polyester and 5% spandex, it has a little stretch for comfortable sleeping and relaxed weekends at home. It is a lovely choice for a birthday, bridal weekend or holiday gift for someone who likes romantic sleepwear. Sizing runs small, so please check the size guide and consider ordering one or two sizes up.",
  "id": "floral-heart-ruffle-pajama-set-women",
  "name": "Floral Heart Ruffle Pajama Set for Women",
  "models": [
   [
    "Funny Cat",
    "cat-embroidered-pajama-set-women"
   ],
   [
    "Love",
    "floral-heart-ruffle-pajama-set-women"
   ]
  ],
  "pet": "",
  "type": "sleepwear",
  "hidden": true,
  "price": 27.45,
  "sale": null,
  "colors": [
   "Ivory"
  ],
  "sizes": [
   "M",
   "L",
   "XL",
   "2XL"
  ],
  "photos": [
   "images/floral-heart-ruffle-pajama-set-women-detail.jpg"
  ],
  "sizeGuide": [
   [
    "M",
    "38.6",
    "18.9",
    "24.8",
    "19.3",
    "23.6",
    "38.6",
    "36.2"
   ],
   [
    "L",
    "40.2",
    "19.3",
    "25.6",
    "19.7",
    "24.4",
    "40.2",
    "37.0"
   ],
   [
    "XL",
    "41.7",
    "20.1",
    "26.4",
    "20.1",
    "25.2",
    "41.7",
    "37.8"
   ],
   [
    "2XL",
    "43.3",
    "20.5",
    "27.2",
    "20.5",
    "26.0",
    "43.3",
    "38.6"
   ]
  ],
  "category": "for-humans/sleepwear",
  "collection": "Everyday",
  "seoTitle": "Floral Ruffle Pajama Set for Women, Long Sleeve",
  "hook": "Soft ruffles, tiny flowers and a heart right where it belongs.",
  "metaDescription": "Floral ruffle pajama set for women with a heart patch, long sleeves and ankle length pants in soft ivory.",
  "alt": "Woman wearing an ivory floral ruffle pajama set with a heart patch",
  "tags": [
   "floral",
   "ruffle",
   "pajamas",
   "sleepwear",
   "women"
  ]
 },
 {
  "image": "images/cute-shorts-dachshund-pajamas-for-women-01-white.jpg",
  "description": "This dachshund pajama set for women pairs a short sleeve, round neck top with matching shorts, covered in little wiener dogs in sweaters, tiny bows and the word “puppy.” The soft knit fabric, 95% polyester and 5% spandex, stretches with you, so it works for sleeping, slow weekends and lounging at home. It makes a cheerful summer pajama set, and an easy gift for dog moms and anyone who loves a sausage dog. Choose from four colors, and check the size guide before you order, because this style is sized differently from many US brands.",
  "id": "dachshund-polka-dot-short-pajama-set-women",
  "name": "Dachshund Pajama Set for Women, Short Sleeve Top & Shorts",
  "seoTitle": "Dachshund Pajama Set for Women with Shorts",
  "tags": [
   "dachshund",
   "dog",
   "print",
   "pajamas",
   "shorts",
   "sleepwear",
   "women"
  ],
  "pet": "dog",
  "type": "sleepwear",
  "price": 33.87,
  "sale": null,
  "colors": [
   "White",
   "Pink Cream",
   "Pink",
   "Dark Pink"
  ],
  "sizes": [
   "S",
   "M",
   "L",
   "XL"
  ],
  "colorImages": {
   "White": "images/cute-shorts-dachshund-pajamas-for-women-01-white.jpg",
   "Pink Cream": "images/cute-shorts-dachshund-pajamas-for-women-02-pink-cream.jpg",
   "Pink": "images/cute-shorts-dachshund-pajamas-for-women-03-pink.jpg",
   "Dark Pink": "images/cute-shorts-dachshund-pajamas-for-women-04-dark-pink.jpg"
  },
  "videos": [
   {
    "src": "videos/cute-shorts-dachshund-pajamas-for-women-video-01.mp4",
    "poster": "images/cute-shorts-dachshund-pajamas-for-women-video-01.jpg"
   }
  ],
  "photos": [
   "images/cute-shorts-dachshund-pajamas-for-women-02-pink-cream.jpg",
   "images/cute-shorts-dachshund-pajamas-for-women-03-pink.jpg",
   "images/cute-shorts-dachshund-pajamas-for-women-04-dark-pink.jpg"
  ],
  "guideHead": [
   "Size",
   "Bust",
   "Length"
  ],
  "guideNote": "Measurements in inches. Colors may look slightly different on screen.",
  "sizeGuide": [
   [
    "S (US 4)",
    "40.16",
    "22.05"
   ],
   [
    "M (US 6)",
    "41.73",
    "22.44"
   ],
   [
    "L (US 8)",
    "42.91",
    "22.83"
   ],
   [
    "XL (US 10)",
    "44.88",
    "23.23"
   ]
  ],
  "category": "for-humans/sleepwear",
  "collection": "Everyday",
  "hook": "For the proud dachshund mom who never wants to take her puppy print off.",
  "metaDescription": "Dachshund pajama set for women: short sleeve top and shorts in a playful wiener dog print. A sweet gift for dog moms.",
  "alt": "Woman wearing a short sleeve dachshund print pajama set with shorts"
 }
];
