# Lauren Cohen portfolio

## Add a story

1. Go to the site's address with `#add` on the end, and bookmark it.
2. Paste the story link and headline, pick a topic, and press **Copy and open my story list**.
3. Paste at the top of the list, above the newest story, and press **Commit changes**. The site updates in a minute or two.

You can also open `docs/stories.txt` on GitHub, press the pencil and type the line yourself. **To change or remove a story**, edit or delete its line there. **To feature a story**, start its line with `*`; the newest five lead the site.

## Put it on GitHub Pages

1. Create an empty **public** repository on GitHub.
2. From this folder:

       git init -b main
       git add .
       git commit -m "Portfolio site"
       git remote add origin https://github.com/USERNAME/REPO.git
       git push -u origin main

3. On GitHub, open **Settings > Pages**. Under **Branch**, choose `main` and `/docs`, then **Save**.
4. If Lauren doesn't own the repository, add her under **Settings > Collaborators**.

The address is `https://USERNAME.github.io/REPO/`. Name the repository `USERNAME.github.io` to get `https://USERNAME.github.io/`.

## Change the design or other content

Needs Node.js. Run `npm install` once and `npm run dev` to work on it. Then run `git pull`, `npm run build`, commit and push.

- `src/data/profile.js`: intro, links, jobs, awards, poetry, advocacy
- `src/data/videos.js`: newscasts and video
- `src/styles.css`: colors are at the top
- `docs/portrait.jpg`: replace with the original photo, same name (no build needed)
