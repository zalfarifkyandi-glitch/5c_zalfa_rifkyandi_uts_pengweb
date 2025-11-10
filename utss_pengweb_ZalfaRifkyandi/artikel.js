const articles = [
  {
    title: "burung love brid",
    content: "Burung lovebird (Agapornis sp.) adalah salah satu jenis burung paruh bengkok yang terkenal dengan warna bulunya yang cerah dan perilakunya yang menggemaskan. Nama “lovebird” berasal dari kebiasaannya yang selalu tampak berpasangan dan saling menyayangi. Karena itulah, burung ini sering dijadikan simbol cinta dan kesetiaan.",
    image: "images/anakan love bird.jpeg"
  },
  {
    title: "burung kenari",
    content: "Anakan kenari adalah fase penting dalam proses beternak burung kenari. Setelah telur menetas, anakan kenari memerlukan perhatian ekstra agar tumbuh sehat dan cepat mandiri. Pada usia 0–7 hari, anakan masih sangat lemah dan sepenuhnya bergantung pada induknya. Biasanya indukan betina akan menyuapi anak-anaknya dengan makanan yang sudah dicerna terlebih dahulu, seperti biji-bijian lembut atau pakan khusus kenari yang telah direndam.",
    image: "images/anakan kenari.jpeg"
  },
  {
    title: "burung murai",
    content: "Burung murai batu (Copsychus malabaricus) dikenal sebagai salah satu burung kicau paling populer dan bergengsi di Indonesia. Dikenal juga dengan sebutan “si raja kicau,” murai batu memiliki suara yang merdu, bervariasi, dan bisa menirukan suara burung lain. Keindahan suaranya inilah yang membuatnya sering dijadikan peserta utama dalam berbagai lomba burung kicau di seluruh nusantara.",
    image: "images/anakan murai.jpeg"
  }
];

const articleImg = document.getElementById("articleImg");
const articleTitle = document.getElementById("articleTitle");
const articleContent = document.getElementById("articleContent");
const container = document.querySelector(".article-container");

const backBtn = document.getElementById("backBtn");
const nextBtn = document.getElementById("nextBtn");
const outBtn = document.getElementById("outBtn");

let currentIndex = 0;

// Menampilkan artikel dengan animasi fade
function showArticle(index) {
  container.classList.remove("show");
  setTimeout(() => {
    const article = articles[index];
    articleImg.src = article.image;
    articleTitle.textContent = article.title;
    articleContent.textContent = article.content;
    container.classList.add("show");
  }, 300);
}

nextBtn.onclick = () => {
  currentIndex = (currentIndex + 1) % articles.length;
  showArticle(currentIndex);
};

backBtn.onclick = () => {
  currentIndex = (currentIndex - 1 + articles.length) % articles.length;
  showArticle(currentIndex);
};

outBtn.onclick = () => {
  alert("Terima kasih! Anda akan keluar dari galeri artikel.");
  window.location.href = "index.html";
};

showArticle(currentIndex);
