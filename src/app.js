const path = require("path");
const express = require("express");
const { engine } = require("express-handlebars");
const pageController = require("./controllers/page-controller");

const app = express();
const PORT = process.env.PORT || 3000;
const navigation = [
  { label: "Home", href: "/" },
  { label: "Posts", href: "/posts" },
  { label: "Users", href: "/users" },
  { label: "About", href: "/about" },
];

app.engine(
  "hbs",
  engine({
    extname: ".hbs",
    defaultLayout: "main",
    partialsDir: path.join(__dirname, "views", "partials"),
    helpers: {
      isActive(currentPath, href) {
        return currentPath === href;
      },
    },
  })
);

app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "..", "public")));

app.use((req, res, next) => {
  res.locals.siteTitle = "Express Handlebars Demo";
  res.locals.navigation = navigation;
  res.locals.currentPath = req.path;
  res.locals.currentYear = new Date().getFullYear();
  next();
});

app.get("/", pageController.home);
app.get("/posts", pageController.posts);
app.get("/users", pageController.users);
app.get("/users/:id", pageController.userDetail);
app.get("/about", pageController.about);
app.use(pageController.notFound);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render("error", {
    title: "Server Error",
    heading: "Something went wrong",
    description:
      "Permintaan ke service eksternal gagal atau terjadi error saat rendering halaman.",
    errorMessage: err.message,
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
