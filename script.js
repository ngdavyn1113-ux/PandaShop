const qtyInputs = document.querySelectorAll(".qty");
const grandTotalEl = document.getElementById("grandTotal");
const orderSummary = document.getElementById("orderSummary");
const form = document.getElementById("orderForm");

const names = [
    "夾公仔機",
    "彈珠機",
    "扭蛋機"
];

function calculate() {
    let grandTotal = 0;
    const lines = [];

    qtyInputs.forEach((input, index) => {
        let qty = parseInt(input.value) || 0;
        if (qty < 0) {
            qty = 0;
            input.value = 0;
        }

        const price = parseInt(input.dataset.price);
        const subtotal = qty * price;
        grandTotal += subtotal;

        const card = input.closest(".card");
        card.querySelector(".subtotal span").textContent = subtotal;

        if (qty > 0) {
            if (names[index] === "彈珠機") {
                lines.push(`${names[index]}：${qty} 局（${qty} 珠），小計：HK$${subtotal}`);
            } else {
                lines.push(`${names[index]}：${qty} 局，小計：HK$${subtotal}`);
            }
        }
    });

    grandTotalEl.textContent = grandTotal;

    if (lines.length === 0) {
        orderSummary.value = "暫時未選擇任何項目";
    } else {
        orderSummary.value = lines.join("\n") + `\n\n總金額：HK$${grandTotal}`;
    }
}

qtyInputs.forEach(input => {
    input.addEventListener("input", calculate);
});

form.addEventListener("submit", function (event) {
    calculate();

    const hasOrder = Array.from(qtyInputs).some(input => (parseInt(input.value) || 0) > 0);

    if (!hasOrder) {
        event.preventDefault();
        alert("請至少選擇一個項目！");
    }
});

calculate();

