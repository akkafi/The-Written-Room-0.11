/* ==========================================
   THE WRITTEN ROOM
   MAIN JAVASCRIPT
========================================== */


/* ==========================================
   01. SELECT ELEMENTS
========================================== */

const html = document.documentElement;

const postsGrid = document.getElementById("postsGrid");

const searchInput = document.getElementById("searchInput");
const inlineSearch = document.getElementById("inlineSearch");

const searchToggle = document.getElementById("searchToggle");
const searchPanel = document.getElementById("searchPanel");
const clearSearch = document.getElementById("clearSearch");

const filterButtons = document.querySelectorAll(".filter-btn");
const categoryDropdown = document.getElementById("categoryDropdown");
const categoryMenu = document.getElementById("categoryMenu");

const pagination = document.getElementById("pagination");
const pageNumbers = document.getElementById("pageNumbers");

const prevPage = document.getElementById("prevPage");
const nextPage = document.getElementById("nextPage");

const totalPosts = document.getElementById("totalPosts");
const resultText = document.getElementById("resultText");

const emptyState = document.getElementById("emptyState");

const popularPosts = document.getElementById("popularPosts");
const categorySummary = document.getElementById("categorySummary");

const postModal = document.getElementById("postModal");
const readModal = document.getElementById("readModal");

const postForm = document.getElementById("postForm");

const writeButton = document.getElementById("writeButton");
const closeModal = document.getElementById("closeModal");
const cancelPost = document.getElementById("cancelPost");

const closeReadModal = document.getElementById("closeReadModal");

const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navMenu = document.getElementById("navMenu");

const themeToggle = document.getElementById("themeToggle");

const newsletterForm = document.getElementById("newsletterForm");


/* ==========================================
   02. SETTINGS
========================================== */

const POSTS_PER_PAGE = 12;

const STORAGE_KEY = "theWrittenRoomPosts";

const THEME_KEY = "theWrittenRoomTheme";

// Frontend-only admin gate. This is a convenience lock, NOT secure authentication.
const ADMIN_PASSWORD = "Kafi@WrittenRoom2027";

let isAdmin = false;
let adminLogoutButton = null;

const categories = [
    "Poetry",
    "Article",
    "Islamic",
    "Life & Thoughts",
    "Technology",
    "Others"
];

const defaultImage =
    "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80";


/* ==========================================
   03. SAMPLE POSTS
========================================== */

const samplePosts = [

    {
        id: 1,
        title: "কাঠগোলাপে কিছু কথা",
        category: "Poetry",
        excerpt: "যদি কোনোদিন হারিয়ে যাই, খুঁজে নিও কাঠগোলাপে...",
        content: `যদি কোনোদিন হারিয়ে যাই, খুঁজে নিও কাঠগোলাপে।

কোনো এক নির্জন দুপুরে, গাছের নিচে পড়ে থাকা সাদা পাপড়িগুলোর ভিড়ে।

হয়তো কোনো ফুলের গায়ে লেগে থাকবে আমার না-বলা কথারা। কোনো পাপড়ির নরম ছোঁয়ায় খুঁজে পাবে আমার ফেলে যাওয়া অনুভূতিগুলো।

আমার ছোট্ট বাগানের কাঠগোলাপগুলোকে একটু যত্ন করে রেখো। সেখানে হয়তো আমার অনেক বিকেল জমা আছে।

কিছু মানুষ চলে গেলেও তাদের অনুভূতি থেকে যায়।`,
        image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=80",
        date: "2026-12-28T14:30:00",
        featured: true,
        status: "published"
    },

    {
        id: 2,
        title: "জীবনের পথচলায় আল্লাহর ওপর ভরসা",
        category: "Islamic",
        excerpt: "জীবন যতই কঠিন হোক, আল্লাহর রহমত সবসময় আমাদের সঙ্গে...",
        content: `মানুষের জীবন কখনো একই রকম থাকে না। কখনো আনন্দ আসে, কখনো আসে পরীক্ষা।

কিন্তু একজন মুমিনের সবচেয়ে বড় শক্তি হলো আল্লাহর ওপর ভরসা।

আল্লাহ বলেন:

"আর যে আল্লাহর ওপর ভরসা করে, তিনিই তার জন্য যথেষ্ট।"

— সূরা আত-তালাক, আয়াত ৩।

তাই জীবনের প্রতিটি কঠিন মুহূর্তে আল্লাহর কাছে ফিরে যাওয়া উচিত।`,
        image: "https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=900&q=80",
        date: "2026-12-25T09:20:00",
        featured: true,
        status: "published"
    },

    {
        id: 3,
        title: "একজন শান্ত মানুষের গল্প",
        category: "Article",
        excerpt: "বাহিরের নীরবতা নয়, মানুষের ভেতরের শান্তিই আসল...",
        content: `কিছু মানুষ খুব বেশি কথা বলে না।

তারা সবসময় নিজেদের অনুভূতি প্রকাশ করে না। তবুও তাদের ভেতরে থাকে অনেক গল্প।

একজন শান্ত মানুষ মানেই যে তার জীবনে কোনো ঝড় নেই, এমন নয়।

অনেক সময় সবচেয়ে নীরব মানুষটির ভেতরেই সবচেয়ে বেশি গল্প জমে থাকে।`,
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80",
        date: "2026-12-22T11:45:00",
        featured: true,
        status: "published"
    },

    {
        id: 4,
        title: "একদিন তুমি, একদিন আমি",
        category: "Life & Thoughts",
        excerpt: "সময় বদলায়, মানুষ বদলায়, কিন্তু কিছু স্মৃতি থেকে যায়...",
        content: `একদিন তুমি, একদিন আমি।

হয়তো কোনো এক বিকেলে আবার দেখা হবে। তখন হয়তো আমাদের অনেক কথা জমে থাকবে।

জীবন সবসময় আমাদের ইচ্ছেমতো চলে না। তবুও কিছু সুন্দর মুহূর্ত আমাদের মনে থেকে যায়।

সেই স্মৃতিগুলোই কখনো কখনো জীবনের সবচেয়ে সুন্দর অধ্যায় হয়ে ওঠে।`,
        image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=80",
        date: "2026-12-20T16:10:00",
        featured: true,
        status: "published"
    },

    {
        id: 5,
        title: "প্রযুক্তির নতুন দিগন্ত",
        category: "Technology",
        excerpt: "প্রযুক্তি প্রতিনিয়ত আমাদের জীবনকে নতুনভাবে সাজাচ্ছে...",
        content: `বর্তমান পৃথিবীতে প্রযুক্তির প্রভাব সর্বত্র।

যোগাযোগ থেকে শুরু করে শিক্ষা, চিকিৎসা, গবেষণা এবং দৈনন্দিন কাজ—সব জায়গায় প্রযুক্তি গুরুত্বপূর্ণ ভূমিকা রাখছে।

তবে প্রযুক্তির সঠিক ব্যবহার এবং নিরাপত্তা সম্পর্কে সচেতন হওয়াও সমান গুরুত্বপূর্ণ।`,
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
        date: "2026-12-18T10:00:00",
        featured: false,
        status: "published"
    },

    {
        id: 6,
        title: "নির্জন দুপুরের কিছু অনুভূতি",
        category: "Poetry",
        excerpt: "কিছু দুপুর শব্দ ছাড়াই অনেক কথা বলে যায়...",
        content: `কিছু দুপুর খুব অদ্ভুত হয়।

চারপাশে সবকিছু স্বাভাবিক থাকে, অথচ মন কোথায় যেন হারিয়ে যায়।

জানালার পাশে বসে থাকা, দূরের আকাশ দেখা আর পুরোনো কিছু স্মৃতি মনে পড়া—এসবের মধ্যেও এক ধরনের সৌন্দর্য আছে।`,
        image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=900&q=80",
        date: "2026-12-16T13:30:00",
        featured: false,
        status: "published"
    },

    {
        id: 7,
        title: "জ্ঞান অর্জনের গুরুত্ব",
        category: "Article",
        excerpt: "জ্ঞান মানুষের চিন্তাকে প্রসারিত করে এবং জীবনকে আলোকিত করে...",
        content: `জ্ঞান অর্জন মানুষের জীবনের একটি গুরুত্বপূর্ণ অংশ।

প্রতিদিন নতুন কিছু শেখার মাধ্যমে মানুষ নিজের চিন্তাভাবনা এবং দক্ষতা উন্নত করতে পারে।

শিক্ষা শুধু পরীক্ষায় ভালো ফল করার জন্য নয়। এটি মানুষকে সঠিক সিদ্ধান্ত নিতে সাহায্য করে।`,
        image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=80",
        date: "2026-12-14T08:15:00",
        featured: false,
        status: "published"
    },

    {
        id: 8,
        title: "সবরের সৌন্দর্য",
        category: "Islamic",
        excerpt: "সবর মানে শুধু অপেক্ষা নয়, আল্লাহর সিদ্ধান্তে সন্তুষ্ট থাকা...",
        content: `সবর মানুষের জীবনের একটি মহৎ গুণ।

কঠিন সময়েও ধৈর্য ধরে আল্লাহর ওপর ভরসা রাখা একজন মুমিনের গুরুত্বপূর্ণ বৈশিষ্ট্য।

প্রতিটি পরীক্ষার মধ্যেই আমাদের জন্য শিক্ষা রয়েছে।`,
        image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80",
        date: "2026-12-12T15:40:00",
        featured: false,
        status: "published"
    },

    {
        id: 9,
        title: "প্রকৃতির কাছে ফিরে যাওয়া",
        category: "Life & Thoughts",
        excerpt: "সবুজের মাঝে হারিয়ে গেলে মন যেন একটু শান্তি খুঁজে পায়...",
        content: `কখনো কখনো মানুষের খুব বেশি কিছু প্রয়োজন হয় না।

একটু খোলা আকাশ, সবুজ গাছপালা, পাখির ডাক আর পরিচিত কোনো পথ।

প্রকৃতির কাছে গেলে মনে হয়, পৃথিবী এখনো অনেক সুন্দর।`,
        image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=80",
        date: "2026-12-10T12:25:00",
        featured: false,
        status: "published"
    },

    {
        id: 10,
        title: "ওয়েব ডেভেলপমেন্টের প্রথম ধাপ",
        category: "Technology",
        excerpt: "HTML, CSS এবং JavaScript দিয়ে শুরু হয় ওয়েব তৈরির যাত্রা...",
        content: `ওয়েব ডেভেলপমেন্ট শেখার প্রথম ধাপ হলো HTML, CSS এবং JavaScript সম্পর্কে জানা।

HTML একটি ওয়েবপেজের কাঠামো তৈরি করে।

CSS ওয়েবপেজকে সুন্দরভাবে সাজায়।

JavaScript ওয়েবপেজে ইন্টারঅ্যাকটিভ আচরণ যোগ করে।`,
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
        date: "2026-12-08T09:45:00",
        featured: false,
        status: "published"
    },

    {
        id: 11,
        title: "বৃষ্টিভেজা বিকেলের গল্প",
        category: "Poetry",
        excerpt: "বৃষ্টির শব্দে কখনো পুরোনো স্মৃতিরাও ফিরে আসে...",
        content: `বৃষ্টিভেজা বিকেলগুলোতে কেমন যেন অন্যরকম অনুভূতি কাজ করে।

জানালার পাশে বসে বৃষ্টির শব্দ শুনতে শুনতে মনে পড়ে যায় কত শত কথা।

কিছু স্মৃতি বৃষ্টির মতোই হঠাৎ এসে মন ভিজিয়ে দিয়ে যায়।`,
        image: "https://images.unsplash.com/photo-1519692933481-e162a57d6721?auto=format&fit=crop&w=900&q=80",
        date: "2026-12-06T17:00:00",
        featured: false,
        status: "published"
    },

    {
        id: 12,
        title: "নিজেকে জানার প্রয়োজন",
        category: "Article",
        excerpt: "নিজেকে বোঝার মধ্য দিয়েই শুরু হয় সত্যিকারের পরিবর্তন...",
        content: `নিজেকে জানা মানুষের জীবনের অন্যতম গুরুত্বপূর্ণ শিক্ষা।

আমাদের শক্তি, দুর্বলতা, আগ্রহ এবং লক্ষ্য সম্পর্কে পরিষ্কার ধারণা থাকা প্রয়োজন।

নিজেকে বোঝার চেষ্টা করলে জীবনের সিদ্ধান্তগুলো আরও সহজ হয়ে ওঠে।`,
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
        date: "2026-12-04T11:10:00",
        featured: false,
        status: "published"
    },

    {
        id: 13,
        title: "এক মুঠো আকাশ",
        category: "Poetry",
        excerpt: "আকাশের দিকে তাকিয়ে কত কথা যে মনে পড়ে...",
        content: `এক মুঠো আকাশ কখনো মানুষের সমস্ত ক্লান্তি ভুলিয়ে দিতে পারে।

কিছু স্বপ্ন থাকে দূরের নীল আকাশের মতো, কাছে যেতে ইচ্ছে করে, অথচ পথ খুঁজে পাওয়া যায় না।`,
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80",
        date: "2026-12-02T14:00:00",
        featured: false,
        status: "published"
    },

    {
        id: 14,
        title: "সময় এবং মানুষের পরিবর্তন",
        category: "Life & Thoughts",
        excerpt: "সময় অনেক কিছু বদলে দেয়, শুধু কিছু অনুভূতি থেকে যায়...",
        content: `সময় কখনো থেমে থাকে না।

মানুষের চিন্তা, সম্পর্ক এবং জীবনের পরিস্থিতি বদলে যায়।

কিন্তু কিছু অভিজ্ঞতা আমাদের এমনভাবে গড়ে দেয়, যা কখনো ভুলে যাওয়া সম্ভব নয়।`,
        image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80",
        date: "2026-11-30T16:20:00",
        featured: false,
        status: "published"
    },

    {
        id: 15,
        title: "সুন্দর একটি অভ্যাস",
        category: "Others",
        excerpt: "প্রতিদিন কিছু সময় নিজের জন্য রাখা প্রয়োজন...",
        content: `প্রতিদিন কিছু সময় বই পড়া, লেখা কিংবা নতুন কিছু শেখার জন্য রাখা ভালো।

ছোট ছোট অভ্যাসই একসময় জীবনে বড় পরিবর্তন নিয়ে আসে।`,
        image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=900&q=80",
        date: "2026-11-28T10:45:00",
        featured: false,
        status: "published"
    },

    {
        id: 16,
        title: "শব্দের ভেতরে একটি পৃথিবী",
        category: "Article",
        excerpt: "প্রতিটি লেখার পেছনে থাকে একেকটি অদেখা পৃথিবী...",
        content: `একটি লেখা কখনো কখনো একটি সম্পূর্ণ পৃথিবী তৈরি করতে পারে।

সেখানে থাকে মানুষের চিন্তা, অনুভূতি, স্বপ্ন এবং অভিজ্ঞতা।

শব্দের শক্তি এখানেই।`,
        image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=80",
        date: "2026-11-25T09:30:00",
        featured: false,
        status: "published"
    },

    {
        id: 17,
        title: "কিছু বিকেল শুধু অনুভবের জন্য",
        category: "Article",
        excerpt: "কিছু বিকেল শুধু অনুভবের জন্য...",
        content: `জীবনে এমন কিছু মুহূর্ত আসে, যখন খুব বেশি কিছু পাওয়ার প্রয়োজন হয় না। এক কাপ চা, জানালার পাশে বসে থাকা, দূরের আকাশে মেঘের আনাগোনা আর একটুখানি নির্জনতা—এতটুকুতেই যেন মন ভরে যায়।

আমরা প্রতিদিন কত কিছুর পেছনে ছুটে চলি। কত স্বপ্ন, কত অপেক্ষা, কত না-পাওয়া নিয়ে ব্যস্ত থাকি। অথচ জীবনের সবচেয়ে সুন্দর মুহূর্তগুলো হয়তো আমাদের পাশেই পড়ে থাকে, শুধু একটু থেমে সেগুলো অনুভব করার অবকাশটুকু হয় না।

আমার মনে হয়, জীবন মানেই শুধু বড় কিছু অর্জন করা নয়। কখনো কখনো ছোট্ট কোনো আনন্দে হাসতে পারা, প্রিয় কোনো স্মৃতিকে যত্ন করে আগলে রাখা কিংবা বিকেলের নরম আলোয় নিজের সঙ্গে কিছুটা সময় কাটানোও একধরনের সুন্দর প্রাপ্তি।

তাই সবকিছুর মাঝে একটু থেমে যেও। নিজের জন্য কিছু সময় রেখো। কারণ দিনশেষে জীবনের গল্পগুলো বড় বড় অর্জনে নয়, বরং ছোট ছোট অনুভূতির মাঝেই সবচেয়ে সুন্দর হয়ে থাকে।

কিছু বিকেল আসলে কোথাও যাওয়ার জন্য নয়, কিছু বিকেল শুধু নিজের হয়ে থাকার জন্য।`,
        image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=80",
        date: "2026-11-25T09:30:00",
        featured: false,
        status: "published"
    }
];


/* ==========================================
   04. STORAGE
========================================== */

function loadPosts() {

    try {

        const stored = localStorage.getItem(STORAGE_KEY);

        if (stored === null) {
            return [...samplePosts];
        }

        const data = JSON.parse(stored);

        if (!Array.isArray(data)) {
            throw new Error("Invalid post data");
        }

        return data;

    } catch (error) {

        console.error("Post loading error:", error);

        return [...samplePosts];

    }

}

let posts = loadPosts();


function savePosts() {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(posts)
        );

        return true;

    } catch (error) {

        console.error("Storage error:", error);

        alert("পোস্ট সংরক্ষণ করা যায়নি। Storage space পরীক্ষা করো।");

        return false;

    }

}


/* ==========================================
   05. APPLICATION STATE
========================================== */

let currentPage = 1;

let activeCategory = "All";

let searchTerm = "";

let editingPostId = null;


/* ==========================================
   06. HELPER FUNCTIONS
========================================== */

function escapeHTML(value) {

    return String(value ?? "").replace(
        /[&<>"']/g,
        character => {

            const entities = {

                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"

            };

            return entities[character];

        }
    );

}


function formatDate(dateString) {

    const date = new Date(dateString);

    if (Number.isNaN(date.getTime())) {
        return "Date unavailable";
    }

    return date.toLocaleDateString("en-GB", {

        day: "2-digit",
        month: "short",
        year: "numeric"

    });

}


function formatTime(dateString) {

    const date = new Date(dateString);

    if (Number.isNaN(date.getTime())) {
        return "Time unavailable";
    }

    return date.toLocaleTimeString("en-US", {

        hour: "2-digit",
        minute: "2-digit",
        hour12: true

    });

}


function getCategoryIcon(category) {

    const icons = {

        Poetry: "fa-feather",
        Article: "fa-file-lines",
        Islamic: "fa-mosque",
        "Life & Thoughts": "fa-heart",
        Technology: "fa-laptop",
        Others: "fa-ellipsis"

    };

    return icons[category] || "fa-folder";

}


function getPublishedPosts() {

    return posts
        .filter(post => post.status === "published")
        .sort((a, b) => new Date(b.date) - new Date(a.date));

}


function getPostsForCurrentView() {

    const visiblePosts = isAdmin
        ? posts
        : posts.filter(post => post.status === "published");

    return visiblePosts.sort(
        (a, b) => new Date(b.date) - new Date(a.date)
    );

}


/* ==========================================
   07. FILTER SYSTEM
========================================== */

function getFilteredPosts() {

    return getPostsForCurrentView().filter(post => {

        const categoryMatch =
            activeCategory === "All" ||
            post.category === activeCategory;

        const searchableText = [

            post.title,
            post.category,
            post.excerpt,
            post.content

        ].join(" ").toLocaleLowerCase();

        const searchMatch = searchableText.includes(
            searchTerm.toLocaleLowerCase()
        );

        return categoryMatch && searchMatch;

    });

}


function setCategory(category) {

    activeCategory = category;

    currentPage = 1;

    filterButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.category === category
        );

    });

    renderAll();

}


/* ==========================================
   08. POST CARD
========================================== */

function createPostCard(post) {

    const card = document.createElement("article");

    card.className = "post-card";

    const image = escapeHTML(post.image || defaultImage);

    card.innerHTML = `

        <div class="post-image">

            <img
                src="${image}"
                alt="${escapeHTML(post.title)}"
                loading="lazy"
                onerror="this.src='${defaultImage}'"
            >

            <span class="post-category">

                <i class="fa-solid ${getCategoryIcon(post.category)}"></i>

                ${escapeHTML(post.category)}

            </span>

        </div>


        <div class="post-body">

            <h3 class="post-title">

                ${escapeHTML(post.title)}

            </h3>

            <p class="post-excerpt">

                ${escapeHTML(post.excerpt)}

            </p>


            <div class="post-footer">

                <div class="post-meta">

                    <span>

                        <i class="fa-regular fa-calendar"></i>

                        ${formatDate(post.date)}

                    </span>

                    <span>

                        <i class="fa-regular fa-clock"></i>

                        ${formatTime(post.date)}

                    </span>

                </div>


                <button
                    class="read-post-btn"
                    data-action="read"
                    data-id="${post.id}"
                    type="button"
                >

                    <span>Read More</span>

                    <i class="fa-solid fa-arrow-right"></i>

                </button>

            </div>

            ${isAdmin ? `
                <div class="admin-post-controls">

                    <span class="admin-post-status ${post.status === "hidden" ? "is-hidden" : "is-published"}">
                        ${post.status === "hidden" ? "Hidden" : "Published"}
                    </span>

                    <div class="admin-post-actions">

                        <button
                            type="button"
                            data-action="edit"
                            data-id="${post.id}"
                            aria-label="Edit post"
                        >
                            <i class="fa-solid fa-pen"></i> Edit
                        </button>

                        <button
                            type="button"
                            data-action="visibility"
                            data-id="${post.id}"
                            aria-label="Hide or publish post"
                        >
                            <i class="fa-solid ${post.status === "published" ? "fa-eye-slash" : "fa-eye"}"></i>
                            ${post.status === "published" ? "Hide" : "Publish"}
                        </button>

                        <button
                            type="button"
                            class="admin-delete-btn"
                            data-action="delete"
                            data-id="${post.id}"
                            aria-label="Delete post"
                        >
                            <i class="fa-solid fa-trash"></i> Delete
                        </button>

                    </div>

                </div>
            ` : ""}

        </div>

    `;

    return card;

}


/* ==========================================
   09. RENDER POSTS
========================================== */

function renderPosts() {

    const filteredPosts = getFilteredPosts();

    const totalPages = Math.ceil(
        filteredPosts.length / POSTS_PER_PAGE
    );

    if (currentPage > totalPages && totalPages > 0) {
        currentPage = totalPages;
    }

    const start = (currentPage - 1) * POSTS_PER_PAGE;

    const currentPosts = filteredPosts.slice(
        start,
        start + POSTS_PER_PAGE
    );

    postsGrid.innerHTML = "";

    currentPosts.forEach(post => {

        postsGrid.appendChild(
            createPostCard(post)
        );

    });

    emptyState.hidden = filteredPosts.length !== 0;

    pagination.hidden = filteredPosts.length === 0;

    totalPosts.textContent =
        `${getPostsForCurrentView().length} Posts`;

    resultText.textContent =
        `Showing ${currentPosts.length} of ${filteredPosts.length} posts`;

    renderPagination(totalPages);

}


/* ==========================================
   10. PAGINATION
========================================== */

function renderPagination(totalPages) {

    pageNumbers.innerHTML = "";

    prevPage.disabled = currentPage <= 1;

    nextPage.disabled =
        currentPage >= totalPages;

    for (let page = 1; page <= totalPages; page++) {

        const button = document.createElement("button");

        button.type = "button";

        button.className = "page-number";

        button.textContent = page;

        if (page === currentPage) {

            button.classList.add("active");

            button.setAttribute("aria-current", "page");

        }

        button.addEventListener("click", () => {

            currentPage = page;

            renderPosts();

            document.getElementById("posts").scrollIntoView({
                behavior: "smooth"
            });

        });

        pageNumbers.appendChild(button);

    }

}


prevPage.addEventListener("click", () => {

    if (currentPage > 1) {

        currentPage--;

        renderPosts();

    }

});


nextPage.addEventListener("click", () => {

    const totalPages = Math.ceil(
        getFilteredPosts().length / POSTS_PER_PAGE
    );

    if (currentPage < totalPages) {

        currentPage++;

        renderPosts();

    }

});


/* ==========================================
   11. SEARCH SYSTEM
========================================== */

function updateSearch(value) {

    searchTerm = value.trim();

    searchInput.value = value;

    inlineSearch.value = value;

    currentPage = 1;

    renderPosts();

}


searchInput.addEventListener("input", event => {

    updateSearch(event.target.value);

});


inlineSearch.addEventListener("input", event => {

    updateSearch(event.target.value);

});


searchToggle.addEventListener("click", () => {

    searchPanel.classList.toggle("show");

    if (searchPanel.classList.contains("show")) {

        searchInput.focus();

    }

});


clearSearch.addEventListener("click", () => {

    updateSearch("");

    searchInput.focus();

});


/* ==========================================
   12. CATEGORY FILTER
========================================== */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        setCategory(button.dataset.category);

    });

});


categoryMenu.querySelectorAll("button").forEach(button => {

    button.addEventListener("click", () => {

        setCategory(button.dataset.category);

        categoryDropdown.closest(".nav-dropdown")
            .classList.remove("open");

        navMenu.classList.remove("open");

    });

});


document.querySelectorAll("[data-footer-category]")
.forEach(link => {

    link.addEventListener("click", () => {

        setCategory(link.dataset.footerCategory);

    });

});


document.getElementById("resetFilter")
.addEventListener("click", () => {

    updateSearch("");

    setCategory("All");

});


/* ==========================================
   13. POPULAR POSTS
========================================== */

function renderPopularPosts() {

    popularPosts.innerHTML = "";

    const popular = getPublishedPosts()
        .slice(0, 5);

    popular.forEach((post, index) => {

        const button = document.createElement("button");

        button.type = "button";

        button.className = "popular-item";

        button.innerHTML = `

            <span class="popular-number">
                ${String(index + 1).padStart(2, "0")}
            </span>

            <span>
                ${escapeHTML(post.title)}
            </span>

        `;

        button.addEventListener("click", () => {

            openFullPost(post.id);

        });

        popularPosts.appendChild(button);

    });

}


/* ==========================================
   14. CATEGORY SUMMARY
========================================== */

function renderCategorySummary() {

    categorySummary.innerHTML = "";

    categories.forEach(category => {

        const count = getPublishedPosts().filter(
            post => post.category === category
        ).length;

        const button = document.createElement("button");

        button.type = "button";

        button.innerHTML = `

            <span>

                <i class="fa-solid ${getCategoryIcon(category)}"></i>

                ${escapeHTML(category)}

            </span>

            <span class="category-count">${count}</span>

        `;

        button.addEventListener("click", () => {

            setCategory(category);

            document.getElementById("posts").scrollIntoView({
                behavior: "smooth"
            });

        });

        categorySummary.appendChild(button);

    });

}


/* ==========================================
   15. RENDER ALL
========================================== */

function renderAll() {

    renderPosts();

    renderPopularPosts();

    renderCategorySummary();

}


/* ==========================================
   16. CREATE POST MODAL
========================================== */

function openCreateModal() {

    if (!isAdmin) {
        alert("শুধু Admin পোস্ট তৈরি করতে পারবে।");
        return;
    }

    editingPostId = null;

    postForm.reset();

    document.getElementById("modalTitle").textContent =
        "Create a New Post";

    document.getElementById("publishButton").innerHTML = `

        <i class="fa-solid fa-paper-plane"></i>

        Publish Post

    `;

    postModal.hidden = false;

    document.body.classList.add("modal-open");

    document.getElementById("postTitle").focus();

}


function closeCreateModal() {

    postModal.hidden = true;

    document.body.classList.remove("modal-open");

    editingPostId = null;

    postForm.reset();

}


function updateAdminInterface() {

    writeButton.innerHTML = isAdmin
        ? '<i class="fa-solid fa-pen-to-square"></i><span>Write a Post</span>'
        : '<i class="fa-solid fa-lock"></i><span>Admin Login</span>';

    if (isAdmin && !adminLogoutButton) {

        adminLogoutButton = document.createElement("button");

        adminLogoutButton.type = "button";

        adminLogoutButton.className = "admin-logout-btn";

        adminLogoutButton.innerHTML =
            '<i class="fa-solid fa-right-from-bracket"></i><span>Logout</span>';

        adminLogoutButton.addEventListener("click", logoutAdmin);

        writeButton.parentElement.insertBefore(
            adminLogoutButton,
            writeButton.nextSibling
        );

    }

    if (!isAdmin && adminLogoutButton) {

        adminLogoutButton.remove();

        adminLogoutButton = null;

    }

    renderAll();

}


function loginAdmin() {

    const enteredPassword = window.prompt("Admin password দিন:");

    if (enteredPassword === null) return false;

    if (enteredPassword !== ADMIN_PASSWORD) {

        alert("ভুল পাসওয়ার্ড। Admin access দেওয়া হয়নি।");

        return false;

    }

    isAdmin = true;

    updateAdminInterface();

    alert("Admin Login সফল হয়েছে। এখন পোস্ট পরিচালনা করতে পারবে।");

    return true;

}


function logoutAdmin() {

    isAdmin = false;

    closeCreateModal();

    closeFullPost();

    updateAdminInterface();

    alert("Admin Logout সম্পন্ন হয়েছে।");

}


writeButton.addEventListener("click", () => {

    if (!isAdmin && !loginAdmin()) return;

    openCreateModal();

});


closeModal.addEventListener("click", closeCreateModal);

cancelPost.addEventListener("click", closeCreateModal);


/* ==========================================
   17. CREATE / EDIT POST
========================================== */

postForm.addEventListener("submit", event => {

    event.preventDefault();

    if (!isAdmin) {

        alert("Admin ছাড়া পোস্ট প্রকাশ বা আপডেট করা যাবে না।");

        closeCreateModal();

        return;

    }

    const title = document.getElementById("postTitle")
        .value.trim();

    const category = document.getElementById("postCategory")
        .value;

    const image = document.getElementById("postImage")
        .value.trim();

    const excerpt = document.getElementById("postExcerpt")
        .value.trim();

    const content = document.getElementById("postContent")
        .value.trim();

    const featured = document.getElementById("postFeatured")
        .checked;


    if (!title || !category || !excerpt || !content) {

        alert("Please fill in all required fields.");

        return;

    }


    if (!categories.includes(category)) {

        alert("Please select a valid category.");

        return;

    }


    if (editingPostId !== null) {

        const existingPost = posts.find(
            post => post.id === editingPostId
        );

        if (!existingPost) return;

        existingPost.title = title;

        existingPost.category = category;

        existingPost.image = image || defaultImage;

        existingPost.excerpt = excerpt;

        existingPost.content = content;

        existingPost.featured = featured;

        if (!savePosts()) return;

        alert("Post updated successfully!");

    } else {

        const newPost = {

            id: Date.now(),

            title,

            category,

            image: image || defaultImage,

            excerpt,

            content,

            featured,

            date: new Date().toISOString(),

            status: "published"

        };

        posts.unshift(newPost);

        if (!savePosts()) {

            posts.shift();

            return;

        }

        alert("Your post has been published!");

    }


    closeCreateModal();

    currentPage = 1;

    updateSearch("");

    setCategory("All");

    renderAll();

    document.getElementById("posts").scrollIntoView({
        behavior: "smooth"
    });

});


/* ==========================================
   18. FULL POST READER
========================================== */

function openFullPost(id) {

    const post = posts.find(
        item => item.id === id &&
        (isAdmin || item.status === "published")
    );

    if (!post) return;

    const fullPostContent = document.getElementById(
        "fullPostContent"
    );

    const paragraphs = String(post.content)
        .split(/\n\s*\n/)
        .map(paragraph => {

            return `<p>${escapeHTML(paragraph)}</p>`;

        })
        .join("");


    fullPostContent.innerHTML = `

        <img
            class="full-post-image"
            src="${escapeHTML(post.image || defaultImage)}"
            alt="${escapeHTML(post.title)}"
        >

        <div class="full-post-body">

            <span class="full-post-category">

                <i class="fa-solid ${getCategoryIcon(post.category)}"></i>

                ${escapeHTML(post.category)}

            </span>

            <h1 class="full-post-title">

                ${escapeHTML(post.title)}

            </h1>

            <div class="full-post-meta">

                <span>

                    <i class="fa-regular fa-calendar"></i>

                    ${formatDate(post.date)}

                </span>

                <span>

                    <i class="fa-regular fa-clock"></i>

                    ${formatTime(post.date)}

                </span>

            </div>

            <div class="full-post-text">

                ${paragraphs}

            </div>

        </div>

    `;


    readModal.hidden = false;

    document.body.classList.add("modal-open");

}


function closeFullPost() {

    readModal.hidden = true;

    document.body.classList.remove("modal-open");

}


closeReadModal.addEventListener("click", closeFullPost);


postsGrid.addEventListener("click", event => {

    const button = event.target.closest("[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);

    const action = button.dataset.action;

    if (action === "read") {

        openFullPost(id);

        return;

    }

    if (!isAdmin) {

        alert("এই কাজটি শুধু Admin করতে পারবে।");

        return;

    }

    if (action === "edit") editPost(id);

    if (action === "delete") deletePost(id);

    if (action === "visibility") togglePostVisibility(id);

});


/* ==========================================
   19. EDIT POST
========================================== */

function editPost(id) {

    if (!isAdmin) return;

    const post = posts.find(item => item.id === id);

    if (!post) return;

    editingPostId = id;

    document.getElementById("postTitle").value = post.title;

    document.getElementById("postCategory").value = post.category;

    document.getElementById("postImage").value =
        post.image === defaultImage ? "" : post.image;

    document.getElementById("postExcerpt").value = post.excerpt;

    document.getElementById("postContent").value = post.content;

    document.getElementById("postFeatured").checked =
        Boolean(post.featured);

    document.getElementById("modalTitle").textContent =
        "Edit Your Post";

    document.getElementById("publishButton").innerHTML = `

        <i class="fa-solid fa-floppy-disk"></i>

        Save Changes

    `;

    postModal.hidden = false;

    document.body.classList.add("modal-open");

}


/* ==========================================
   20. DELETE POST
========================================== */

function deletePost(id) {

    if (!isAdmin) return;

    const post = posts.find(item => item.id === id);

    if (!post) return;

    const confirmed = confirm(
        `Are you sure you want to delete "${post.title}"?`
    );

    if (!confirmed) return;

    const previousPosts = [...posts];

    posts = posts.filter(item => item.id !== id);

    if (!savePosts()) {

        posts = previousPosts;

        return;

    }

    renderAll();

}


/* ==========================================
   21. HIDE / PUBLISH POST
========================================== */

function togglePostVisibility(id) {

    if (!isAdmin) return;

    const post = posts.find(item => item.id === id);

    if (!post) return;

    const previousStatus = post.status;

    post.status =
        previousStatus === "published"
            ? "hidden"
            : "published";

    if (!savePosts()) {

        post.status = previousStatus;

        return;

    }

    renderAll();

}


/* ==========================================
   22. THEME
========================================== */

function applyTheme(theme) {

    html.dataset.theme = theme;

    try {

        localStorage.setItem(THEME_KEY, theme);

    } catch (error) {

        console.error("Theme storage error:", error);

    }

}


function initializeTheme() {

    try {

        const savedTheme = localStorage.getItem(THEME_KEY);

        applyTheme(
            savedTheme === "dark" ? "dark" : "light"
        );

    } catch {

        applyTheme("light");

    }

}


themeToggle.addEventListener("click", () => {

    const nextTheme =
        html.dataset.theme === "dark"
            ? "light"
            : "dark";

    applyTheme(nextTheme);

});


/* ==========================================
   23. MOBILE NAVIGATION
========================================== */

mobileMenuBtn.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("open");

    mobileMenuBtn.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    mobileMenuBtn.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

});


navMenu.querySelectorAll(
    'a[href^="#"]'
).forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("open");

        mobileMenuBtn.setAttribute("aria-expanded", "false");

        mobileMenuBtn.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    });

});


categoryDropdown.addEventListener("click", () => {

    categoryDropdown.closest(".nav-dropdown")
        .classList.toggle("open");

});


document.addEventListener("click", event => {

    const dropdown = categoryDropdown.closest(".nav-dropdown");

    if (!dropdown.contains(event.target)) {

        dropdown.classList.remove("open");

    }

});


/* ==========================================
   24. NEWSLETTER
========================================== */

newsletterForm.addEventListener("submit", event => {

    event.preventDefault();

    const email = document.getElementById(
        "newsletterEmail"
    ).value.trim();

    if (!email) return;

    alert(
        "Thank you for subscribing! Newsletter backend integration is required to receive emails."
    );

    newsletterForm.reset();

});


/* ==========================================
   25. FOOTER YEAR
========================================== */

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


/* ==========================================
   26. MODAL BACKDROP
========================================== */

[postModal, readModal].forEach(modal => {

    modal.addEventListener("click", event => {

        if (event.target === modal) {

            if (modal === postModal) {

                closeCreateModal();

            } else {

                closeFullPost();

            }

        }

    });

});


document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        if (!postModal.hidden) {

            closeCreateModal();

        }

        if (!readModal.hidden) {

            closeFullPost();

        }

    }

});


/* ==========================================
   27. INITIALIZE WEBSITE
========================================== */

initializeTheme();

updateAdminInterface();


/* ==========================================
   HERO BACKGROUND SLIDER
========================================== */

const heroSection = document.querySelector(".hero");

const heroImages = [

    "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=2000&q=85",

    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=2000&q=85",

    "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=2000&q=85",

    "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=2000&q=85",

    "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=2000&q=85"

];

let heroImageIndex = 0;

heroImages.forEach(src => {

    const image = new Image();

    image.src = src;

});


function changeHeroImage() {

    if (!heroSection) return;

    heroImageIndex =
        (heroImageIndex + 1) % heroImages.length;

    heroSection.style.backgroundImage =
        `url("${heroImages[heroImageIndex]}")`;

}


if (heroSection) {

    setInterval(changeHeroImage, 3500);

}