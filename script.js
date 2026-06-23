
let selectedSeats = [];
let price = 150;
let currentMovie = "";

const seatContainer = document.getElementById("seatContainer");
const count = document.getElementById("count");
const total = document.getElementById("total");

function selectMovie(movie) {
  currentMovie = movie;
  document.getElementById("bookingSection").style.display = "block";
  document.getElementById("movieName").innerText = movie;

  generateSeats();
}

function generateSeats() {
  seatContainer.innerHTML = "";
  selectedSeats = [];

  let bookedSeats = JSON.parse(localStorage.getItem(currentMovie)) || [];

  for (let i = 1; i <= 30; i++) {
    let seat = document.createElement("div");
    seat.classList.add("seat");

    // 🔥 ADD THIS LINE
    seat.innerText = i;

    if (bookedSeats.includes(i)) {
      seat.classList.add("booked");
    }

    seat.addEventListener("click", () => selectSeat(seat, i));

    seatContainer.appendChild(seat);
  }
}

function selectSeat(seat, index) {
  if (seat.classList.contains("booked")) return;

  seat.classList.toggle("selected");

  if (selectedSeats.includes(index)) {
    selectedSeats = selectedSeats.filter(s => s !== index);
  } else {
    selectedSeats.push(index);
  }

  updateTotal();
}

function updateTotal() {
  count.innerText = selectedSeats.length;
  total.innerText = selectedSeats.length * price;
}

function makePayment() {
  if (selectedSeats.length === 0) {
    alert("Select seats first!");
    return;
  }

  let totalAmount = selectedSeats.length * price;

  let summaryBox = document.getElementById("summary");

  // 👇 SHOW BOX
  summaryBox.style.display = "block";

  summaryBox.innerHTML = `
    <h3>🎟 Booking Summary</h3>
    <p><b>Movie:</b> ${currentMovie}</p>
    <p><b>Seats:</b> ${selectedSeats.join(", ")}</p>
    <p><b>Total Price:</b> ₹${totalAmount}</p>
    <p style="color:red;">⚠ Cancellation not available</p>
    <button onclick="finalPayment()">Pay Now</button>
  `;
}

function finalPayment() {
  alert("Payment Successful 💖🎉");

  let bookedSeats = JSON.parse(localStorage.getItem(currentMovie)) || [];
  bookedSeats = [...bookedSeats, ...selectedSeats];

  localStorage.setItem(currentMovie, JSON.stringify(bookedSeats));

  generateSeats();
  updateTotal();

  document.getElementById("summary").innerHTML = `
    <h3>✅ Booking Confirmed</h3>
    <p>Enjoy your movie 🍿</p>
  `;
}

function resetAll() {
  localStorage.clear();  // 🧹 clears all saved bookings

  selectedSeats = [];
  updateTotal();
  generateSeats();

  document.getElementById("summary").style.display = "none";

  alert("All data cleared ✅");
}