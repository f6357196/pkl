const cart = [
  {
    name: "Mouse",
    price: 120000,
    qty: 2
  },
  {
    name: "Keyboard",
    price: 250000,
    qty: 1
  },
  {
    name: "Flashdisk",
    price: 90000,
    qty: 3
  }
];

let totalBelanja = 0;

for (let i = 0; i < cart.length; i++) {
  const item = cart[i];
  const subtotal = item.price * item.qty;
  totalBelanja += subtotal;

  console.log(item.name);
  console.log(`${item.price} x ${item.qty} = ${subtotal}`);
  console.log("");
}

let diskon = 0;
if (totalBelanja > 500000) {
  diskon = totalBelanja * 0.1;
}

const totalBayar = totalBelanja - diskon;

console.log("--------------------");
console.log(`Total Belanja : ${totalBelanja}`);
console.log(`Diskon : ${diskon}`);
console.log(`Total Bayar : ${totalBayar}`);