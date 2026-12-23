// delivery.js ითვლის მიტანის საფასურს შეკვეთების ჯამის, მანძილისა და წევრობის სტატუსის მიხედვით;
// rules: უფასოა წევრებისთვის ან >=50 შეკვეთისთვის; სხვა შემთხვევაში 3 ლარი ემატება;

// // data
// const orderTotal = 40;
// const distanceKm = 10;
// const isMember = false;

// // calculation
// const fixedFee = 3;
// const freeOrder = 50;

// // decision
// let deliveryFee;
// let isFreeDelivery;

// if (isMember || orderTotal >= freeOrder) {
//   deliveryFee = 0;
//   isFreeDelivery = true;
// } else {
//   deliveryFee = fixedFee;
//   isFreeDelivery = false;
// }

// // result
// const statusText = isFreeDelivery ? "უფასო მიტანა" : "ფასიანი მიტანა";
// console.log(
//   `შეკვეთა: ${orderTotal} ლარი, მანძილი: ${distanceKm} კმ, სტატუსი: ${statusText}, მიტანის საფასური: ${deliveryFee} ლარი`
// );

// შეცდომის ტიპი: syntaxEror, order toal მეწერა და გამომიტანა ტერმინალში სიტაქსერორი, ვიპოვე შეცდომის ტიპი და ხაზის ნომერი და შემდეგ შევასწორე; orderTotal-ით; 
// 1. წევრი შევცვალოთ

// data
// const orderTotal = 20;
// const distanceKm = 5;
// const isMember = true;

// // calculation
// const fixedFee = 3;
// const freeOrder = 50;

// // decision
// let deliveryFee;
// let isFreeDelivery;

// if (isMember || orderTotal >= freeOrder) {
//   deliveryFee = 0;
//   isFreeDelivery = true;
// } else {
//   deliveryFee = fixedFee;
//   isFreeDelivery = false;
// }

// // result
// const statusText = isFreeDelivery ? "უფასო მიტანა" : "ფასიანი მიტანა";
// console.log(
//   `შეკვეთა: ${orderTotal} ლარი, მანძილი: ${distanceKm} კმ, სტატუსი: ${statusText}, მიტანის საფასური: ${deliveryFee} ლარი`
// );

// დიდი შეკვეთა
// const orderTotal = 60;
// const distanceKm = 4;
// const isMember = false;

// // calculation
// const fixedFee = 3;
// const freeOrder = 50;

// // decision
// let deliveryFee;
// let isFreeDelivery;

// if (isMember || orderTotal >= freeOrder) {
//   deliveryFee = 0;
//   isFreeDelivery = true;
// } else {
//   deliveryFee = fixedFee;
//   isFreeDelivery = false;
// }

// // result
// const statusText = isFreeDelivery ? "უფასო მიტანა" : "ფასიანი მიტანა";
// console.log(
//   `შეკვეთა: ${orderTotal} ლარი, მანძილი: ${distanceKm} კმ, სტატუსი: ${statusText}, მიტანის საფასური: ${deliveryFee} ლარი`
// );

//პატარა შეკვეთა
const orderTotal = 40;
const distanceKm = 10;
const isMember = false;

// calculation
const fixedFee = 3;
const freeOrder = 50;

// decision
let deliveryFee;
let isFreeDelivery;

if (isMember || orderTotal >= freeOrder) {
  deliveryFee = 0;
  isFreeDelivery = true;
} else {
  deliveryFee = fixedFee;
  isFreeDelivery = false;
}

// result
const statusText = isFreeDelivery ? "უფასო მიტანა" : "ფასიანი მიტანა";
console.log(
  `შეკვეთა: ${orderTotal} ლარი, მანძილი: ${distanceKm} კმ, სტატუსი: ${statusText}, მიტანის საფასური: ${deliveryFee} ლარი`
);