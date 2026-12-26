# Lauren Cohen portfolio

## Change the stories

Go to https://tjgetmedia.github.io/lauren-cohen/#edit and bookmark it. Add, edit or delete stories, choose the highlights, and press **Save to my site**. The site updates in a minute or two.

The first time in each browser, the page asks for a **site key**.

### Make the site key (repository owner, once)

1. On GitHub, open **Settings > Developer settings > Personal access tokens > Fine-grained tokens > Generate new token**.
2. Name it `Lauren site key` and choose an expiration.
3. **Repository access:** Only select repositories, then this one only.
4. **Permissions > Repositories > Contents:** Read and write. Leave everything else alone.
5. Generate it and give it to Lauren privately, like a password. Never put it in this repository.

The key can only change this repository. If it leaks or a laptop is lost, delete it on that same GitHub page and make a new one. When it expires, make a new one.

### By hand

The stories live in `docs/stories.txt`, one per line. `*` at the start of a line highlights a story and `**` makes it the main one.

## Put it on GitHub Pages

1. Create an empty **public** repository on GitHub.
2. From this folder:

       git init -b main
       git add .
       git commit -m "Portfolio site"
       git remote add origin https://github.com/USERNAME/REPO.git
       git push -u origin main

3. On GitHub, open **Settings > Pages**. Under **Branch**, choose `main` and `/docs`, then **Save**.

The address is `https://USERNAME.github.io/REPO/`. Name the repository `USERNAME.github.io` to get `https://USERNAME.github.io/`.

## Change the design or other content

Needs Node.js. Run `npm install` once and `npm run dev` to work on it. Then run `git pull`, `npm run build`, commit and push.

- `src/data/profile.js`: intro, links, jobs, awards, poetry, advocacy
- `src/data/videos.js`: newscasts and video
- `src/styles.css`: colors are at the top
- `src/data/site.js`: which repository the editor saves to
- `docs/portrait.jpg`: replace with the original photo, same name (no build needed)
