# Blog posts

Each post is its own folder. The post's text goes in `index.md`, and its
images sit in the same folder. The folder name becomes the URL.

```
src/posts/akan-tts/
  index.md                   ->  /blog/akan-tts
  demo.jpg
  team photo.jpg
```

## Images

Reference images relative to `index.md`:

```md
![Presenting the demo](./demo.jpg)
![Our team](<./team photo.jpg>)
*Optional caption in italics on the next line.*
```

Wrap a path in `< >` if the filename has spaces. Large photos are resized and
compressed automatically before `npm run dev` and `npm run build`.

## Header block

Every `index.md` starts with:

```md
---
title: My post
summary: One line shown on the blog list.
draft: false
---
```

Set `draft: true` to hide a post. Posts are listed alphabetically by title.

Only `index.md` files inside post folders are shown on the site; this README
and any loose `.md` files here are ignored.
