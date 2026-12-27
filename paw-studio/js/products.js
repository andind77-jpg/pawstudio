// EDIT PRODUCTS HERE. Prices are in US dollars. Set sale to null for no sale.
// After adding a product, give it an image: images/<id>.svg (or change "image").
const SIZES = ['XS','S','M','L','XL','2XL'];
const PRODUCTS = [
  {id:'midnight-whiskers', name:'Midnight Whiskers Pajama Set', pet:'cat', type:'sleepwear', price:44, sale:36, colors:['Cocoa','Blush']},
  {id:'nap-club', name:'Cat Nap Club Sleep Shirt', pet:'cat', type:'sleepwear', price:32, sale:null, colors:['Ivory','Blush']},
  {id:'purr-lounge', name:'Purr Print Lounge Pants', pet:'cat', type:'lounge', price:34, sale:28, colors:['Oat','Cocoa']},
  {id:'calico-pants', name:'Calico Corner Wide Pants', pet:'cat', type:'lounge', price:36, sale:null, colors:['Ivory','Oat']},
  {id:'good-dog', name:'Good Dog Pajama Set', pet:'dog', type:'sleepwear', price:44, sale:null, colors:['Oat','Cocoa']},
  {id:'puppy-dream', name:'Puppy Dream Nightgown', pet:'dog', type:'sleepwear', price:38, sale:30, colors:['Blush','Ivory']},
  {id:'walkies-pants', name:'Sunday Walkies Lounge Pants', pet:'dog', type:'lounge', price:34, sale:null, colors:['Cocoa','Oat']},
  {id:'dachshund-pants', name:'Long Dog Lounge Pants', pet:'dog', type:'lounge', price:36, sale:29, colors:['Blush','Oat']}
].map(p => ({image:`images/${p.id}.svg`, description:`A relaxed-fit ${p.type === 'lounge' ? 'lounge pant' : 'sleep style'} with a ${p.pet} print. Sample description: add fabric, measurements and care details from your supplier.`, ...p}));
