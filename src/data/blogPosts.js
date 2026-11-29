// Blog posts written into the site itself (not the database), so they are always online and fully readable by Google.
// The blog list shows these first, /blog/<slug> renders them on the server, and sitemap.js lists them.
// To add a post: copy one object, give it a new slug, cover image in public/blog/, and keep every claim true.

const AUTHOR = { firstName: "Sheikh Sakibul", lastName: "Hasan" };

export const STATIC_POSTS = [
    {
        _id: "static-web-development-agency-dhaka-pricing-process",
        slug: "web-development-agency-in-dhaka-pricing-and-process",
        title: "Web Development Agency in Dhaka: Pricing & Process Explained (2026)",
        excerpt:
            "Hiring a web development agency in Dhaka? What a website costs, how payment works, and the step-by-step process from first call to launch, so you know what to expect before you pay.",
        thumbnail: "/blog/web-development-agency-dhaka-pricing-process.jpg",
        category: { name: "Web Development" },
        tags: ["web development agency in Dhaka", "best web development company in Dhaka", "website development process", "website price in Dhaka", "Merul Badda"],
        readingTime: 7,
        author: AUTHOR,
        createdAt: "2026-11-29T10:00:00+06:00",
        publishedAt: "2026-11-29T10:00:00+06:00",
        updatedAt: "2026-11-29T10:00:00+06:00",
        content: `
<p>If you are looking for a <strong>web development agency in Dhaka</strong>, two questions usually come first: <em>how much will it cost?</em> and <em>what happens after I pay?</em> Many business owners in Bangladesh have had a bad experience: a website that took months, an agency that stopped answering, or a price that kept growing. This guide explains, in plain words, how pricing and the development process work at a professional agency, using our own process at Extrain Web as the example.</p>

<h2>Agency, freelancer or website builder?</h2>
<ul>
  <li><strong>Website builders</strong> (drag-and-drop tools) are cheap to start, but you pay every month, have limited control, and growing past a simple site is hard.</li>
  <li><strong>A single freelancer</strong> can be a good fit for a small project. The risk is that one person handles design, coding, SEO and support, and if they get busy or disappear, the project stops.</li>
  <li><strong>A web development agency</strong> has a team: design, development, testing and support. You get a written plan, a clear timeline and someone to call after launch.</li>
</ul>
<p>For a business website, an online store or custom software that your company will depend on, an agency is usually the safer choice.</p>

<h2>How agencies in Dhaka price a website</h2>
<p>Most serious agencies give a <strong>fixed price per project</strong>, based on the pages, features and design you need. Some work is charged separately because it continues after launch:</p>
<ul>
  <li><strong>One-time:</strong> design, development, admin dashboard, basic SEO setup, launch.</li>
  <li><strong>Yearly:</strong> domain and hosting renewal.</li>
  <li><strong>Optional monthly:</strong> maintenance, content updates, SEO and ads management.</li>
</ul>
<p>At the time of writing, our business website packages are <strong>Basic ৳12,000</strong>, <strong>Standard ৳25,000</strong> and <strong>Premium ৳50,000</strong>, and our <a href="/category/ecommerce">e-commerce packages</a> start from <strong>৳12,500</strong>. Prices can change, so always ask for a current quote. For the full breakdown, read our guide to <a href="/blog/website-development-cost-in-bangladesh-2026">website development cost in Bangladesh</a>.</p>

<h2>How payment usually works</h2>
<p>A common and fair arrangement is an <strong>advance to start</strong> and the <strong>rest at delivery</strong>, sometimes with a middle payment on bigger projects. Whatever you agree, make sure you get a <strong>money receipt for every payment</strong> that shows the total project amount, what you have paid and what is due. At Extrain Web every client gets a receipt with a project ID for each payment, so nothing is ever unclear.</p>

<h2>Our process: from first call to launch</h2>
<ol>
  <li><strong>Free consultation.</strong> We talk on the phone, WhatsApp or at our office in Merul Badda about your business, your customers and what the website must do.</li>
  <li><strong>Written proposal and price.</strong> You get the page list, features, timeline and a fixed price in writing before any work starts.</li>
  <li><strong>Advance and kickoff.</strong> After the advance payment you receive a receipt, and we collect your logo, text, photos and any login details we need.</li>
  <li><strong>Design.</strong> We design the main pages first and share them with you. You give feedback, and we adjust until you are happy.</li>
  <li><strong>Development.</strong> We build the website: mobile-friendly pages, admin dashboard, payment options like bKash, Nagad or cash on delivery if you sell online, and contact or WhatsApp buttons.</li>
  <li><strong>SEO setup.</strong> Page titles, descriptions, fast loading, structured data, sitemap and Google Search Console, so Google can find you from day one.</li>
  <li><strong>Review and testing.</strong> You check everything on your own phone and computer. We fix anything that is not right.</li>
  <li><strong>Launch and handover.</strong> The site goes live on your domain, we show you how to use the dashboard, and the final payment is made.</li>
  <li><strong>Support after launch.</strong> Every package includes a support period, and you can reach us directly on WhatsApp.</li>
</ol>

<h2>How long does it take?</h2>
<p>The timeline depends mostly on the size of the project and how quickly content and feedback arrive. A small business website is usually much faster than a large online store or custom software. A good agency gives you a timeline in the proposal and tells you early if anything will change it.</p>

<h2>Red flags when choosing an agency in Dhaka</h2>
<ul>
  <li>No portfolio of real, live websites you can open yourself.</li>
  <li>No written price or timeline, just "we'll see".</li>
  <li>The domain is registered in the agency's name instead of yours.</li>
  <li>No receipts for payments.</li>
  <li>Prices that are far below everyone else, with no clear list of what is included.</li>
  <li>No answer about support after launch.</li>
</ul>
<p>For a complete checklist, read <a href="/blog/best-web-development-company-in-badda-dhaka-how-to-choose">how to choose the best web development company in Dhaka</a>.</p>

<h2>Talk to Extrain Web</h2>
<p>Extrain Web is a custom website and software development company in Merul Badda, Dhaka. We build business websites, online stores and web software for clients across Bangladesh, with clear pricing, receipts for every payment and SEO from day one. See our work on the <a href="/website">website portfolio</a>, visit our <a href="/web-development-company-dhaka">Dhaka page</a>, or call / WhatsApp <a href="tel:+8801711946614">+880 1711-946614</a> for a free consultation.</p>
`,
    },
    {
        _id: "static-ai-web-development-company-dhaka",
        slug: "ai-web-development-company-in-dhaka-bangladesh",
        title: "AI Web Development in Dhaka: How AI Is Changing Websites for Businesses in Bangladesh",
        excerpt:
            "How AI is changing website development in Bangladesh — chatbots, smart search, faster builds — and what businesses in Dhaka and Badda should ask a web development company before they start.",
        thumbnail: "/blog/ai-web-development-dhaka-bangladesh.jpg",
        category: { name: "AI & Web Development" },
        tags: ["AI web development", "web development company in Dhaka", "website development Bangladesh", "Merul Badda", "chatbot website"],
        readingTime: 6,
        author: AUTHOR,
        createdAt: "2026-11-25T10:00:00+06:00",
        publishedAt: "2026-11-25T10:00:00+06:00",
        updatedAt: "2026-11-25T10:00:00+06:00",
        content: `
<p>Artificial intelligence is no longer something only big tech companies use. In 2026, a shop in Badda, a coaching centre in Dhanmondi or a garments buyer office in Gulshan can have an AI-powered website that answers customers, recommends products and works around the clock. As a <strong>web development company in Dhaka</strong>, we at Extrain Web get asked about AI almost every week — so here is a clear, practical guide.</p>

<h2>What does "AI web development" actually mean?</h2>
<p>AI web development means building a website that can do more than show pages. It can understand what a visitor is asking and respond in a useful way. For businesses in Bangladesh, the most practical AI features are:</p>
<ul>
  <li><strong>AI chatbots</strong> that answer common questions in Bangla and English — prices, delivery, opening hours — even at 2 AM.</li>
  <li><strong>Smart product search</strong> on e-commerce websites, so a customer who types "red cotton saree under 3000" finds the right products.</li>
  <li><strong>Product recommendations</strong> ("customers also bought") that help online stores sell more to each visitor.</li>
  <li><strong>AI-assisted content</strong> — help writing product descriptions, blog drafts and SEO titles, always checked by a human before publishing.</li>
  <li><strong>Automatic lead sorting</strong> — enquiries from your website are tagged and sent to the right person on WhatsApp or email.</li>
</ul>

<h2>How AI is changing the way websites are built</h2>
<p>AI also changes the work behind the scenes. Developers now use AI tools to write and review code, test pages and find bugs faster. For a client in Bangladesh this matters in three ways:</p>
<ol>
  <li><strong>Faster delivery.</strong> Repetitive work takes less time, so a custom website can go live sooner.</li>
  <li><strong>Better quality checks.</strong> Code can be reviewed for errors and security problems before launch.</li>
  <li><strong>More budget for what matters.</strong> Time saved on routine work can go into design, speed and features that bring customers.</li>
</ol>
<p>But AI does not replace an experienced team. A website still needs someone who understands your business, your customers in Dhaka and how people in Bangladesh pay — bKash, Nagad, card or cash on delivery.</p>

<h2>Does every business need an AI website?</h2>
<p>No. A small business website with clear information, fast loading and a WhatsApp button is often enough to start. AI makes sense when:</p>
<ul>
  <li>you get the same questions again and again on Facebook or WhatsApp;</li>
  <li>you sell many products online and customers struggle to find them;</li>
  <li>you get enquiries outside office hours and lose them;</li>
  <li>you want to grow without hiring more people for customer support.</li>
</ul>

<h2>What to ask a web development company in Dhaka about AI</h2>
<p>Before you hire any <strong>website development company in Bangladesh</strong>, ask these questions:</p>
<ul>
  <li><strong>Which AI feature solves my problem?</strong> A good agency starts with your business problem, not with a trendy tool.</li>
  <li><strong>Does it work in Bangla?</strong> Your customers write in Bangla, English and "Banglish" — the chatbot must understand all three.</li>
  <li><strong>What does it cost every month?</strong> Some AI services charge per message. Ask for a clear monthly estimate.</li>
  <li><strong>Is my customers' data safe?</strong> Ask where data is stored and who can see it.</li>
  <li><strong>Can my team control it?</strong> You should be able to change answers, prices and products from an admin dashboard without coding.</li>
</ul>

<h2>AI and SEO: will Google still find my website?</h2>
<p>Yes — if the website is built properly. Google now shows AI-generated answers at the top of many searches, and those answers are built from websites that are fast, clear and trustworthy. That means the basics matter more than ever: proper page titles, structured data, mobile speed, real reviews and helpful content written for people. Every website we build is SEO-ready from day one for exactly this reason.</p>

<h2>Building an AI-ready website in Merul Badda, Dhaka</h2>
<p>Extrain Web is a custom website and software development company based in Merul Badda, Dhaka, close to BRAC University. We build business websites, <a href="/category/ecommerce">e-commerce websites</a> and web software for clients across Bangladesh, and we can add AI features when they make sense for your business — not just because they are popular.</p>
<p>If you are in <a href="/web-development-company-badda">Badda</a>, anywhere in <a href="/web-development-company-dhaka">Dhaka</a> or elsewhere in Bangladesh, talk to us about your idea. Call or WhatsApp <a href="tel:+8801711946614">+880 1711-946614</a> or <a href="/contact">send us a message</a> — the first consultation is free.</p>
`,
    },
    {
        _id: "static-best-web-development-company-badda-dhaka",
        slug: "best-web-development-company-in-badda-dhaka-how-to-choose",
        title: "Best Web Development Company in Badda & Dhaka: How to Choose the Right Agency in 2026",
        excerpt:
            "Looking for the best web development company or agency in Badda, Dhaka? A practical checklist — portfolio, technology, SEO, AI, price and support — to choose the right website partner in Bangladesh.",
        thumbnail: "/blog/best-web-development-company-badda-dhaka.jpg",
        category: { name: "Web Development" },
        tags: ["best web development company in Dhaka", "web development agency Dhaka", "web development company in Badda", "website development Bangladesh", "AI website"],
        readingTime: 7,
        author: AUTHOR,
        createdAt: "2026-11-25T11:00:00+06:00",
        publishedAt: "2026-11-25T11:00:00+06:00",
        updatedAt: "2026-11-25T11:00:00+06:00",
        content: `
<p>Search for "best web development company in Dhaka" and you will find hundreds of agencies, freelancers and big promises. Choosing the wrong one can cost you months and a lot of money. This guide gives you a simple checklist to choose the right <strong>web development agency in Dhaka</strong> — whether you are a shop in Badda, a startup near BRAC University or a company anywhere in Bangladesh.</p>

<h2>1. Look at real work, not just a nice portfolio page</h2>
<p>Ask for links to live websites the company has built — not only screenshots. Open them on your phone. Do they load quickly on mobile data? Are they easy to use? Can you buy, book or contact the business in a few taps? A good company will happily show you working sites and tell you what they did on each one.</p>

<h2>2. Ask what technology they use — and why</h2>
<p>Modern websites built with technologies like Next.js and Node.js load fast, rank well on Google and can grow into full web applications later. Older or very cheap templates can be slow and hard to change. You don't need to be technical — just ask, "Why is this the right technology for my business?" A clear answer is a good sign.</p>

<h2>3. Custom website or template?</h2>
<p>A template can be fine for a quick start, but most growing businesses need a <strong>custom website</strong>: designed around their brand, their customers and the way they sell. At Extrain Web we build custom websites and software, so every page, form and feature fits the business instead of the other way around.</p>

<h2>4. Check SEO is included from day one</h2>
<p>A beautiful website that nobody finds on Google is wasted money. Ask the agency:</p>
<ul>
  <li>Will every page have its own title and description?</li>
  <li>Will you add structured data and a sitemap, and connect Google Search Console?</li>
  <li>Will the site be fast on mobile?</li>
  <li>Can you set up my Google Business Profile so I appear on Maps?</li>
</ul>
<p>If the answer to any of these is "that costs extra later", be careful.</p>

<h2>5. Ask about AI — but only where it helps</h2>
<p>AI chatbots, smart search and automatic replies can save time and win more customers, especially for online stores. A good <strong>web development company in Bangladesh</strong> will explain which AI feature fits your business and what it costs every month — and will tell you honestly when you don't need it yet. (Read more in our guide to <a href="/blog/ai-web-development-company-in-dhaka-bangladesh">AI web development in Dhaka</a>.)</p>

<h2>6. Local payments and Bangla support</h2>
<p>Customers in Bangladesh pay with bKash, Nagad, Rocket, cards and cash on delivery. Your e-commerce website should support the payment methods your customers already use, and your content should work in both Bangla and English.</p>

<h2>7. A clear price and a written plan</h2>
<p>Before work starts you should get a fixed quote, a list of pages and features, and a timeline. Ask what happens after launch: Who updates the site? How fast do they reply? Is hosting and domain renewal included? The best agency is not always the cheapest — it is the one whose price is clear and who is still there when you need help.</p>

<h2>8. Can you meet the team?</h2>
<p>Being able to sit with the people building your website makes a big difference. For businesses in Badda, Rampura, Banasree, Aftabnagar and Gulshan, a team in Merul Badda is close by. For clients elsewhere in Bangladesh, a quick Google Meet works just as well.</p>

<h2>Why businesses choose Extrain Web</h2>
<p>Extrain Web is a custom website and software development company in Merul Badda, Dhaka. We build business websites, <a href="/category/ecommerce">e-commerce websites in Dhaka</a>, web software and run <a href="/digital-marketing">SEO and digital marketing</a> for clients across Bangladesh. Every site is built SEO-ready, works on every phone and comes with support on WhatsApp after launch.</p>
<p>Looking for a <a href="/web-development-company-badda">web development company in Badda</a> or a <a href="/web-development-company-dhaka">web development agency in Dhaka</a>? Call or WhatsApp <a href="tel:+8801711946614">+880 1711-946614</a> (every day, 10 AM – 10 PM) or <a href="/contact">contact us</a> for a free consultation.</p>
`,
    },
    {
        _id: "static-website-development-cost-bangladesh",
        slug: "website-development-cost-in-bangladesh-2026",
        title: "Website Development Cost in Bangladesh 2026: What a Website Really Costs in Dhaka",
        excerpt:
            "How much does a website cost in Bangladesh in 2026? What changes the price, our real package prices for business and e-commerce websites, hidden costs to ask about, and how to get a fair quote in Dhaka.",
        thumbnail: "/blog/website-development-cost-bangladesh-2026.jpg",
        category: { name: "Web Development" },
        tags: ["website development cost in Bangladesh", "website price in Dhaka", "e-commerce website cost Bangladesh", "web development company in Dhaka", "Merul Badda"],
        readingTime: 6,
        author: AUTHOR,
        createdAt: "2026-11-25T15:00:00+06:00",
        publishedAt: "2026-11-25T15:00:00+06:00",
        updatedAt: "2026-11-25T15:00:00+06:00",
        content: `
<p>"How much does a website cost?" is the first question almost every client asks us. The honest answer is: it depends on what the website has to do. A five-page company website and an online store with bKash payments and stock management are very different projects. This guide explains what changes the price of <strong>website development in Bangladesh</strong>, shows our own package prices, and lists the questions to ask so you get a fair quote in Dhaka.</p>

<h2>What decides the cost of a website?</h2>
<ul>
  <li><strong>Number of pages.</strong> A simple company profile needs a few pages; a corporate or real-estate site may need many.</li>
  <li><strong>Custom design or ready layout.</strong> A design made only for your brand takes more time than adapting an existing layout.</li>
  <li><strong>Features.</strong> Online payment, product search, booking, user accounts, a blog, multiple languages — every feature adds work.</li>
  <li><strong>Admin dashboard.</strong> If you want to change text, photos, products and prices yourself, the site needs a proper dashboard.</li>
  <li><strong>Content.</strong> Do you already have text and photos, or do you need writing, product photography and graphics?</li>
  <li><strong>SEO and speed.</strong> A site built to rank on Google — fast pages, proper titles, structured data, Search Console — takes more care than a site that only looks nice.</li>
  <li><strong>Support after launch.</strong> How long the company will fix problems and help you after the site goes live.</li>
</ul>

<h2>Our website packages (at the time of writing)</h2>
<p>To make this concrete, here are the packages listed on our own site for a business website. Prices can change, so always ask for a current quote.</p>
<ul>
  <li><strong>Basic — ৳12,000:</strong> up to 5 pages, responsive design, basic SEO, contact form, 1 month support.</li>
  <li><strong>Standard — ৳25,000:</strong> up to 12 pages, admin dashboard, advanced SEO, custom design, 3 months support.</li>
  <li><strong>Premium — ৳50,000:</strong> unlimited pages, custom features, premium design, priority support, 1 year support.</li>
</ul>
<p>For an online store, our <a href="/category/ecommerce">e-commerce website packages</a> start from <strong>৳12,500</strong>, with Standard at ৳30,000 and Premium at ৳80,000 for larger stores with more features.</p>

<h2>Costs people forget to ask about</h2>
<ol>
  <li><strong>Domain name</strong> — renewed every year.</li>
  <li><strong>Hosting</strong> — where your website lives; also a yearly cost.</li>
  <li><strong>Payment gateway charges</strong> — bKash, Nagad and card payments usually take a small percentage per transaction.</li>
  <li><strong>SMS or email</strong> — order confirmations and OTPs can have their own small costs.</li>
  <li><strong>Changes after launch</strong> — ask what is free and what is charged once the support period ends.</li>
</ol>
<p>A good <strong>web development company in Dhaka</strong> tells you all of these before you pay — not after.</p>

<h2>Cheap website vs. a website that brings customers</h2>
<p>A very cheap website can cost more in the end if it is slow, breaks on mobile, can't be found on Google or has to be rebuilt after a year. When you compare quotes, compare what you get: custom design, mobile speed, SEO setup, an admin dashboard you can actually use, and real support on WhatsApp.</p>

<h2>How to get an accurate quote</h2>
<p>Send the company a short list: what your business does, which pages you need, the features you want (payments, booking, blog…), two or three websites you like, and your deadline. With this, a serious agency can give you a fixed price and a timeline instead of a guess.</p>

<h2>Get a free quote from Extrain Web</h2>
<p>Extrain Web is a custom website and software development company in Merul Badda, Dhaka. We build business websites, online stores and web software for clients across Bangladesh, with SEO included from day one. Visit our <a href="/web-development-company-badda">Badda page</a> or <a href="/web-development-company-dhaka">Dhaka page</a>, read <a href="/blog/best-web-development-company-in-badda-dhaka-how-to-choose">how to choose the right web development company</a>, or call / WhatsApp <a href="tel:+8801711946614">+880 1711-946614</a> for a free quote.</p>
`,
    },
    {
        _id: "static-ecommerce-bkash-nagad-cod-guide",
        slug: "ecommerce-website-bangladesh-bkash-nagad-cod-guide",
        title: "E-commerce Website in Bangladesh: bKash, Nagad & Cash on Delivery Setup Guide",
        excerpt:
            "Starting an online store in Bangladesh? How bKash, Nagad, card and cash on delivery work on an e-commerce website, what you need to apply, delivery and stock tips, and how to choose an e-commerce developer in Dhaka.",
        thumbnail: "/blog/ecommerce-website-bangladesh-bkash-nagad.jpg",
        category: { name: "E-commerce" },
        tags: ["ecommerce website development in Dhaka", "bKash payment gateway website", "Nagad payment website", "cash on delivery online store Bangladesh", "online shop Bangladesh"],
        readingTime: 7,
        author: AUTHOR,
        createdAt: "2026-11-25T16:00:00+06:00",
        publishedAt: "2026-11-25T16:00:00+06:00",
        updatedAt: "2026-11-25T16:00:00+06:00",
        content: `
<p>Many shops in Bangladesh start selling on Facebook — and then hit a wall: too many messages, orders lost in the inbox, and no easy way to take payment. A proper <strong>e-commerce website</strong> fixes this. Customers browse, add to cart and pay with the method they already use. This guide explains how payments work on an online store in Bangladesh and what to plan before you build one.</p>

<h2>The payment methods your customers expect</h2>
<ul>
  <li><strong>Cash on delivery (COD)</strong> — still the most trusted option for many first-time buyers. Your website should make COD easy and let you confirm orders before shipping.</li>
  <li><strong>bKash</strong> — the most familiar mobile wallet for many customers. On a website it works through a merchant payment gateway, so the customer pays without leaving the checkout.</li>
  <li><strong>Nagad</strong> — another popular mobile wallet; offering it next to bKash means fewer customers drop off at checkout.</li>
  <li><strong>Cards</strong> — Visa and Mastercard through a payment gateway, useful for corporate and higher-value orders.</li>
</ul>
<p>The best setup for most stores is simple: COD plus at least one or two digital options.</p>

<h2>What you need before adding online payments</h2>
<p>Payment providers have their own requirements and approval steps, and they can change, so check the latest with each provider. Typically you should be ready with:</p>
<ul>
  <li>a trade licence and business details;</li>
  <li>a bank account in the business name;</li>
  <li>a live website with clear product, price, delivery and refund information;</li>
  <li>contact details and a privacy policy on the site.</li>
</ul>
<p>Your web developer should build the website so it is ready for approval, and then connect the gateway once your merchant account is active.</p>

<h2>Features every online store in Bangladesh should have</h2>
<ol>
  <li><strong>Fast mobile pages</strong> — most customers shop on their phone, often on mobile data.</li>
  <li><strong>Clear delivery charges</strong> inside and outside Dhaka, shown before checkout.</li>
  <li><strong>Order management</strong> — see new orders, confirm them, print invoices and update status.</li>
  <li><strong>Stock tracking</strong> with alerts before a product runs out.</li>
  <li><strong>Courier-friendly invoices</strong> with the customer's phone and address.</li>
  <li><strong>SEO-ready product pages</strong> so people can find your products on Google, not only on Facebook.</li>
  <li><strong>Facebook Pixel and Google Analytics</strong> so your ads reach the right people.</li>
</ol>

<h2>Reduce fake and cancelled COD orders</h2>
<p>COD brings sales, but also orders that never get accepted. Simple steps help: phone or OTP confirmation, a small advance for high-value items, and blocking repeated fake numbers from the admin dashboard.</p>

<h2>How much does an e-commerce website cost?</h2>
<p>It depends on the number of products and features. At Extrain Web our <a href="/category/ecommerce">e-commerce website packages</a> start from ৳12,500. Read our full guide on <a href="/blog/website-development-cost-in-bangladesh-2026">website development cost in Bangladesh</a> for what changes the price and which costs to ask about.</p>

<h2>Build your online store with an e-commerce developer in Dhaka</h2>
<p>Extrain Web builds custom e-commerce websites with bKash, Nagad, card and cash on delivery, from our office in Merul Badda, Dhaka, for shops across Bangladesh. Every store comes with an admin dashboard, stock and order management, and SEO from day one. See our <a href="/web-development-company-dhaka">web development services in Dhaka</a> or call / WhatsApp <a href="tel:+8801711946614">+880 1711-946614</a> to plan your store.</p>
`,
    },
];

export const getStaticPost = (slug) => STATIC_POSTS.find((p) => p.slug === slug) || null;
