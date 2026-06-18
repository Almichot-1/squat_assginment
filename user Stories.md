# **User Stories**

**Project:** Sample E-commerce

**Live site:** [https://sample-ecommerce-aastu.vercel.app](https://sample-ecommerce-aastu.vercel.app/)

**Last updated:** May 2026

**Personas used:**

- **Visitor** — someone who has not yet created an account
- **Shopper** — a registered user who is signed in
- **Returning shopper** — a shopper who has used the store before

---

## EPIC-1 — Account & Sign-In

**_US-1.1 — Create an account_**

**\*As a** visitor,\*

**\*I want to** create an account using my name, email address, and a password,\*

**\*so that** I can access the store and keep my cart and favorites saved between visits.\*

**_Done when:_**

- _I can fill in my name, email, password, and confirm password and submit the form_
- _If I leave a field blank or use a weak password, I see a clear message telling me what to fix — without losing what I already typed_
- _If my email is already registered, I am told so and prompted to sign in instead_
- _After successfully registering, I am taken directly into the store_
- _I never need to verify my email before accessing the store_

---

**US-1.2 — Sign in to my account**

**As a** returning shopper,

**I want to** sign in with my email and password,

**so that** my cart and favorites are waiting for me.

**Done when:**

- I can enter my email and password and be taken into the store
- If I enter the wrong details, I see a message saying my credentials are incorrect — without being told which specific field is wrong
- While my sign-in request is being processed, the button is disabled so I cannot accidentally submit twice
- If I am already signed in and visit the sign-in page, I am automatically taken to the store

---

**US-1.3 — Stay signed in between visits**

**As a** returning shopper,

**I want** to still be signed in when I return to the store within a week,

**so that** I do not have to sign in again on every visit.

**Done when:**

- Closing and reopening the browser keeps me signed in
- My session expires after 7 days and I am prompted to sign in again
- My session is secure and cannot be stolen by malicious scripts on the page

---

**US-1.4 — Sign out**

**As a** shopper,

**I want to** sign out of my account,

**so that** no one else using this device can access my account.

**Done when:**

- I can sign out from the account menu in the navigation bar
- After signing out I am taken to the sign-in page
- If someone navigates back to a store page after sign-out, they are redirected to sign in

---

## EPIC-2 — Landing Page & First Impression

**US-2.1 — Understand the store before signing up**

**As a** visitor,

**I want to** see what the store sells and what it looks like before I create an account,

**so that** I can decide whether it is worth registering.

**Done when:**

- The landing page shows the store name and a short description of what it offers
- I can see a selection of product categories and featured products with images and prices
- I can see prices in my local currency based on my language setting
- I do not need to sign in to view this preview

---

**US-2.2 — Know where to go next**

**As a** visitor,

**I want** clear buttons to sign in or create an account,

**so that** I am never unsure of what to do next.

**Done when:**

- The page has clearly visible “Sign in” and “Create account” buttons
- If I am already signed in, I see an “Enter Store” button instead
- Clicking either button takes me to the right place immediately

---

**US-2.3 — Choose my language and theme on the landing page**

**As a** visitor,

**I want to** switch the language and toggle dark mode on the landing page,

**so that** I can personalise the experience before I even create an account.

**Done when:**

- The language dropdown and dark mode toggle are visible in the navigation bar on the landing page
- My choices take effect immediately and are remembered if I come back

---

## EPIC-3 — Product Catalog & Discovery

**US-3.1 — See all available products**

**As a** shopper,

**I want to** browse the full product catalog in a clean grid layout,

**so that** I can discover what the store has to offer.

**Done when:**

- I can see all products displayed as cards with an image, name, category, description, and price
- Prices are shown in my local currency
- Product names and categories are shown in my chosen language
- I can see a count of how many products are visible

---

**US-3.2 — Search for a specific product**

**As a** shopper,

**I want to** type a product name or keyword into a search box,

**so that** I can find a specific item quickly without scrolling through everything.

**Done when:**

- A search box is always visible at the top of the catalog
- Results update automatically as I type — I do not need to press Enter
- I can clear my search with a single click of an × button
- If nothing matches my search, I see a friendly message telling me no products were found

---

**US-3.3 — Browse by category**

**As a** shopper,

**I want to** filter the catalog by product category,

**so that** I only see products I am interested in.

**Done when:**

- Category buttons are displayed above the product grid
- Clicking a category shows only products in that category
- I can remove the filter with a single click
- Category names appear in my chosen language
- Category filtering works together with my search — I can do both at the same time

---

**US-3.4 — Sort products by price**

**As a** shopper,

**I want to** sort products from cheapest to most expensive, or vice versa,

**so that** I can quickly find products that fit my budget.

**Done when:**

- A sort dropdown is available with “Price: low to high” and “Price: high to low” options
- The labels appear in my chosen language
- Sorting is applied on top of any active search or category filter

---

**US-3.5 — Save a product as a favorite from the catalog**

**As a** shopper,

**I want to** bookmark a product from the catalog without opening it,

**so that** I can save interesting items while I browse.

**Done when:**

- Each product card has a bookmark icon I can click to save or unsave the product
- The icon visually shows whether the product is already saved
- My saved products appear on my Favorites page

---

## EPIC-4 — Product Detail

**US-4.1 — Read full product information**

**As a** shopper,

**I want to** open a product and see all its details,

**so that** I have everything I need to decide whether to buy it.

**Done when:**

- I can see a large product image, the full name, full description, category, price in my currency, a star rating, and a specifications table
- The specifications table includes: category, material, performance, release date, and a product code
- The release date is formatted in the style of my chosen language (e.g. “6 Mai 2026” in German)
- All text appears in my chosen language where a translation exists

---

**US-4.2 — Zoom into the product image**

**As a** shopper,

**I want to** zoom into the product image to see fine details,

**so that** I can inspect the product before committing to a purchase.

**Done when:**

- Moving my mouse over the image zooms into the area under my cursor
- Clicking the image keeps the zoom in place; clicking again returns to normal
- Moving my mouse away from the image resets the zoom

---

**US-4.3 — Choose a quantity and add to cart**

**As a** shopper,

**I want to** choose how many of a product I want and add that amount to my cart,

**so that** I do not have to add the same item multiple times.

**Done when:**

- I can increase or decrease the quantity using + and − buttons, or type a number directly
- The quantity cannot go below 1
- Clicking “Add to cart” adds the chosen quantity and confirms with a brief “Added!” message
- My cart count in the navigation bar updates immediately

---

**US-4.4 — Buy a product immediately without going through the cart**

**As a** shopper,

**I want to** go straight to checkout for a single product I have decided to buy,

**so that** I do not have to add it to my cart first.

**Done when:**

- A “Buy now” or “Checkout now” button is available on the product detail page
- Clicking it takes me to the payment page with the chosen product and quantity
- If something goes wrong, I see a message on the same page and am not redirected

---

## EPIC-5 — Shopping Cart

**US-5.1 — Review everything before buying**

**As a** shopper,

**I want to** see all the items I have added to my cart in one place,

**so that** I can review my choices and the total cost before paying.

**Done when:**

- The cart page lists every item with its image, name, quantity, unit price, and line total — all in my local currency
- A subtotal is shown at the bottom of the list
- If my cart is empty, I see a message and a link to go back to the catalog

---

**US-5.2 — Change the quantity of an item in my cart**

**As a** shopper,

**I want to** increase or decrease the quantity of an item already in my cart,

**so that** I can adjust my order without starting over.

**Done when:**

- Each cart item has + and − buttons to change the quantity
- The subtotal updates immediately when I change a quantity
- Setting a quantity to zero removes the item from the cart

---

**US-5.3 — Remove an item from my cart**

**As a** shopper,

**I want to** remove an item I no longer want from my cart,

**so that** I am only charged for things I actually want to buy.

**Done when:**

- Each cart item has a remove button
- Clicking it removes the item immediately without asking for confirmation
- The subtotal and the cart count in the navigation bar update right away

---

**US-5.4 — Always know how many items are in my cart**

**As a** shopper,

**I want to** see a count of how many items are in my cart from any page,

**so that** I always know the state of my cart without having to open it.

**Done when:**

- The cart icon in the navigation bar shows a badge with the total item count
- The badge disappears when the cart is empty
- The count updates immediately after I add, remove, or adjust items

---

## EPIC-6 — Favorites / Wishlist

**US-6.1 — See all my saved products in one place**

**As a** shopper,

**I want to** view all the products I have bookmarked on a dedicated favorites page,

**so that** I can come back to things I liked and decide whether to buy them.

**Done when:**

- My favorites page shows all saved products in a grid with image, name, category, and price in my currency
- Each card links to the full product detail page
- If I have no favorites, I see a friendly empty state message
- The number of saved items is shown at the top of the page

---

**US-6.2 — Remove a product from my favorites**

**As a** shopper,

**I want to** unsave a product from my favorites,

**so that** my wishlist stays clean and relevant.

**Done when:**

- I can click the bookmark icon on any product card (in the catalog or on the favorites page) to unsave it
- The product disappears from the list or the icon changes immediately
- My favorites are remembered the next time I visit

---

## EPIC-7 — Checkout

**US-7.1 — Check out everything in my cart at once**

**As a** shopper,

**I want to** proceed to payment for all the items in my cart with one click,

**so that** I can complete my purchase without unnecessary steps.

**Done when:**

- A “Checkout” button is visible on the cart page
- Clicking it takes me to the payment page with all my cart items
- While the request is being processed, the button shows a loading state and cannot be clicked again
- If something goes wrong, I see a message on the cart page and remain there

---

**US-7.2 — Buy a single product directly**

**As a** shopper,

**I want to** purchase a specific product immediately from its detail page,

**so that** I can buy without managing a cart.

**Done when:**

- A “Buy now” button on the product detail page takes me straight to payment
- The chosen quantity is included in the order
- Errors are shown on the same page — I am not lost or redirected to an error screen

---

## EPIC-8 — Language & Currency Localization

**US-8.1 — Use the store in my own language**

**As a** shopper who speaks German, Arabic, or Amharic,

**I want** the store’s interface to be displayed in my language,

**so that** I can understand every part of the store without needing English.

**Done when:**

- I can select my language from any page using the language dropdown in the navigation bar
- All buttons, labels, messages, and empty states are shown in my chosen language
- Product names, descriptions, and category names are shown in my language where a translation exists
- My language choice is remembered the next time I visit

---

**US-8.2 — See prices in my local currency**

**As a** shopper in Germany, Saudi Arabia, or Ethiopia,

**I want** prices shown in my local currency (EUR, SAR, or ETB),

**so that** I do not have to manually convert from US dollars.

**Done when:**

- Prices across the entire store — catalog, product detail, cart, and favorites — are shown in my currency
- Prices update automatically when I change my language
- The currency symbol and formatting follow local conventions (e.g. “1.299,00 €” in German)

---

**US-8.3 — See dates in my regional format**

**As a** shopper,

**I want** dates such as the product release date to be shown in my regional format,

**so that** they feel familiar and unambiguous to me.

**Done when:**

- The release date on the product detail page is formatted according to my chosen language (e.g. “6 Mai 2026” in German, “٦ مايو ٢٠٢٦” in Arabic, “12 ህዳር 2018”)
- The format updates immediately when I change my language

---

**US-8.4 — Read the store from right to left in Arabic (RTL support)**

**As an** Arabic-speaking shopper,

**I want** the page layout to flow from right to left when I select Arabic,

**so that** reading direction feels natural.

**Done when:**

- Selecting Arabic flips the entire page layout to right-to-left
- Switching to any other language restores left-to-right layout immediately

---

## EPIC-9 — Dark / Light Theme

**US-9.1 — Switch to dark mode**

**As a** shopper who prefers a darker interface,

**I want to** switch the entire store to dark mode,

**so that** I can browse comfortably in low-light conditions without straining my eyes.

**Done when:**

- A dark mode toggle button is visible on every page, including the landing page and sign-in page
- Clicking it switches the entire interface to a dark colour scheme immediately
- Every page — catalog, product detail, cart, favorites, landing, sign-in, sign-up — fully respects dark mode with no bright white surfaces left over

---

**US-9.2 — Have my theme choice remembered**

**As a** returning shopper,

**I want** my dark or light mode preference to be remembered,

**so that** I do not have to re-select it every time I open the store.

**Done when:**

- My choice is remembered when I close and reopen the browser, and when I switch to a different browser or device using the same account
- The correct theme is applied before the page appears, so I never see a flash of the wrong theme

---

## EPIC-10 — Navigation & App Shell

**US-10.1 — Reach any section of the store from any page**

**As a** shopper,

**I want** a consistent navigation bar on every page,

**so that** I can always get to my cart, favorites, or account without going back to the home page.

**Done when:**

- The navigation bar shows the store logo, language selector, dark mode toggle, cart icon, favorites icon, and my account menu on every store page
- The cart icon shows the current item count
- Clicking the logo takes me to the store home

---

**US-10.2 — See appropriate controls on the sign-in and sign-up pages**

**As a** visitor on the sign-in or sign-up page,

**I want** the navigation bar to show only essential controls,

**so that** I am not distracted by links to parts of the store I cannot access yet.

**Done when:**

- The navigation bar on sign-in and sign-up pages shows only the logo, language selector, and dark mode toggle
- Cart, favorites, and account menu are not shown on these pages

---

**US-10.3 — Access my account settings and sign out from anywhere**

**As a** shopper,

**I want** my account menu to be one click away from any page,

**so that** I can quickly see who I am signed in as or sign out without hunting through menus.

**Done when:**

- My account menu in the navigation bar shows my email address
- Clicking “Sign out” from the menu signs me out and takes me to the sign-in page
- The menu is accessible from every page in the store
