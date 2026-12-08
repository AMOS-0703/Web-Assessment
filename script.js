
const calcBtn = document.getElementById("calc-btn");

function calculateMealOrder() {
  
  const dishSelect = document.getElementById("service-select");
  const platesInput = document.getElementById("qty-input");
  const totalOutput = document.getElementById("total-output");

  const pricePerPlate = Number(dishSelect.value);
  const numberOfPlates = Number(platesInput.value);

  
  if (numberOfPlates <= 0 || isNaN(numberOfPlates)) {
    totalOutput.textContent = "Please enter at least 1 plate to calculate your order.";
    totalOutput.style.color = "#b00020";
  } else {
    let totalBill = pricePerPlate * numberOfPlates;

    if (numberOfPlates >= 5) {
    
      const discount = totalBill * 0.10;
      totalBill = totalBill - discount;
      totalOutput.textContent = "Group Deal (10% OFF applied): UGX " + totalBill.toLocaleString() + " — Free delivery included!";
      totalOutput.style.color = "#1b4332";
    } else {
      totalOutput.textContent = "Order Total: UGX " + totalBill.toLocaleString() + " (Tip: Order 5+ plates to get 10% off!)";
      totalOutput.style.color = "#222222";
    }
  }
}

if (calcBtn) {
  calcBtn.addEventListener("click", calculateMealOrder);
}

const checkStatusBtn = document.getElementById("check-status-btn");

function checkRestaurantStatus() {
  const statusResult = document.getElementById("status-result");

  const now = new Date();
  const currentHour = now.getHours();


  if (currentHour >= 12 && currentHour < 14) {
    statusResult.textContent = "LUNCH RUSH (OPEN): Kitchen is busy! Pre-order below so your meal is ready when you arrive.";
    statusResult.style.color = "#d97706";
  } else if (currentHour >= 7 && currentHour < 22) {
    statusResult.textContent = "OPEN & FAST: Fresh meals ready in under 10 minutes. Order now!";
    statusResult.style.color = "#1b4332";
  } else {
    statusResult.textContent = "CLOSED FOR THE NIGHT: We open at 7:00 AM. Send a breakfast pre-order below!";
    statusResult.style.color = "#b00020";
  }
}

if (checkStatusBtn) {
  checkStatusBtn.addEventListener("click", checkRestaurantStatus);
}
