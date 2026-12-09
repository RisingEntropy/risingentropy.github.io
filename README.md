# risingentropy.github.io

Source of <https://risingentropy.top>.

```
homepage/   static academic homepage, served at /        (index.html, images, single_pages, redirects)
blog/       Hexo blog (theme: hexo-theme-auto), served at /blog/
```

Pushing to `master` runs `.github/workflows/deploy.yml`, which builds the blog, merges it
with `homepage/` and publishes the result to the `gh-pages` branch.

## Writing a post

```bash
cd blog
npm install
npx hexo new "my-post"      # creates source/_posts/my-post.md -> /blog/my-post.html
npx hexo server             # preview at http://localhost:4000/blog/
```

Math is rendered at build time with KaTeX (`$...$`, `$$...$$`).
Posts that contain `{{` or `{%` need `disableNunjucks: true` in their front matter.
Add `<!-- more -->` to choose where the index-page excerpt ends; otherwise the first 200 characters are shown.

## Local preview of the whole site

```bash
(cd blog && npx hexo generate)
rm -rf _site && mkdir _site && cp -R homepage/. _site/ && cp -R blog/public _site/blog
python3 -m http.server -d _site 8000
```
