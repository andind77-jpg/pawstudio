// Motif/design pages that Google can index on their own. Add a product id and its design names here.
const tote = kind => [`${kind} Quilted Travel Tote Bag`, `Quilted-look travel tote with a ${kind.toLowerCase()} design. A roomy gift idea for dog lovers.`];
const pj = kind => [`${kind} Pajama Set for Women`, `Short sleeve pajama set with a ${kind.toLowerCase()} print. Cozy sleepwear for dog moms.`];
export const DESIGNS = {
  '3d-printed-quilted-travel-tote-dog-travel-bags': {
    'Spaniel Friends': tote('Spaniel Dog'), 'Cozy Cocker Spaniel': tote('Cocker Spaniel'),
    'Holiday Pugs': tote('Christmas Pug'), 'Starry Golden Retriever': tote('Golden Retriever') },
  'dachshund-short-sleeve-pajamas-for-women': {
    'Black Labrador Set': pj('Black Labrador'), 'Yorkie Set': pj('Yorkie'), 'Husky Set': pj('Husky'),
    'Yellow Labrador Set': pj('Yellow Labrador'), 'Chocolate Lab Set': pj('Chocolate Lab'), 'Chihuahua Set': pj('Chihuahua'),
    'Pug Set': pj('Pug'), 'Xmas Dachshund Set': pj('Christmas Dachshund') }
};
export const motifPath = (id, design) => `product?id=${id}&color=${encodeURIComponent(design)}`;
