# Configuration

## About
Built a static portfolio site using Astro with a shared `Layout.astro` shell, including header navigation and `Footer.astro`, a validated project collection `src/data/projects.json` + `src/content.config.mjs`, and a custom `<repo-status>` Web Component.


## Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
|`npm run build` | Validates content |
| `npm run preview` | Local preview of produced files |

* **Node Version Tested:** v24.21.0
* **Generated Output Folder:** `dist/`

## Rebuild Checks for Part 1/2:

### Part 1 - Shared Layout `src/layouts/layout.astro`
* **Shared Layout:** `src/layouts/layout.astro` gives the page a global style, navbar, and `Footer.astro` on every page.
* **Rebuild Check:** If you edit the footer, it should reflect on every page after running `npm run build`.
    * [Home](https://kyralee-cse134-hw6.netlify.app/)
    * [About Me](https://kyralee-cse134-hw6.netlify.app/about/)
    * [Work](https://kyralee-cse134-hw6.netlify.app/work/)
    * [Contact](https://kyralee-cse134-hw6.netlify.app/form-with-js/)

### Part 2 - Content Collection `src/data/projects.json` and `src/content.config.mjs`
* **Collection Source:** `src/data/projects.json` stores all project entries, which get validated at build time in `src/content.config.mjs`.
* **Rebuild Check:** Adding a new entry to `src/data/projects.json` should add another project index/detail page when `npm run build` is run.
    * [Work](https://kyralee-cse134-hw6.netlify.app/work/)
    * [Club Finder](https://kyralee-cse134-hw6.netlify.app/work/club-finder/)

## Portfolio Walkthrough:
### Question 1:
This site is for anyone who is interested in the work that I do, such as recruiters and professors who I apply to tutor for. It's an organized compilation of information they may want to see from a candidate. 

The home page a welcome and my headshot. From here a visitor can check out my About Me where they can learn about my skills and experiences. There is also my Work page where they can see projects I have worked on. These projects have individual cards with descriptions and live repository information. There are also two contact forms, one that includes JavaScript, one that does not. I implemented it this way just to keep it organized in my head.

I placed the webcomponent of repo-status in each project summary page because it keeps the general Work page clean. If someone really want more information, they would click the title fo the project and see a more detailed wrteup. I specifically chose repo information because it shows my visitors that I have been up to something.

My shared layout resides in src/layouts.Layout.astro. src/data/projects.json have the individual project entries. src/content.config.mjs is for the JSON collection and validates it at build time with the file() loader. src/pages/work/[id].astro generates the detailed writeup page for each project in src/pages/work.astro.

For styling, there is a stylesheet in src/styles/style.css. For scripts relating to the task, it can be found in src/scripts/repo.js

When npm run build is run, Astro reads projects.json and validates the fields Zods schema in the content.config.mjs file. There is a connectedCallback() that reads repo-view from localStorage and syncs with the select dropdown. It then calls the API for the repo to fetch the live data. If the dropdown is changed, the callback is also changed to reflect as a result of the selected option.

### Question 2:
If a request succeeded, the users would see "Loading repo..." when the page first loaded. Once the fetch arrived, there would be a clickable link to the repo and information, such as last commit shown. In the dropdown, if someone selects "Compact", it would hide the box, if "Detailed" was selected, then the information would be shown.

The styling followed the conventions of the joke component to keep the page. As mentioned previously, connectedCallback() syncs the view selected with the status, as well as the fetchRepo(). fetchRepo() is what checks to see if the response is ok and awaits the response, which then causes render() to be called. render() puts together the elements for viewing. attributeChangedCallback(name, oldValue, newValue) watches forchanges in repo and view, so that it can properly handle rendering.

If the request is blocked, the status would switch to "Could not load GitHub stats. Please try again.", which also included a retry button. The rest of the page would still work though. This was handled in the repo.js as well through the catch (error) section.

As mentioned, the button would appear if there was a blockage, so that would be handled in the renderStatus() through and event listener. It would reattempt to fetchRepo() and also call renderStatus() again.

When JS is disabled, you can no longer see the live feed. However, all of the other details still exist.

### Question 3:
A fetch() promise would only reject when a network request fails to complete, instead of when there is an HTTP error status. In src/scripts/repo.js, we check if response.ok is false. If it is, throw the error of    `GitHub returned status ${response.status}`.

For a visitor, they would initially see the "Loading repo...", then if they get 404, they would go through the catch (error) section and see the status of "Could not load GitHub stats. Please try again." as well as a button to retry. 

### Question 4:
To make navigation of the collection easier, I would use the order field to essentially rank projects from most valuable to least. For indexing, maybe having a count corresponding to which entry you are on would also help a visitor. That visual can tell you "Oh I'm x amount of the way through". For the ordering, I think I could figure out a way to use some sort of sort function that would order projects nicely. Maybe a filter would be nice to add as well, as it can help it finding specific entries.

### Question 5
![img 1](https://media.discordapp.net/attachments/1134361249107423354/1581169599108358254/image.png?ex=6b1e2271&is=6b1cd0f1&hm=584155ab66a832dcb1aa4c4338086c9b52a7777e5d591b5fc1244eb8462a9a0d&=&format=webp&quality=lossless&width=841&height=1280)
![img 2](https://media.discordapp.net/attachments/1134361249107423354/1581169913328963684/image.png?ex=6b1e22bc&is=6b1cd13c&hm=617a4b485c4b6209d181bb6c6c4f3779d64cf126c29eabb1c4f60a8195db6afe&=&format=webp&quality=lossless&width=691&height=768)
![img 3](https://media.discordapp.net/attachments/1134361249107423354/1581170088600408134/image.png?ex=6b1e22e5&is=6b1cd165&hm=799e389b42d518c6282392921a8c1727b5f04324f38569f819eb3654d1167021&=&format=webp&quality=lossless&width=632&height=768)

### What did the AI recommend? Point to the code in your repository that supports or contradicts its reasoning.
The AI recommended to explicitly link the `<select>` to the `<repo-status>` with attributes. I mean if we look at `[id].astro`, that is something that isn't happening right now and it would make sense to put them together. having them be somewhat different doesn't actually make sense in this context, as they do go together.

### Would you adopt, revise, or reject the suggestion? Why? What would you test before making the change?
I think that I would adopt this suggestion, as I realized that it actually makes no sense to have them separated out. The  select does in fact go with the repo-status, so why not have them together. 

I would test how all of this plays out on an initial run just to see what we are starting with. Then I would move onto checking out the interaction of the `<select>` to see if everything renders properly still. Since I know how the interaction works, Ishould know the behavior of the program as is. If everything is working now, I could go ahead and make the change.