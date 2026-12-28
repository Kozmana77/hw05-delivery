// delivery.js - მიტანის საფასურის კალკულატორი.
// პროგრამა იღებს შეკვეთის ჯამს, მანძილს და წევრობის სტატუსს,
// ითვლის მიტანის საფასურს და ბეჭდავს შედეგს ერთი წინადადებით.
// Rules: მიტანა უფასოა წევრებისთვის ან 50 ლარის და მეტი შეკვეთისთვის.
//        სხვა შემთხვევაში: 3 ლარი + 0.5 ლარი ყოველ კილომეტრზე.

// data
const orderTotal = 42;   
const distanceKm = 6;     
const isMember = false;   

// calculation
const baseFee = 3;
const feePerKm = 0.5;
const freeLimit = 50;
const distanceFee = baseFee + feePerKm * distanceKm;

// decision
let deliveryFee;
if (isMember || orderTotal >= freeLimit) {
  deliveryFee = 0;                 
} else {
  deliveryFee = distanceFee;      
}

// result
if (deliveryFee === 0) {
  console.log(`შეკვეთა ${orderTotal} ₾, მანძილი ${distanceKm} კმ: მიტანა უფასოა.`);
} else {
  console.log(`შეკვეთა ${orderTotal} ₾, მანძილი ${distanceKm} კმ: მიტანა ღირს ${deliveryFee} ₾, სულ გადასახდელია ${orderTotal + deliveryFee} ₾.`);
}