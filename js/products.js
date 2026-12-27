// EDIT PRODUCTS HERE. Prices are in US dollars. Set sale to null for no sale.
// After adding a product, give it an image: images/<id>.svg (or change "image").
const SIZES = ['XS','S','M','L','XL','2XL'];
// Tabel ukuran (inci): size, bust, shoulder, top length, sleeve, waist, hips, pants
const SET_SIZES = [['M', '38.6', '18.9', '24.8', '19.3', '23.6', '38.6', '36.2'], ['L', '40.2', '19.3', '25.6', '19.7', '24.4', '40.2', '37.0'], ['XL', '41.7', '20.1', '26.4', '20.1', '25.2', '41.7', '37.8'], ['2XL', '43.3', '20.5', '27.2', '20.5', '26.0', '43.3', '38.6']];
const PRODUCTS = [
  {id:'midnight-whiskers', name:'Midnight Whiskers Pajama Set', pet:'cat', type:'sleepwear', price:44, sale:36, colors:['Cocoa','Blush']},
  {id:'nap-club', name:'Cat Nap Club Sleep Shirt', pet:'cat', type:'sleepwear', price:32, sale:null, colors:['Ivory','Blush']},
  {id:'purr-lounge', name:'Purr Print Lounge Pants', pet:'cat', type:'lounge', price:34, sale:28, colors:['Oat','Cocoa']},
  {id:'calico-pants', name:'Calico Corner Wide Pants', pet:'cat', type:'lounge', price:36, sale:null, colors:['Ivory','Oat']},
  {id:'good-dog', name:'Good Dog Pajama Set', pet:'dog', type:'sleepwear', price:44, sale:null, colors:['Oat','Cocoa']},
  {id:'puppy-dream', name:'Puppy Dream Nightgown', pet:'dog', type:'sleepwear', price:38, sale:30, colors:['Blush','Ivory']},
  {id:'walkies-pants', name:'Sunday Walkies Lounge Pants', pet:'dog', type:'lounge', price:34, sale:null, colors:['Cocoa','Oat']},
  {id:'dachshund-pants', name:'Long Dog Lounge Pants', pet:'dog', type:'lounge', price:36, sale:29, colors:['Blush','Oat']},
  {id:'cat-embroidered-pajama-set-women', name:'Funny Cat Embroidered Pajama Set', models:[['Funny Cat','cat-embroidered-pajama-set-women'],['Love','floral-heart-ruffle-pajama-set-women']], pet:'cat', type:'sleepwear', price:27.45, sale:null, colors:['Ivory'], sizes:['M','L','XL','2XL'],
    image:'images/cat-embroidered-pajama-set-women.jpg',
    description:'A soft, stretchy long-sleeve pajama set with pink piping, button front, lapel collar, ankle-length pants and an embroidered cat peeking from the pocket. 95% polyester, 5% spandex.',
    videos:[{src:'videos/cat-embroidered-pajama-set-women-fabric-detail.mp4', poster:'images/cat-embroidered-pajama-set-women-video-fabric.jpg'}, {src:'videos/cat-embroidered-pajama-set-women-try-on.mp4', poster:'images/cat-embroidered-pajama-set-women-video-try-on.jpg'}],
    photos:['images/cat-embroidered-pajama-set-women-detail.jpg'],
    sizeGuide:SET_SIZES},
  {id:'floral-heart-ruffle-pajama-set-women', name:'Love Floral Heart Pajama Set', models:[['Funny Cat','cat-embroidered-pajama-set-women'],['Love','floral-heart-ruffle-pajama-set-women']], pet:'', type:'sleepwear', hidden:true, price:27.45, sale:null, colors:['Ivory'], sizes:['M','L','XL','2XL'],
    image:'images/floral-heart-ruffle-pajama-set-women.jpg', photos:['images/floral-heart-ruffle-pajama-set-women-detail.jpg'],
    description:'A long-sleeve ivory pajama set with a floral heart patch, floral ruffle trim, button front and ankle-length pants. 95% polyester, 5% spandex.',
    sizeGuide:SET_SIZES},
  {id:'dachshund-polka-dot-short-pajama-set-women', name:'Dachshund Polka Dot Short Pajama Set', pet:'dog', type:'sleepwear', price:33.87, sale:null, colors:['White','Pink Cream','Pink','Dark Pink'], sizes:['S','M','L','XL'],
    image:'images/cute-shorts-dachshund-pajamas-for-women-01-white.jpg', colorImages:{'White':'images/cute-shorts-dachshund-pajamas-for-women-01-white.jpg','Pink Cream':'images/cute-shorts-dachshund-pajamas-for-women-02-pink-cream.jpg','Pink':'images/cute-shorts-dachshund-pajamas-for-women-03-pink.jpg','Dark Pink':'images/cute-shorts-dachshund-pajamas-for-women-04-dark-pink.jpg'},
    videos:[{src:'videos/cute-shorts-dachshund-pajamas-for-women-video-01.mp4', poster:'images/cute-shorts-dachshund-pajamas-for-women-video-01.jpg'}], photos:['images/cute-shorts-dachshund-pajamas-for-women-02-pink-cream.jpg','images/cute-shorts-dachshund-pajamas-for-women-03-pink.jpg','images/cute-shorts-dachshund-pajamas-for-women-04-dark-pink.jpg'],
    description:'A soft knit short-sleeve pajama set with a round neck and matching shorts in a playful dachshund print. 95% polyester, 5% spandex.',
    guideHead:['Size','Bust','Length'], guideNote:'Measurements in inches. Colors may look slightly different on screen.',
    sizeGuide:[['S (US 4)','40.16','22.05'],['M (US 6)','41.73','22.44'],['L (US 8)','42.91','22.83'],['XL (US 10)','44.88','23.23']]}
].map(p => ({image:`images/${p.id}.svg`, description:`A relaxed-fit ${p.type === 'lounge' ? 'lounge pant' : 'sleep style'} with a ${p.pet} print. Sample description: add fabric, measurements and care details from your supplier.`, ...p}));
