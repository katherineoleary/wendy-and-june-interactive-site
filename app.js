const app = document.getElementById('app');

const collections = {
  home: {
    eyebrow: 'WENDY’S FAVORITE FINDS',
    title: 'An easy favorite, found.',
    copy: 'Relaxed silhouettes, thoughtful details, and pieces that make getting dressed feel effortless.',
    links: [['Shop women’s favorites', 'https://wendylovesthis.com/collections/womens'], ['Shop accessories', 'https://wendylovesthis.com/collections/accessories']],
    image: 'images/IMG_0056.JPG',
    alt: 'Jewelry and accessories displayed at Wendy & June'
  },
  wear: {
    eyebrow: 'WLT RESORT COLLECTION',
    title: 'Made for the getaway feeling.',
    copy: 'Easy, breathable pieces and expressive prints that move from beach days to dinner and everywhere between.',
    links: [['Explore resort wear', 'https://wendylovesthis.com/collections/beach'], ['Shop the collection', 'https://wendylovesthis.com/']],
    image: 'images/IMG_0017.JPG',
    alt: 'A shopper browsing clothing and gifts inside the store'
  },
  gift: {
    eyebrow: 'HOME, GIFTS & LITTLE FINDS',
    title: 'A little something lovely.',
    copy: 'Explore the home and gift edit, alongside accessories and thoughtful finds for a just-because moment.',
    links: [['Browse home & gifts', 'https://wendylovesthis.com/collections/home-gifts'], ['Shop accessories', 'https://wendylovesthis.com/collections/accessories']],
    image: 'images/IMG_0056.JPG',
    alt: 'Jewelry and accessories displayed at Wendy & June'
  }
};

const photos = {
  shopper: 'images/IMG_0017.JPG',
  storefront: 'images/IMG_0088.JPG',
  jewelry: 'images/IMG_0056.JPG'
};

app.innerHTML = `
  <div class="disclaimer">This website was created for educational purposes only and does not represent or reflect the official website of the business.</div>
  <header class="site-header">
    <a class="wordmark" href="#home" aria-label="Wendy and June home">wendy <span>&</span> june<small>FAIRFIELD, CONNECTICUT</small></a>
    <button class="menu-toggle" aria-expanded="false" aria-label="Open navigation">☰</button>
    <nav class="site-nav" aria-label="Main navigation">
      <a href="#edit">The little edit</a><a href="#story">Our story</a><a href="#visit">Visit us</a>
      <a class="nav-shop" href="https://tenthofjune.shop/" target="_blank" rel="noreferrer">Explore the shop <span>↗</span></a>
    </nav>
  </header>

  <main id="home">
    <section class="hero">
      <div class="hero-image" role="img" aria-label="Sunlit, carefully curated boutique"></div>
      <div class="hero-copy">
        <p class="eyebrow">A LITTLE SOMETHING LOVELY</p>
        <h1>Come visit us at<br><em>Wendy & June.</em></h1>
        <p class="hero-lede">Effortless pieces for real life: easy, breathable styles, expressive prints, and favorite finds from around the world.</p>
        <a class="button button-dark" href="#edit">Find your favorites <span>↓</span></a>
        <p class="hero-note">40 Reef Rd · Fairfield, Connecticut</p>
      </div>
      <div class="hero-stamp"><span>CURATED</span><b>with<br>heart</b><span>IN FAIRFIELD</span></div>
    </section>

    <section class="intro section-pad">
      <p class="eyebrow">WE HAVE A THING FOR LOVELY THINGS</p>
      <h2>Easy style for<br><em>everyday escapes.</em></h2>
      <p>Discover relaxed, travel-ready apparel, hand-block-printed cotton, accessories, and little finds selected to make the everyday feel special.</p>
    </section>

    <section class="edit section-pad" id="edit">
      <div class="section-heading">
        <div><p class="eyebrow">A LITTLE INTERACTIVE INSPIRATION</p><h2>What are you in the mood for?</h2></div>
        <p>Pick a path and we’ll help you start exploring.</p>
      </div>
      <div class="mood-options" role="group" aria-label="Choose what you are shopping for">
        <button class="mood-card active" data-mood="home"><span>01</span><b>Everyday favorites</b><small>Easy silhouettes · favorite finds</small><i>↗</i></button>
        <button class="mood-card" data-mood="wear"><span>02</span><b>Resort-ready pieces</b><small>Beach · travel · expressive prints</small><i>↗</i></button>
        <button class="mood-card" data-mood="gift"><span>03</span><b>Home & thoughtful gifts</b><small>Accessories · home · little finds</small><i>↗</i></button>
      </div>
      <div class="edit-result" aria-live="polite"></div>
    </section>

    <section class="story section-pad" id="story">
      <div class="story-photo" role="img" aria-label="A shopper browsing inside Wendy & June"></div>
      <div class="story-copy"><p class="eyebrow">TWO SHOPS, ONE FAIRFIELD ADDRESS</p><h2>Find your kind<br><em>of lovely.</em></h2><p>Wendy Loves This brings relaxed, resort-ready apparel and favorite finds into a shared space with Tenth of June’s home and garden collection. The shops keep their own point of view, with a shared love of pieces that feel special and easy to live with.</p><p class="signature">Come browse. Find something you love.</p><a class="text-link" href="https://wendylovesthis.com/" target="_blank" rel="noreferrer">Explore Wendy Loves This <span>↗</span></a></div>
    </section>

    <section class="categories section-pad">
      <div class="section-heading"><div><p class="eyebrow">THE THINGS WE LOVE</p><h2>Little worlds to wander into.</h2></div><a class="text-link" href="https://tenthofjune.shop/" target="_blank" rel="noreferrer">Explore online <span>↗</span></a></div>
      <div class="category-grid">
        <a class="category-card category-home" href="https://wendylovesthis.com/collections/womens" target="_blank" rel="noreferrer"><img src="${photos.jewelry}" alt="Jewelry and accessories displayed at Wendy & June"><span>01 / FAVORITES</span><b>Easy pieces.<br>Lovely details.</b><i>Shop Wendy’s favorites ↗</i></a>
        <a class="category-card category-wear" href="https://wendylovesthis.com/collections/beach" target="_blank" rel="noreferrer"><img src="${photos.shopper}" alt="A visitor browsing clothing at Wendy & June"><span>02 / RESORT</span><b>Ready for<br>somewhere sunny.</b><i>Explore resort wear ↗</i></a>
        <a class="category-card category-gifts" href="https://wendylovesthis.com/collections/home-gifts" target="_blank" rel="noreferrer"><img src="${photos.storefront}" alt="Wendy & June storefront with blue and white signs"><span>03 / HOME & GIFTS</span><b>Find a little<br>something lovely.</b><i>Browse home & gifts ↗</i></a>
      </div>
    </section>

    <section class="visit" id="visit">
      <div class="visit-copy"><p class="eyebrow">COME SAY HELLO</p><h2>Find us at<br><em>Wendy & June.</em></h2><p>40 Reef Rd<br>Fairfield, CT 06824</p><p class="hours">Check the shops’ current hours before visiting.</p><a class="button button-light" href="https://www.google.com/maps/search/?api=1&query=40+Reef+Road+Fairfield+CT+06824" target="_blank" rel="noreferrer">Get directions <span>↗</span></a></div>
      <div class="visit-art"><span class="sun"></span><span class="visit-script">See you<br>soon!</span><span class="visit-coast">A SMALL SHOP WITH A BIG HEART · FAIRFIELD, CT</span></div>
    </section>
  </main>

  <footer class="site-footer"><a class="wordmark" href="#home">wendy <span>&</span> june<small>FAIRFIELD, CONNECTICUT</small></a><div><p>Two shops. A shared love of good things.</p><a href="https://tenthofjune.shop/" target="_blank" rel="noreferrer">Tenth of June ↗</a><a href="https://wendylovesthis.com/" target="_blank" rel="noreferrer">Wendy Loves This ↗</a><a href="https://www.instagram.com/tenth_of_june_shop" target="_blank" rel="noreferrer">Instagram ↗</a></div><small>© 2026 · Student project</small></footer>
`;

function showMood(id) {
  const item = collections[id] || collections.home;
  document.querySelectorAll('.mood-card').forEach(button => {
    const selected = button.dataset.mood === id;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  document.querySelector('.edit-result').innerHTML = `
    <div class="result-photo"><img src="${item.image}" alt="${item.alt}"></div>
    <div class="result-copy"><p class="eyebrow">${item.eyebrow}</p><h3>${item.title}</h3><p>${item.copy}</p><div class="result-links">${item.links.map(([label, url]) => `<a class="text-link" href="${url}" target="_blank" rel="noreferrer">${label} <span>↗</span></a>`).join('')}</div><small>Explore the current collection with each shop.</small></div>`;
}

document.querySelectorAll('.mood-card').forEach(button => button.addEventListener('click', () => showMood(button.dataset.mood)));
showMood('home');

const menuToggle = document.querySelector('.menu-toggle');
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  document.querySelector('.site-nav').classList.toggle('open', open);
});
document.querySelectorAll('.site-nav a').forEach(link => link.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  document.querySelector('.site-nav').classList.remove('open');
}));
