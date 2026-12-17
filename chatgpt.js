const products = [
    {
        name: "Телефон",
        price: 55000,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQ1CmeyUTyQ-1qFj_g3fnDiMZHGYBOog98fghzfpg9Bw&s=10"
    },
    {
        name: "Микроволновка",
        price: 3800,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrl4NU2l-Wc-5aaYmCQUeshUlJQOWyenAE-SbAAnz-zg&s=10"
    },
    {
        name: "Камаз дров",
        price: 15000,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZaaE1GyiBXXk0IpSJc84fMF9NxOdgt8EQGgfHCGJTgQ&s=10"
    },
    {
        name: "VR Очки",
        price: 2900,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDFzdU2YPehoXL9qbhb1120Eb_wJ4TASQ9aIukJuUMGw&s=10"
    },
];

let selected = null;

const list = document.getElementById("productList");

products.forEach((p, i) => {
    list.innerHTML += `
        <div class="card">
            <img src="${p.img}" alt="${p.name}">
            <div class="info">
                <h3>${p.name}</h3>
                <div class="price">${p.price.toLocaleString()} сом</div>
                <button onclick="order(${i})">Заказать</button>
            </div>
        </div>
    `;
});

function order(i) {
    selected = products[i];

    document.getElementById("modalTitle").innerText = selected.name;
    document.getElementById("quantity").value = 1;

    document.getElementById("quantityArea").style.display = "block";
    document.getElementById("paymentArea").style.display = "none";
    document.getElementById("orderModal").style.display = "flex";

    updateTotal();
}

document.getElementById("quantity").addEventListener("input", updateTotal);

function updateTotal() {
    if (!selected) return;

    let q = Math.max(
        1,
        Number(document.getElementById("quantity").value) || 1
    );

    document.getElementById("total").innerText =
        "Общая стоимость: " +
        (selected.price * q).toLocaleString() + " сом";
}

function showQR() {
    let q = Number(document.getElementById("quantity").value);

    if (!Number.isInteger(q) || q < 1) {
        alert("Введите количество!");
        return;
    }

    let amount = selected.price * q;

    const PAYMENT_DETAILS = "PAYMENT_DETAILS_TO_BE_CONFIGURED";

    let paymentText = `${PAYMENT_DETAILS}; Товар: ${selected.name}; Количество: ${q}; Сумма: ${amount} KGS`;

    document.getElementById("quantityArea").style.display = "none";
    document.getElementById("paymentArea").style.display = "block";

    document.getElementById("orderInfo").innerText =
        `${selected.name} × ${q} = ${amount.toLocaleString()} сом`;

    document.getElementById("qr").src =
        "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=" +
        encodeURIComponent(paymentText);
}

function confirmOrder() {
    alert("Ваш заказ принят! Для проверки оплаты свяжитесь с администратором.");
    closeModal();
}

function closeModal() {
    document.getElementById("orderModal").style.display = "none";
}
