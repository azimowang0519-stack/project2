# Sweet Bakehouse

CCT360H5 Web Development and Design II, Project 2
**Group:** Ziqi Lin and Zimo Wang
**Theme:** Option B, Workshops / Events Directory

Sweet Bakehouse is a made-up baking studio at UTM. Visitors can browse eight baking workshops, save their favourites, read about the featured workshop and register on the contact page.
Sweet Bakehouse is a fictional baking studio at the University of Toronto Mississauga. Visitors can browse eight baking workshops, save their favourites, read about the featured workshop and register on the contact page.

## Links

- Live site: https://azimowang0519-stack.github.io/project2/
- Repository: https://github.com/azimowang0519-stack/project2
- Figma: https://www.figma.com/design/M7xpRGgd452TNDJ0QcHilZ/Project2?node-id=5-58&sublayer-id=I5-58%3B4-35&t=8vuBi5e56jiK0LmK-1

## Pages

| File | What it shows |
| --- | --- |
| `index.html` | Striped hero with the logo and opening status, a "This Week's Pick" panel, category filter and eight workshop cards |
| `detail.html` | Featured workshop (Cream Swiss Roll): photo, short overview, what you learn, what you take home, FAQ accordion, sidebar with info grid and class details, "What to bring" dialog |
| `contact.html` Registration form with our eight workshops in the topic list, studio hours, opening status and baking tips |

All three pages share the same navbar and footer. On phones the nav links move into a drawer menu, and the current page is underlined.

## Features

### JavaScript (`js/main.js`)

1. **Dark mode.** The "Dark mode" button switches `data-bs-theme` on `<html>` between light and dark. The button text changes to "Light mode" and `aria-pressed` updates too.
2. **Saved counter.** Every card has a Save button. Click it and the button turns red and says "Saved ♥", and the badge in the navbar goes up by one. Click again to unsave it.
3. **Open now / Closed now.** We use `new Date()`, `getDay()` and `getHours()` to check the time against our studio hours (Tuesday to Sunday, 9 AM to 5 PM). The status shows up in the hero and on the contact page, and it refreshes every minute.
4. **Category filter.** The All, Cakes, Bread and Treats buttons filter the workshop array and redraw the cards. A line underneath says "Showing x of 8 workshops".
5. **Live character counter.** The message box on the contact page counts as you type (`x / 300 characters`).
6. **Form validation.** The form uses `novalidate` with our own error messages under each field. The first field with a problem gets focus. When everything's filled in properly, a thank-you message appears and the form clears.

Each card also has a Details button. The Cream Swiss Roll card opens `detail.html`, and the other cards open `contact.html?workshop=id` with that workshop already picked in the topic list.

All the events are set up with `addEventListener` (no inline `onclick`), and everything works with the keyboard (Tab, Enter and Space).

### Dynamic content (`js/data.js`)

`data.js` holds an array of eight workshop objects, each with `id`, `title`, `category`, `description` and `image`. We also added `alt`, `price` and `duration`. `main.js` uses `map()` and `join("")` to turn the array into the cards in `#workshopList`, so none of the cards are written in the HTML.

### Bootstrap 6

- Grid: `row`, `col-12`, `md:col-6`, `md:col-8`, `md:col-4`, `lg:col-3`, `lg:col-4`, `lg:col-6`, `lg:col-8`
- Components: navbar with drawer, hero, cards, dialog, accordion, form fields, badges
- Spacing and flex utilities such as `py-5`, `mb-3`, `gap-2`, `d-flex` and `justify-content-center`
- We tested the pages at about 390px, 768px and 1200px with no sideways scrolling

### Custom CSS (`css/style.css`)

- CSS variables for colours, spacing and radius (`--sb-red`, `--sb-space-md`, `--sb-radius`and so on) that match the Figma style guide
- The Bootstrap primary theme tokens (`--bs-primary-base`, `--bs-primary-bg`, `--bs-primary-contrast`and so on) are overridden for both light and dark mode
- **Our own CSS Grid:** `.spec-grid`, the 2 x 2 info block in the detail page sidebar
- **Our own Flexbox:** `.footer-inner` (the three footer columns) and `.card-meta` (category tag on the left, price and time on the right)

### Accessibility

- Skip link, semantic landmarks (`header`, `nav`, `main`, `section`, `aside`, `footer`), one `h1` per page, headings in order
- `alt` text on every image, a `label` on every form control, unique ids
- A visible focus outline on links, buttons and fields
- `aria-pressed` on toggle buttons, `role="status"` / `aria-live` on the result count and messages
- We checked colour contrast in both light and dark mode


## How to run

Open the folder in VS Code and start `index.html` with Live Server. The DevTools Console shouldn't show any errors.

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

- **Planning:** it helped us break down the brief and plan what goes on each page.
- **Code:** it wrote the first versions of the HTML, CSS and JavaScript, based on the patterns from the Week 11 walkthrough.  We then read and tested every line ourselves, checked that all class names are Bootstrap 6 (not Bootstrap 5), changed the content and design to match our Figma file, and can explain how each part works. 
- **README:** it explained the structure and writing conventions of a GitHub README, and we wrote the content ourselves.

