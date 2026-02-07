const mix = require("laravel-mix");

mix.setPublicPath("public");

mix
  .js("resources/js/app.js", "public/js")
  .postCss("resources/css/app.css", "public/css");

if (mix.inProduction()) {
  mix.version();
}
