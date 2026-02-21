document.addEventListener("DOMContentLoaded", function() {
    const buttons = document.querySelectorAll(".add-to-cart");

    buttons.forEach(button => {
        button.addEventListener("click", function() {
            let price = parseInt(button.getAttribute("data-price"));
            let card = button.closest(".menu-item-card");


            let cartSection = card.querySelector(".cart-section");
            if (!cartSection) {
                cartSection = document.createElement("div");
                cartSection.classList.add("cart-section");
                cartSection.innerHTML = `
          <h6>Total Amount: ₹<span class="total">0</span></h6>
          <button class="btn btn-success payBtn">Pay Now</button>
          <p class="paymentStatus mt-2 text-success"></p>
        `;
                card.appendChild(cartSection);
            }


            let totalDisplay = cartSection.querySelector(".total");
            let currentTotal = parseInt(totalDisplay.textContent);
            currentTotal += price;
            totalDisplay.textContent = currentTotal;


            let payBtn = cartSection.querySelector(".payBtn");
            let paymentStatus = cartSection.querySelector(".paymentStatus");


            payBtn.onclick = function() {
                if (parseInt(totalDisplay.textContent) > 0) {
                    paymentStatus.textContent = "Payment Total ₹" + totalDisplay.textContent + " Completed ✅"
                } else {
                    paymentStatus.textContent = alert("Please add items before payment.");
                }
            };
        });
    });
});