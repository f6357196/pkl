const products = [
    {
        name: "Indomie",
        price: 3500,
        stock: 10
    },
    {
        name: "Susu",
        price: 18000,
        stock: 0
    },
    {
        name: "Roti",
        price: 12000,
        stock: 5
    }
];

for (let i = 0; i < products.length; i++) {
    const item = products [i]
    const status = item.stock > 0 ? "Tersedia" : "Habis";

    console.log (item.name);
    console.log(`Harga : ${item.price}`);
    console.log(`Status : ${status}`);
    
    if (i < products.length -1) {
        console.log("--------------");
    }
    }