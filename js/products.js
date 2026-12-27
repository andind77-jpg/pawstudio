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
 },
 {
  "id": "dachshund-short-sleeve-pajamas-for-women",
  "name": "Dachshund Short Sleeve Pajamas for Women",
  "seoTitle": "Dachshund Short Sleeve Pajamas for Women",
  "metaDescription": "Dachshund Short Sleeve Pajamas for Women with two sets, cartoon. A sweet gift for dog moms. Shop yours.\nLabrador, Husky, Yorkie, Cihuahua, Pug, sleepwear",
  "hook": "POV: your dachshund isn’t the only cute one on the couch.",
  "description": "Meet your new dachshund short sleeve pajamas for women. You get short sleeves, a round neck and matching shorts. Look closely and you’ll find two sets, cartoon. The fabric is 95% cotton 5% spandex. Pull it on for bed, for slow Sunday mornings, or for a night on the couch with your favorite show. Looking for a gift for dog moms? This one works for birthdays and holidays, and it’s easy to wrap. It works as everyday women’s loungewear too, so it won’t sit in a drawer waiting for a special night. Before you order, grab a tape measure and check the size guide. Sizes can run differently from US brands.\nAvailable on Others Motif are : Labrador, Yorkie, Husky, Cihuahua, Pug's Mama",
  "alt": "Woman wearing dachshund short sleeve pajamas",
  "tags": [
   "dachshund",
   "dog",
   "pajamas",
   "sleepwear",
   "women",
   "Labrador",
   "Yorkie",
   "Husky",
   "Cihuahua",
   "Pug"
  ],
  "pet": "dog",
  "type": "sleepwear",
  "category": "for-humans/sleepwear",
  "collection": "Everyday",
  "price": 33,
  "sale": null,
  "colors": [
   "Black Labrador Set",
   "Yorkie Set",
   "Husky Set",
   "Yellow Labrador Set",
   "Chocolate Lab Set",
   "Chihuahua Set",
   "Pug Set",
   "Xmas Dachshund Set"
  ],
  "sizes": [
   "S",
   "M",
   "L",
   "XL",
   "XXL"
  ],
  "image": "images/dachshund-short-sleeve-pajamas-for-women-01.jpg",
  "photos": [
   "images/dachshund-short-sleeve-pajamas-for-women-02.jpg",
   "images/dachshund-short-sleeve-pajamas-for-women-03.jpg",
   "images/dachshund-short-sleeve-pajamas-for-women-04.jpg",
   "images/dachshund-short-sleeve-pajamas-for-women-05.jpg",
   "images/dachshund-short-sleeve-pajamas-for-women-06.jpg",
   "images/dachshund-short-sleeve-pajamas-for-women-07.jpg",
   "images/dachshund-short-sleeve-pajamas-for-women-08.jpg",
   "images/dachshund-short-sleeve-pajamas-for-women-09.jpg",
   "images/dachshund-short-sleeve-pajamas-for-women-10.jpg",
   "images/dachshund-short-sleeve-pajamas-for-women-11.jpg"
  ],
  "colorImages": {
   "Black Labrador Set": "images/dachshund-short-sleeve-pajamas-for-women-01.jpg",
   "Yorkie Set": "images/dachshund-short-sleeve-pajamas-for-women-04.jpg",
   "Husky Set": "images/dachshund-short-sleeve-pajamas-for-women-05.jpg",
   "Yellow Labrador Set": "images/dachshund-short-sleeve-pajamas-for-women-06.jpg",
   "Chocolate Lab Set": "images/dachshund-short-sleeve-pajamas-for-women-07.jpg",
   "Chihuahua Set": "images/dachshund-short-sleeve-pajamas-for-women-08.jpg",
   "Pug Set": "images/dachshund-short-sleeve-pajamas-for-women-09.jpg",
   "Xmas Dachshund Set": "images/dachshund-short-sleeve-pajamas-for-women-10.jpg"
  },
  "guideHead": [
   "Size",
   "Chest Width",
   "Waist Width",
   "Waist Relaxed",
   "Hip Width",
   "Length",
   "Pant Length"
  ],
  "sizeGuide": [
   [
    "S",
    "40.16",
    "29.53",
    "33.46",
    "40.16",
    "19.29",
    "11.02"
   ],
   [
    "M",
    "42.13",
    "31.10",
    "35.04",
    "42.13",
    "19.69",
    "11.42"
   ],
   [
    "L",
    "44.09",
    "33.07",
    "37.01",
    "44.09",
    "20.08",
    "11.81"
   ],
   [
    "XL",
    "46.06",
    "35.83",
    "39.76",
    "46.85",
    "20.47",
    "12.20"
   ],
   [
    "XXL",
    "48.03",
    "38.98",
    "42.91",
    "50.00",
    "20.87",
    "12.60"
   ]
  ]
 },
 {
  "id": "dachshund-print-t-shirt-for-women",
  "name": "Dachshund Print T Shirt for Women",
  "seoTitle": "Dachshund Print T Shirt for Women",
  "metaDescription": "Dachshund Print T Shirt for Women with cartoon, flower, whimsical, animation. A sweet gift for dog moms. Shop yours.",
  "hook": "POV: your dachshund isn’t the only cute one on the couch.",
  "description": "Meet your new dachshund print t shirt for women. You get long sleeves and a o-neck. Look closely and you’ll find cartoon, flower, whimsical, animation. The fabric is polyester. Pull it on for bed, for slow Sunday mornings, or for a night on the couch with your favorite show. Looking for a gift for dog moms? This one works for birthdays and holidays, and it’s easy to wrap. It works as everyday women’s loungewear too, so it won’t sit in a drawer waiting for a special night. Before you order, grab a tape measure and check the size guide. Sizes can run differently from US brands.",
  "alt": "Woman wearing dachshund print t shirt",
  "tags": [
   "dachshund",
   "dog",
   "pajamas",
   "sleepwear",
   "women",
   "tshirt",
   "dog lovers",
   "cartoon",
   "dog mama tshirt"
  ],
  "pet": "dog",
  "type": "sleepwear",
  "category": "for-humans/sleepwear",
  "collection": "Everyday",
  "price": 20.78,
  "sale": null,
  "colors": [
   "60936",
   "60927",
   "91962",
   "60935",
   "60934",
   "60933",
   "60932",
   "60931",
   "60930",
   "60929",
   "60928",
   "60926",
   "60925"
  ],
  "sizes": [
   "S",
   "M",
   "L",
   "XL",
   "XXL"
  ],
  "image": "images/dachshund-print-t-shirt-for-women-01.jpg",
  "photos": [
   "images/dachshund-print-t-shirt-for-women-02.jpg",
   "images/dachshund-print-t-shirt-for-women-03.jpg",
   "images/dachshund-print-t-shirt-for-women-04.jpg",
   "images/dachshund-print-t-shirt-for-women-05.jpg",
   "images/dachshund-print-t-shirt-for-women-06.jpg",
   "images/dachshund-print-t-shirt-for-women-07.jpg",
   "images/dachshund-print-t-shirt-for-women-08.jpg",
   "images/dachshund-print-t-shirt-for-women-09.jpg",
   "images/dachshund-print-t-shirt-for-women-10.jpg",
   "images/dachshund-print-t-shirt-for-women-11.jpg",
   "images/dachshund-print-t-shirt-for-women-12.jpg",
   "images/dachshund-print-t-shirt-for-women-13.jpg",
   "images/dachshund-print-t-shirt-for-women-14.jpg"
  ],
  "colorImages": {
   "60925": "images/dachshund-print-t-shirt-for-women-01.jpg",
   "60926": "images/dachshund-print-t-shirt-for-women-14.jpg",
   "60927": "images/dachshund-print-t-shirt-for-women-07.jpg",
   "60928": "images/dachshund-print-t-shirt-for-women-13.jpg",
   "60929": "images/dachshund-print-t-shirt-for-women-12.jpg",
   "60930": "images/dachshund-print-t-shirt-for-women-11.jpg",
   "60931": "images/dachshund-print-t-shirt-for-women-10.jpg",
   "60932": "images/dachshund-print-t-shirt-for-women-09.jpg",
   "60933": "images/dachshund-print-t-shirt-for-women-05.jpg",
   "60934": "images/dachshund-print-t-shirt-for-women-04.jpg",
   "60935": "images/dachshund-print-t-shirt-for-women-03.jpg",
   "60936": "images/dachshund-print-t-shirt-for-women-02.jpg",
   "91962": "images/dachshund-print-t-shirt-for-women-08.jpg"
  }
 },
 {
  "id": "dog-pajama-set-for-women-cute-puppy-short-pajama",
  "name": "Dog Pajama Set for Women, cute puppy short pajama",
  "seoTitle": "Dog Pajama Set for Women with Shorts",
  "metaDescription": "Dog Pajama Set for Women with matching shorts. Puppy Print Short Pajama, A sweet gift for dog moms. Shop yours.",
  "hook": "POV: your dog isn’t the only cute one on the couch.",
  "description": "Cute Dog Print Pajama Set for Women – Soft, Comfy Short Summer PJs. Shop Your New Favorite Sleepwear!\n***\nMeet your new dog pajama set for women. You get short sleeves, a round neck and matching shorts. The fabric is 95% polyester, 5% spandex. Pull it on for bed, for slow Sunday mornings, or for a night on the couch with your favorite show. Looking for a gift for dog moms? This one works for birthdays and holidays, and it’s easy to wrap. It works as everyday women’s loungewear too, so it won’t sit in a drawer waiting for a special night. Before you order, grab a tape measure and check the size guide. Sizes can run differently from US brands.",
  "alt": "Puppy short pajama for women",
  "tags": [
   "dog",
   "pajamas",
   "sleepwear",
   "women",
   "dachshund cartoon",
   "short pants",
   "puppy",
   "whimsical dog"
  ],
  "pet": "dog",
  "type": "sleepwear",
  "category": "for-humans/sleepwear",
  "collection": "Everyday",
  "price": 32.37,
  "sale": null,
  "colors": [
   "Ivory"
  ],
  "sizes": [
   "S",
   "M",
   "L",
   "XL"
  ],
  "image": "images/dog-pajama-set-for-women-cute-puppy-short-pajama-01.jpg",
  "photos": [
   "images/dog-pajama-set-for-women-cute-puppy-short-pajama-02.jpg",
   "images/dog-pajama-set-for-women-cute-puppy-short-pajama-03.jpg"
  ],
  "colorImages": {
   "Ivory": "images/dog-pajama-set-for-women-cute-puppy-short-pajama-01.jpg"
  },
  "guideHead": [
   "Size",
   "US Size",
   "Bust Size",
   "Length"
  ],
  "sizeGuide": [
   [
    "S",
    "4",
    "32.28",
    "22.05"
   ],
   [
    "M",
    "6",
    "33.86",
    "22.44"
   ],
   [
    "L",
    "8",
    "36.22",
    "22.83"
   ],
   [
    "XL",
    "10",
    "38.58",
    "23.23"
   ]
  ]
 },
 {
  "id": "dachshund-print-hoodie-for-women",
  "name": "Dachshund Print Hoodie for Women",
  "seoTitle": "Dachshund Print Hoodie for Women",
  "metaDescription": "Dachshund Print Hoodie for Women with long sleeves. A sweet gift for dog moms. Shop yours.",
  "hook": "Happiness Comes in a Long Little Package",
  "description": "Everything Is Better with Dachshunds! Cute Dachshund Hoodie for Women, Cozy Dog Lover Sweatshirt. Pick Your Favorite Color & Shop Now!\nMeet your new dachshund print hoodie for women. You get long sleeves. The fabric is 100% polyester. Pull it on for bed, for slow Sunday mornings, or for a night on the couch with your favorite show. Looking for a gift for dog moms? This one works for birthdays and holidays, and it’s easy to wrap. It works as everyday women’s loungewear too, so it won’t sit in a drawer waiting for a special night. Before you order, grab a tape measure and check the size guide. Sizes can run differently from US brands.",
  "alt": "Woman wearing dachshund print hoodie",
  "tags": [
   "dachshund",
   "dog",
   "pajamas",
   "sleepwear",
   "women"
  ],
  "pet": "dog",
  "type": "sleepwear",
  "category": "for-humans/sleepwear",
  "collection": "Everyday",
  "price": 35.67,
  "sale": null,
  "colors": [
   "Grey",
   "Black",
   "Pink",
   "Red"
  ],
  "sizes": [
   "100",
   "110",
   "120",
   "130",
   "140",
   "150",
   "160"
  ],
  "image": "images/dachshund-print-hoodie-for-women-01.jpg",
  "photos": [
   "images/dachshund-print-hoodie-for-women-02.jpg",
   "images/dachshund-print-hoodie-for-women-03.jpg",
   "images/dachshund-print-hoodie-for-women-04.jpg",
   "images/dachshund-print-hoodie-for-women-05.jpg",
   "images/dachshund-print-hoodie-for-women-06.jpg",
   "images/dachshund-print-hoodie-for-women-07.jpg",
   "images/dachshund-print-hoodie-for-women-08.jpg",
   "images/dachshund-print-hoodie-for-women-09.jpg"
  ],
  "colorImages": {
   "Grey": "images/dachshund-print-hoodie-for-women-01.jpg",
   "Black": "images/dachshund-print-hoodie-for-women-02.jpg",
   "Pink": "images/dachshund-print-hoodie-for-women-03.jpg",
   "Red": "images/dachshund-print-hoodie-for-women-04.jpg"
  },
  "guideHead": [
   "Size",
   "Bust",
   "Length",
   "Shoulder",
   "Sleeve Length"
  ],
  "sizeGuide": [
   [
    "100",
    "23.62",
    "16.54",
    "11.02",
    "15.35"
   ],
   [
    "110",
    "25.98",
    "17.72",
    "11.81",
    "16.14"
   ],
   [
    "120",
    "28.35",
    "18.90",
    "12.60",
    "16.93"
   ],
   [
    "130",
    "30.71",
    "20.08",
    "13.39",
    "18.11"
   ],
   [
    "140",
    "33.07",
    "21.26",
    "14.17",
    "18.50"
   ],
   [
    "150",
    "35.43",
    "22.44",
    "14.96",
    "19.29"
   ],
   [
    "160",
    "37.80",
    "23.62",
    "15.75",
    "20.08"
   ]
  ]
 },
 {
  "id": "dachshund-print-long-sleeve-sweatshirt-for-women",
  "name": "Dachshund Print Long Sleeve Sweatshirt for Women",
  "seoTitle": "Dachshund Print Long Sleeve Sweatshirt woman",
  "metaDescription": "Dachshund Print Long Sleeve Sweatshirt for Women with a o-neck\nA Little Parisian Pup, Cute Dachshund Sweatshirt, Cozy Dog Lover Pullover. Shop Yours!",
  "hook": "POV: your dachshund isn’t the only cute one on the couch.",
  "description": "Meet your new dachshund print long sleeve sweatshirt for women. You get long sleeves and a o-neck. The fabric is synthetic fiber. Pull it on for bed, for slow Sunday mornings, or for a night on the couch with your favorite show. Looking for a gift for dog moms? This one works for birthdays and holidays, and it’s easy to wrap.\ndachshund sweater for women, dog lover sweatshirt, cute dog graphic sweatshirt, dachshund mom gift, wiener dog sweatshirt, Parisian dog sweatshirt, coffee lover sweatshirt",
  "alt": "Woman wearing dachshund print long sleeve sweatshirt",
  "tags": [
   "dachshund",
   "dog",
   "pajamas",
   "sleepwear",
   "women"
  ],
  "pet": "dog",
  "type": "sleepwear",
  "category": "for-humans/sleepwear",
  "collection": "Everyday",
  "price": 30.16,
  "sale": null,
  "colors": [
   "White",
   "Black",
   "Blue",
   "Grey"
  ],
  "sizes": [
   "S",
   "M",
   "L",
   "XL",
   "XXL",
   "XXXL"
  ],
  "image": "images/dachshund-print-long-sleeve-sweatshirt-for-women-01.jpg",
  "photos": [
   "images/dachshund-print-long-sleeve-sweatshirt-for-women-02.jpg",
   "images/dachshund-print-long-sleeve-sweatshirt-for-women-03.jpg",
   "images/dachshund-print-long-sleeve-sweatshirt-for-women-04.jpg",
   "images/dachshund-print-long-sleeve-sweatshirt-for-women-05.jpg",
   "images/dachshund-print-long-sleeve-sweatshirt-for-women-06.jpg",
   "images/dachshund-print-long-sleeve-sweatshirt-for-women-07.jpg",
   "images/dachshund-print-long-sleeve-sweatshirt-for-women-08.jpg",
   "images/dachshund-print-long-sleeve-sweatshirt-for-women-09.jpg",
   "images/dachshund-print-long-sleeve-sweatshirt-for-women-10.jpg",
   "images/dachshund-print-long-sleeve-sweatshirt-for-women-11.jpg",
   "images/dachshund-print-long-sleeve-sweatshirt-for-women-12.jpg",
   "images/dachshund-print-long-sleeve-sweatshirt-for-women-13.jpg",
   "images/dachshund-print-long-sleeve-sweatshirt-for-women-14.jpg",
   "images/dachshund-print-long-sleeve-sweatshirt-for-women-15.jpg",
   "images/dachshund-print-long-sleeve-sweatshirt-for-women-16.jpg",
   "images/dachshund-print-long-sleeve-sweatshirt-for-women-17.jpg",
   "images/dachshund-print-long-sleeve-sweatshirt-for-women-18.jpg",
   "images/dachshund-print-long-sleeve-sweatshirt-for-women-19.jpg",
   "images/dachshund-print-long-sleeve-sweatshirt-for-women-20.jpg"
  ],
  "colorImages": {
   "White": "images/dachshund-print-long-sleeve-sweatshirt-for-women-01.jpg",
   "Black": "images/dachshund-print-long-sleeve-sweatshirt-for-women-02.jpg",
   "Blue": "images/dachshund-print-long-sleeve-sweatshirt-for-women-03.jpg",
   "Grey": "images/dachshund-print-long-sleeve-sweatshirt-for-women-06.jpg"
  },
  "videos": [
   {
    "src": "videos/dachshund-print-long-sleeve-sweatshirt-for-women-video-1.mp4",
    "poster": "images/dachshund-print-long-sleeve-sweatshirt-for-women-01.jpg"
   }
  ],
  "guideHead": [
   "Size",
   "US Size",
   "Shoulder Width",
   "Bust Size",
   "Length",
   "Sleeve Length"
  ],
  "sizeGuide": [
   [
    "S",
    "4",
    "20.87",
    "21.26",
    "25.20",
    "22.05"
   ],
   [
    "M",
    "6",
    "22.05",
    "22.05",
    "26.38",
    "22.44"
   ],
   [
    "L",
    "08/10",
    "22.83",
    "23.23",
    "27.56",
    "22.83"
   ],
   [
    "XL",
    "12",
    "23.62",
    "24.41",
    "28.74",
    "23.23"
   ],
   [
    "XXL",
    "14",
    "24.02",
    "25.20",
    "29.53",
    "23.62"
   ],
   [
    "XXXL",
    "16",
    "24.41",
    "25.98",
    "30.31",
    "24.02"
   ]
  ]
 },
 {
  "id": "dachshund-slippers-for-women",
  "name": "Dachshund Slippers for Women",
  "seoTitle": "Dachshund Slippers for Women",
  "metaDescription": "Keep Your Toes Cozy with Dachshund Love! Cute Dachshund Slippers for Women, Plush Fuzzy House Shoes. Grab Your Pair Today!",
  "hook": "POV: your dachshund isn’t the only cute one on the couch.",
  "description": "Meet your new dachshund slippers for women. You get a matching top and bottom. \nPull it on for bed, for slow Sunday mornings, or for a night on the couch with your favorite show. Looking for a gift for dog moms? This one works for birthdays and holidays, and it’s easy to wrap. It works as everyday women’s loungewear too, so it won’t sit in a drawer waiting for a special night. Before you order, grab a tape measure and check the size guide. Sizes can run differently from US brands.\ndachshund slippers for women, cute dog slippers, fuzzy house slippers, plush slippers for women, dog lover gifts, wiener dog slippers, cozy indoor slippers, animal print house shoes",
  "alt": "Woman wearing dachshund slippers",
  "tags": [
   "dachshund",
   "dog",
   "pajamas",
   "sleepwear",
   "women"
  ],
  "pet": "dog",
  "type": "sleepwear",
  "category": "for-humans/sleepwear",
  "collection": "Everyday",
  "price": 21.55,
  "sale": null,
  "colors": [
   "Dog"
  ],
  "sizes": [
   "38",
   "40",
   "42",
   "44"
  ],
  "image": "images/dachshund-slippers-for-women-01.jpg",
  "photos": [
   "images/dachshund-slippers-for-women-02.jpg",
   "images/dachshund-slippers-for-women-03.jpg",
   "images/dachshund-slippers-for-women-04.jpg"
  ],
  "videos": [
   {
    "src": "videos/dachshund-slippers-for-women-video-1.mp4",
    "poster": "images/dachshund-slippers-for-women-01.jpg"
   }
  ],
  "guideHead": [
   "Shoe Size",
   "US Shoe Size",
   "Foot Length"
  ],
  "sizeGuide": [
   [
    "37-38",
    "6.5",
    "9.45"
   ],
   [
    "39-40",
    "7.5",
    "9.84"
   ],
   [
    "41-42",
    "9",
    "10.24"
   ],
   [
    "43-44",
    "10",
    "10.63"
   ]
  ]
 },
 {
  "id": "dachshund-print-throw-blanket",
  "name": "Dachshund Print Throw Blanket",
  "seoTitle": "Dachshund Print Throw Blanket for Women",
  "metaDescription": "Wrap Yourself in Dachshund Love ! Cute Dachshund Print Flannel Throw Blanket, oft Cozy Dog Lover Blanket for Couch, Bed & Travelling. Dachshund PatternS",
  "hook": "POV: your dachshund isn’t the only cute one on the couch.",
  "description": "Bring home a little extra dachshund love! This adorable Dachshund Print Flannel Throw Blanket features playful sausage dog illustrations in warm brown, black, and white tones. Perfect for cozy nights on the couch, relaxing in bed, movie nights, road trips, or addinga fun touch to your home decor. A cute and thoughtful gift for dachshund moms, dog lovers, and anyone who can't get enough of their furry friends. Wrap up in comfort and show off your love for dachshunds. Get yours today!\ndachshund blanket, dachshund throw blanket, dachshund print blanket, cute dog blanket, flannel throw blanket, dog lover blanket, wiener dog blanket, sausage dog blanket, soft cozy throw, decorative couch blanket, lightweight bed blanket, all season throw blanket, dog themed home decor, pet lover gift",
  "alt": "Woman wearing dachshund print throw blanket",
  "tags": [
   "dachshund",
   "dog",
   "pajamas",
   "sleepwear",
   "women"
  ],
  "pet": "dog",
  "type": "sleepwear",
  "category": "for-humans/sleepwear",
  "collection": "Everyday",
  "price": 29.69,
  "sale": null,
  "colors": [
   "Cream latte"
  ],
  "sizes": [
   "70x100cm Very Small",
   "130x150cm",
   "100x150cm",
   "150x200cm"
  ],
  "image": "images/dachshund-print-throw-blanket-01.jpg",
  "photos": [
   "images/dachshund-print-throw-blanket-02.jpg",
   "images/dachshund-print-throw-blanket-03.jpg",
   "images/dachshund-print-throw-blanket-04.jpg",
   "images/dachshund-print-throw-blanket-05.jpg",
   "images/dachshund-print-throw-blanket-06.jpg",
   "images/dachshund-print-throw-blanket-07.jpg",
   "images/dachshund-print-throw-blanket-08.jpg",
   "images/dachshund-print-throw-blanket-09.jpg",
   "images/dachshund-print-throw-blanket-10.jpg",
   "images/dachshund-print-throw-blanket-11.jpg"
  ],
  "guideHead": [
   "700 x 100 cm"
  ],
  "sizeGuide": [
   [
    "130 x 150 cm"
   ],
   [
    "100 x 150 cm"
   ],
   [
    "150 x 200 cm"
   ]
  ]
 }
];
