// Motif/design pages that Google can index on their own. Add a product id and its design names here.
const tote = kind => [`${kind} Quilted Travel Tote Bag`, `Quilted-look travel tote with a ${kind.toLowerCase()} design. A roomy gift idea for dog lovers.`];
const pj = kind => [`${kind} Pajama Set for Women`, `Short sleeve pajama set with a ${kind.toLowerCase()} print. Cozy sleepwear for dog moms.`];
const bag = (kind, art) => [`${kind} Quilted Tote Bag`, `Quilted-look dog tote bag printed with ${art}. A cheerful gift for dog moms.`];
const tee = (kind, art) => [`${kind} T-Shirt for Women`, `Dachshund t-shirt for women featuring ${art}. An easy gift for doxie moms.`];
export const DESIGNS = {
  'dog-quilted-tote-bag': {
    'Corgi': bag('Christmas Corgi', 'a corgi beside a holiday tree and gift'),
    'Pomerian': bag('Christmas Pomeranian', 'a Pomeranian in a Santa hat'),
    'Poodle': bag('Poodle', 'a crowd of curly poodle faces'),
    'Kingcharles Spaniel': bag('Cavalier King Charles Spaniel', 'a spaniel framed by flowers'),
    'Corgi Butterfly': bag('Fall Corgi', 'a corgi in a hat with butterflies and autumn leaves'),
    'Bulldog': bag('Bulldog', 'a colorful patchwork bulldog portrait'),
    'Pug': bag('Pug', 'a pug portrait on deep red patchwork'),
    'Dachshund': bag('Sleeping Dachshund', 'a dachshund napping on a pillow'),
    'Labrador': bag('Starry Night Labrador', 'a chocolate lab under a swirling night sky') },
  'dachshund-print-t-shirt-for-women': {
    'Design 60925': tee('Love You Balloon Dachshund', 'a dachshund holding a pink heart balloon'),
    'Design 60927': tee('Flower Crown Dachshund', 'a dapple dachshund wearing flowers'),
    'Design 60928': tee('Funny Walking Dachshund', 'a dachshund walking a tiny dog on a leash'),
    'Design 60929': tee('Red Heart Balloon Dachshund', 'a wiener dog with a red heart balloon'),
    'Design 60930': tee('Anatomy of a Dachshund', 'a playful labeled dachshund diagram'),
    'Design 60931': tee('Dapple Doxie Mama', 'little dapple doxie mama lettering'),
    'Design 60932': tee('Heart Wiener Dog', 'a long dachshund tied into a heart'),
    'Design 60933': tee('Watercolor Dachshund', 'a colorful watercolor dachshund portrait'),
    'Design 60934': tee('Dapple Dachshund with Glasses', 'a dapple dachshund in glasses with flowers'),
    'Design 60936': tee('Vintage Scooter Dachshund', 'a dachshund riding a scooter'),
    'Design 91962': tee('Black Scooter Dachshund', 'a scooter-riding dachshund on black') },
  '3d-printed-quilted-travel-tote-dog-travel-bags': {
    'Spaniel Friends': tote('Spaniel Dog'), 'Cozy Cocker Spaniel': tote('Cocker Spaniel'),
    'Holiday Pugs': tote('Christmas Pug'), 'Starry Golden Retriever': tote('Golden Retriever') },
  'dachshund-short-sleeve-pajamas-for-women': {
    'Black Labrador Set': pj('Black Labrador'), 'Yorkie Set': pj('Yorkie'), 'Husky Set': pj('Husky'),
    'Yellow Labrador Set': pj('Yellow Labrador'), 'Chocolate Lab Set': pj('Chocolate Lab'), 'Chihuahua Set': pj('Chihuahua'),
    'Pug Set': pj('Pug'), 'Xmas Dachshund Set': pj('Christmas Dachshund') }
};
export const motifPath = (id, design) => `product?id=${id}&color=${encodeURIComponent(design)}`;
