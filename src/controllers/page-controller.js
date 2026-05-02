const jsonPlaceholderService = require("../services/jsonplaceholder-service");

function toPositiveNumber(value, fallback) {
  const parsed = Number.parseInt(value, 10);
  return Number.isNaN(parsed) || parsed < 1 ? fallback : parsed;
}

function buildQuerySuffix(searchParams) {
  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : "";
}

exports.home = async (req, res) => {
  const [posts, users] = await Promise.all([
    jsonPlaceholderService.getPosts({ limit: 3 }),
    jsonPlaceholderService.getUsers({ limit: 3 }),
  ]);

  res.render("home", {
    title: "Home",
    heading: "Express.js + Handlebars ini di rubah",
    description:
      "Contoh ini memakai shared layout, reusable partials, dan data dari JSONPlaceholder di beberapa route.",
    featuredPosts: posts,
    featuredUsers: users,
  });
};

exports.posts = async (req, res) => {
  const page = toPositiveNumber(req.query.page, 1);
  const limit = 6;
  const search = typeof req.query.q === "string" ? req.query.q.trim() : "";
  const allPosts = await jsonPlaceholderService.getPosts();
  const filteredPosts = search
    ? allPosts.filter((post) => {
        const haystack = `${post.title} ${post.body}`.toLowerCase();
        return haystack.includes(search.toLowerCase());
      })
    : allPosts;
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / limit));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * limit;
  const posts = filteredPosts.slice(start, start + limit);
  const prevParams = new URLSearchParams();
  const nextParams = new URLSearchParams();

  if (search) {
    prevParams.set("q", search);
    nextParams.set("q", search);
  }

  if (safePage > 1) {
    prevParams.set("page", String(safePage - 1));
  }

  if (safePage < totalPages) {
    nextParams.set("page", String(safePage + 1));
  }

  res.render("posts", {
    title: "Posts",
    heading: "Latest Posts",
    description: "Daftar post diambil dari JSONPlaceholder pada route handler Express.",
    posts,
    search,
    hasPosts: posts.length > 0,
    pagination: {
      page: safePage,
      totalPages,
      hasPrev: safePage > 1,
      hasNext: safePage < totalPages,
      prevHref: `/posts${buildQuerySuffix(prevParams)}`,
      nextHref: `/posts${buildQuerySuffix(nextParams)}`,
    },
  });
};

exports.users = async (req, res) => {
  const search = typeof req.query.q === "string" ? req.query.q.trim() : "";
  const users = await jsonPlaceholderService.getUsers();
  const filteredUsers = search
    ? users.filter((user) => {
        const haystack = `${user.name} ${user.email} ${user.company.name}`.toLowerCase();
        return haystack.includes(search.toLowerCase());
      })
    : users;

  res.render("users", {
    title: "Users",
    heading: "Users Directory",
    description: "Halaman ini menampilkan data user dan link ke detail masing-masing.",
    users: filteredUsers,
    search,
    hasUsers: filteredUsers.length > 0,
  });
};

exports.userDetail = async (req, res) => {
  const userId = req.params.id;
  const [user, posts] = await Promise.all([
    jsonPlaceholderService.getUserById(userId),
    jsonPlaceholderService.getPostsByUser(userId, { limit: 4 }),
  ]);

  res.render("user-detail", {
    title: user.name,
    heading: user.name,
    description: "Detail user dan post terkait diambil dari JSONPlaceholder.",
    user,
    posts,
  });
};

exports.about = (req, res) => {
  res.render("about", {
    title: "About",
    heading: "About This Starter",
    description:
      "Route ini menunjukkan halaman statis yang tetap memakai layout dan partial yang sama.",
  });
};

exports.notFound = (req, res) => {
  res.status(404).render("404", {
    title: "Not Found",
    heading: "404 - Page not found",
    description: "Route yang diminta tidak tersedia pada project demo ini.",
  });
};
