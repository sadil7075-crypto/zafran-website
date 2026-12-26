# Zafran website

The shop website in English (`/`) and Persian (`/fa`), built with Next.js. Every page is made in advance, so it opens fast.

## Change prices, contact details and [bracket] texts

Edit **`src/data/shop-details.ts`**. It holds the WhatsApp number, email, address, opening hours, prices, the "On the label" details of each product, "Who we are", and the delivery, returns and privacy texts. Then run `npm run build` again.

- A price of `null` shows "Price on request".
- The WhatsApp and email buttons appear once the real number or address is filled in.
- Fill in `siteUrl` before going online, so search engines can connect the two languages.

Other texts: English is in `src/views` and `src/data`, its Persian in `src/i18n`. If you change an English sentence, change its line in `src/i18n` too. The build stops at any sentence that has no Persian.

## Run it

You need Node.js 20.9 or newer.

```
npm install
npm run dev      # while editing: http://localhost:3000
npm run build    # make the finished site (needs internet, to fetch two fonts)
npm start        # show the finished site: http://localhost:3000
```

## Put it online

The simplest way is Vercel: put this folder in a GitHub repository, choose "Add New Project" on vercel.com and pick the repository. No settings are needed.

Any host that runs Node.js also works: run `npm install`, `npm run build` and `npm start` there. A host that only stores files is not enough, because the not-found pages need the small server.

## Checks

```
npm run lint
npm run typecheck
npm run build && npm test    # first time only: npx playwright install
```

## Where things are

| Folder | What is in it |
| --- | --- |
| `src/data` | Shop details, products, recipes, questions |
| `src/views` | One file per page |
| `src/components` | The parts pages are made of |
| `src/i18n` | Persian text |
| `src/app` | Addresses, styles (`globals.css`) and fonts |
| `src/lib` | Basket, links, and remembering a page when going back |
| `src/proxy.ts` | Shows the not-found page of the right language |
| `public/img` | Pictures |
