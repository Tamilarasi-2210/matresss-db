document.getElementById("enquiryForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    mattress: document.getElementById("mattress").value,
    message: document.getElementById("message").value
  };

  fetch("http://localhost:3000/enquiry", {   // 👈 matches your server.js
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
  .then(response => {
    if (!response.ok) throw new Error("Server error");
    return response.text();
  })
  .then(msg => {
    alert("✅ " + msg);   // success popup
    document.getElementById("enquiryForm").reset();
  })
  .catch(err => {
    console.error(err);
    alert("❌ Something went wrong!");
  });
});
