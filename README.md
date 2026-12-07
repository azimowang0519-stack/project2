# Sweet Bakehouse

CCT360H5 Web Development and Design II, Project 2
**Group:** Ziqi Lin and Zimo Wang
**Theme:** Option B, Workshops / Events Directory

Sweet Bakehouse is a fictional baking studio at the University of Toronto Mississauga. Visitors can browse eight baking workshops, save their favourites, read about the featured workshop and register on the contact page. The theme grew out of Ziqi's Lab 6 baking club site and was rebuilt with Bootstrap 6 and JavaScript. The visual style (candy stripes, cherry red, cream and butter yellow) comes from our Figma moodboard.

## Links

- Live site: https://YOUR-USERNAME.github.io/YOUR-REPO/
- Repository: https://github.com/YOUR-USERNAME/YOUR-REPO
- Figma (view access): PASTE-FIGMA-LINK-HERE

## Pages

| File | What it shows |
| --- | --- |
| `index.html` | Hub page: striped hero with the logo and opening status, a "This Week's Pick" panel with a round photo, category filter and eight workshop cards drawn by JavaScript |
| `detail.html` | Featured workshop (Cream Swiss Roll): photo, short overview, what you learn, what you take home, FAQ accordion, sidebar with info grid and class details, "What to bring" dialog |
| `contact.html` | Registration form (the topic list is our 8 workshops), validation, live character counter, opening status, studio hours and baking tips |

All three pages share the same navbar (drawer menu on phones, active link marked) and the same footer.

## Features

### JavaScript (`js/main.js`)

1. **Dark mode toggle (required).** The "Dark mode" button switches `data-bs-theme` on `<html>` between `light` and `dark`. The button text changes to "Light mode" and `aria-pressed` updates.
2. **Saved items counter (required).** Every card has a Save button. Clicking it toggles the saved state (text changes to "Saved ♥", the button fills with red) and updates the Saved badge in the navbar. Clicking again removes it.
   Each card also has a Details button. The Cream Swiss Roll opens `detail.html`; the other workshops open `contact.html?workshop=id`, and the topic list selects that workshop.
3. **Live character counter.** The message box on the contact page shows `x / 300 characters` as you type.
4. **Open now / Closed status.** Uses `new Date()`, `getDay()` and `getHours()` to compare the current time with the studio hours and shows "Open now · until 5 PM" or "Closed now" in the hero and on the contact page. It runs as soon as the page loads and refreshes every minute (studio hours: Tuesday to Sunday, 9 AM to 5 PM; Monday closed).
5. **Category filter (extra).** Buttons for All, Cakes, Bread and Treats filter the array and redraw the cards. A live status line shows "Showing x of 8 workshops".
6. **Form validation (extra).** The form uses `novalidate` and our own messages under each field. The first field with a problem gets focus. A valid form shows a thank-you message with `textContent` and clears itself.

All features use `addEventListener` (no inline `onclick`) and work with Tab, Enter and Space.

### Dynamic content (`js/data.js`)

`data.js` holds an array of eight workshop objects. Each one has `id`, `title`, `category`, `description` and `image`, plus our own fields `alt`, `price` (per person) and `duration`. `main.js` uses `map()` and `join("")` to turn the array into cards inside `#workshopList`, and also fills the workshop topic list on the contact page. No cards are written in the HTML.

### Bootstrap 6

- Grid: `row`, `col-12`, `md:col-6`, `md:col-8`, `md:col-4`, `lg:col-3`, `lg:col-4`, `lg:col-6`, `lg:col-8`
- Components: navbar with drawer, hero, cards, dialog, accordion, form fields, badges
- Utilities: spacing (`py-5`, `mb-3`, `gap-2`), flex (`d-flex`, `flex-wrap`, `justify-content-center`)
- Tested at about 390px, 768px and 1200px with no sideways scrolling

### Custom CSS (`css/style.css`)

- CSS variables for colours, spacing and radius (`--sb-red`, `--sb-space-md`, `--sb-radius`, ...) that match the Figma style guide
- Bootstrap primary theme tokens overridden (`--bs-primary-base`, `--bs-primary-bg`, `--bs-primary-contrast`, ...) for light and dark mode
- **Custom CSS Grid:** `.spec-grid`, the 2 x 2 info block in the detail page sidebar
- **Custom Flexbox:** `.footer-inner` (three footer columns: logo and icons, quick links, contact details) and `.card-meta` (category tag on the left, price and time on the right of each card)
- Neither custom layout uses Bootstrap layout classes

### Accessibility

- Skip link, semantic landmarks (`header`, `nav`, `main`, `section`, `aside`, `footer`), one `h1` per page, headings in order
- `alt` text on every image, a `label` on every form control, unique ids
- Visible focus outline on links, buttons and fields
- `aria-pressed` on toggle buttons, `role="status"` / `aria-live` on the result count and messages
- Colour pairs checked for readable contrast in light and dark mode

## File structure

```
index.html  detail.html  contact.html  README.md
css/bootstrap.min.css  css/style.css
js/bootstrap.bundle.min.js  js/data.js  js/main.js
images/  design/
```

## How to run

Open the folder in VS Code and start `index.html` with Live Server. Keep the DevTools Console open: there should be no errors.

## Image credits

ADD THE REAL SOURCE FOR EACH PHOTO (own photo, or website and photographer):

- `cheesecake.jpg`: photo by Ziqi Lin
- `swiss-roll.jpg`: https://emmaduckworthbakes.com/how-to-make-a-swiss-roll-cake/
- `cupcake.jpg`: https://cn.dreamstime.com/%E8%8A%82%E6%97%A5%E6%B0%94%E6%B0%9B%E6%B5%93%E9%83%81%E3%80%81%E5%8F%A3%E6%84%9F%E4%B8%9D%E6%BB%91%E7%9A%84%E9%A6%99%E8%8D%89%E7%BA%B8%E6%9D%AF%E8%9B%8B%E7%B3%95%EF%BC%8C%E4%B8%8A%E9%9D%A2%E6%92%92%E7%9D%80%E7%BA%A2%E8%89%B2%E7%B3%96%E7%B2%92%E5%92%8C%E7%A2%8E%E5%9D%9A%E6%9E%9C%EF%BC%8C%E6%91%86%E6%94%BE%E5%9C%A8%E5%A4%A7%E7%90%86%E7%9F%B3%E6%89%98%E7%9B%98%E4%B8%8A-image378834700
- `bagel.jpg`: https://thepracticalkitchen.com/homemade-egg-bagels/
- `scones.jpg`: https://icook.tw/recipes/171742
- `cookies.jpg`: https://bakewithshivesh.com/healthy-chocolate-chip-cookies/
- `brownie.jpg`: https://hk.lkk.com/en/recipes/chocolate-brownies
- `rice-cake.jpg`: photo by Ziqi Lin
- `logo-stacked.png` and `favicon.png`: bubble lettering made from the Sniglet font (SIL Open Font License)
- `star.svg`: simple decoration shape made for this project
- Fonts: Fredoka and Nunito from Google Fonts

## AI tools statement

EDIT THIS SO IT IS TRUE FOR YOUR GROUP. Example:

We used Claude (Anthropic) to help plan the page structure, draft workshop descriptions and write a first version of the HTML, CSS and JavaScript. We based the JavaScript on the patterns from the Week 11 walkthrough. We then read and tested every line ourselves, checked that all class names are Bootstrap 6 (not Bootstrap 5), changed the content and design to match our Figma file, and can explain how each part works. The Figma design was made by our group.
