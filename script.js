
const users = [
  {
    name: "Parth Kathale",
    image: "https://images.unsplash.com/photo-1531750026848-8ada78f641c2?auto=format&fit=crop&q=80&w=1170",
    bio: "Frontend Developer"
  },
  {
    name: "Ayush Wankhede",
    image: "https://plus.unsplash.com/premium_photo-1706429468741-28003584e721?auto=format&fit=crop&q=80&w=687",
    bio: "Frontend Developer"
  },
  {
    name: "Aarav Mehta",
    bio: "Creative web designer with a love for minimal layouts.",
    image: "https://plus.unsplash.com/premium_photo-1757459446789-e4c51c7282bd?auto=format&fit=crop&q=80&w=1170"
  },
  {
    name: "Diya Sharma",
    bio: "JavaScript enthusiast and part-time photographer.",
    image: "https://plus.unsplash.com/premium_photo-1706429675493-1ef2747c8c53?auto=format&fit=crop&q=80&w=687"
  },
  {
    name: "Rohan Patel",
    bio: "Backend developer who drinks too much coffee.",
    image: "https://plus.unsplash.com/premium_photo-1682096252599-e8536cd97d2b?auto=format&fit=crop&q=60&w=600"
  },
  {
    name: "Sara Nair",
    bio: "UI/UX designer with a soft spot for pastel colors.",
    image: "https://plus.unsplash.com/premium_photo-1757459446789-e4c51c7282bd?auto=format&fit=crop&q=80&w=1170"
  },
  {
    name: "Kabir Deshmukh",
    bio: "Tech explorer and aspiring full stack dev.",
    image: "https://plus.unsplash.com/premium_photo-1706429675493-1ef2747c8c53?auto=format&fit=crop&q=80&w=687"
  },
  {
    name: "Maya Kapoor",
    bio: "Frontend dev who believes every pixel matters.",
    image: "https://plus.unsplash.com/premium_photo-1682096252599-e8536cd97d2b?auto=format&fit=crop&q=60&w=600"
  }
];

// Cache DOM elements
const cardsContainer = document.querySelector(".cards");
const input = document.querySelector(".inp");

// Create and render cards
function showUsers(arr) {
  // Use a DocumentFragment for better performance
  const fragment = document.createDocumentFragment();

  arr.forEach(user => {
    const card = document.createElement("div");
    card.classList.add("card");

    const image = document.createElement("img");
    image.src = user.image;
    image.alt = user.name;
    image.classList.add("bg-img");

    const blurredOverlay = document.createElement("div");
    blurredOverlay.classList.add("blurred-layer");

    const content = document.createElement("div");
    content.classList.add("content");

    const name = document.createElement("h3");
    name.textContent = user.name;

    const bio = document.createElement("p");
    bio.textContent = user.bio;

    content.append(name, bio);
    card.append(image, blurredOverlay, content);
    fragment.appendChild(card);
  });

  // Render all at once (faster than appending in loop)
  cardsContainer.innerHTML = "";
  cardsContainer.appendChild(fragment);
}

// Initial render
showUsers(users);

// Filter users on typing (case-insensitive, partial match)
input.addEventListener("input", () => {
  const query = input.value.trim().toLowerCase();
  const filtered = users.filter(user =>
    user.name.toLowerCase().includes(query)
  );
  showUsers(filtered);
});
