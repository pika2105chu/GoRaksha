// ========== Alert Helper ==========
function showAlert(message, duration = 3000) {
  const alertBox = document.getElementById("alertBox");
  if (!alertBox) {
    alert(message); // fallback
    return;
  }

  alertBox.innerText = message;
  alertBox.style.display = "block";

  setTimeout(() => {
    alertBox.style.display = "none";
  }, duration);
}

// ========== Optional: Cow Image Gallery ==========
const gallery = document.getElementById("cowGallery");
if (gallery) {
  const images = [
    'images/cows/cow1.jpeg',
    'images/cows/cow2.jpeg',
    'images/cows/cow3.jpeg',
    'images/cows/cow4.jpeg',
    'images/cows/cow5.jpeg',
    'images/cows/cow6.jpeg',
    'images/cows/cow7.jpeg',
    'images/cows/cow8.jpeg',
    'images/cows/cow9.jpeg',
    'images/cows/cow10.jpeg',
    'images/cows/cow11.jpeg',
    'images/cows/cow12.jpeg',
    'images/cows/cow13.jpeg',
    'images/cows/cow14.jpeg',
    'images/cows/cow15.jpeg',
    'images/cows/cow16.jpeg'
  ];

  images.forEach((src) => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = "Cow";
    img.classList.add("cow-img");
    gallery.appendChild(img);
  });
}

// ========== Google Maps Placeholder ==========
function initMap() {
  console.log("Map will be initialized here");
  // You can add Google Maps JS logic here later
}
