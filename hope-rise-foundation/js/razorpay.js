
// Razorpay integration
document.getElementById("donationForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const amount = document.getElementById("amount").value * 100; // convert to paise

  var options = {
    key: "rzp_test_RZEYCf6RYUr9yF", // 🔑 Replace with your test key
    amount: amount,
    currency: "INR",
    name: "Hope Foundation NGO",
    description: "Donation Payment",
    image: "https://via.placeholder.com/100x100.png?text=Hope+Logo",
    handler: function (response) {
      alert("✅ Thank you, " + name + "! Payment successful.\nPayment ID: " + response.razorpay_payment_id);
    },
    prefill: { name: name, email: email },
    theme: { color: "#004aad" },
  };

  var rzp1 = new Razorpay(options);

  rzp1.on('payment.failed', function (response) {
    alert("❌ Payment failed or cancelled!\nReason: " + response.error.description);
  });

  rzp1.open();
});
