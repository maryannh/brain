import React from "react";
import { readFileSync, writeFileSync } from "node:fs";
import { renderToStaticMarkup as html } from "react-dom/server";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { NativeSelect, NativeSelectOption } from "./ui/native-select";
import { Search, Star } from "lucide-react";
const source = readFileSync("src/catalogue.html", "utf8");
const categories = Array.from(
  source.matchAll(/data-category="([^"]+)"/g),
  (m) => m[1],
);
const count = source.match(/class="entry"/g).length;
const collections = source.match(/(\d+) source collections/)[1];
function Filter({ id, label, options, all }) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <NativeSelect id={id} className="h-12 bg-white text-base">
        <NativeSelectOption value="">{all}</NativeSelectOption>
        {options.map((x) => (
          <NativeSelectOption key={x}>{x}</NativeSelectOption>
        ))}
      </NativeSelect>
    </div>
  );
}
function Masthead({ wisdom = false }) {
  return (
    <header>
      <div className="ts-title">
        <span className="slash">slash</span>-help<span className="domain">.xyz</span>
      </div>
      <nav aria-label="Pages" className="pages">
        {[
          ["Prompts & Skills", "./"],
          ["Wisdom", "wisdom.html"],
        ].map(([name, url], i) =>
          i === Number(wisdom) ? (
            <h1 key={name} aria-current="page">{name}</h1>
          ) : (
            <a key={name} href={url}>
              {name}
            </a>
          ),
        )}
        {!wisdom && (
          <p className="meta">
            {count} entries from {collections} collections
          </p>
        )}
      </nav>
    </header>
  );
}
const top = html(
  <>
    <Masthead />
    <div className="filter-block mt-6 rounded-xl px-4 pt-4 pb-2 sm:px-6 sm:pt-5 sm:pb-3">
      <nav aria-label="Library views" className="views">
        <a href="#all">All resources</a>
        <a href="#starred">
          <Star aria-hidden="true" size={17} /> Starred{" "}
          <span id="saved-count">0</span>
        </a>
      </nav>
      <template id="star-template">
        <Button variant="ghost" size="icon" className="star">
          <Star aria-hidden="true" />
        </Button>
      </template>
      <p hidden id="storage-warning" role="status">
        Storage unavailable. Changes to stars will only last until you reload.
      </p>
      <section
        aria-label="Filter library"
        className="mb-2 grid grid-cols-[1.4fr_1fr] gap-3 min-[761px]:grid-cols-[2fr_1fr_.74fr]"
      >
        <div className="col-span-full min-[761px]:col-span-1">
          <label htmlFor="search">Search</label>
          <div className="relative">
            <Search
              className="absolute left-3 top-3.5 size-5"
              aria-hidden="true"
            />
            <Input
              id="search"
              className="h-12 bg-white pl-11 md:text-base"
              type="search"
              placeholder="Try layout or SEO…"
              autoComplete="off"
            />
          </div>
        </div>
        <Filter
          id="category"
          label="Category"
          all="All categories"
          options={categories}
        />
        <Filter
          id="kind"
          label="Type"
          all="All types"
          options={["Prompt", "Skill"]}
        />
      </section>
      <div className="flex flex-wrap min-h-10 items-center justify-between">
        <p id="results" className="meta" role="status">
          {count} entries
        </p>
        <Button hidden id="reset" variant="link">
          Clear filters
        </Button>
      </div>
    </div>
  </>,
);
const page = source
  .replace(
    '<link rel="stylesheet"',
    `<link rel="icon" type="image/png" sizes="32x32" href="${versioned("favicon.png")}">
    <link rel="icon" type="image/svg+xml" sizes="any" href="${versioned("favicon.svg")}">
    <link rel="apple-touch-icon" href="${versioned("apple-touch-icon.png")}">
    <link rel="stylesheet" href="font.css"><link rel="stylesheet"`,
  )
  .replace(/<header>[\s\S]*?<noscript>/, () => top + "<noscript>")
  .replace(
    /<button type="button" class="(copy(?:-install)?)">([^<]+)<\/button>/g,
    (_, kind, label) =>
      html(
        <Button
          type="button"
          className={
            kind + " min-h-11 bg-butter px-3 text-foreground hover:bg-leaf"
          }
        >
          {label}
        </Button>,
      ),
  );
// GitHub Pages caches assets separately from the page.
import { createHash } from "node:crypto";
function versioned(file: string) {
  const hash = createHash("sha256")
    .update(readFileSync(file))
    .digest("hex")
    .slice(0, 12);
  return file + "?v=" + hash;
}
writeFileSync(
  "index.html",
  page
    .replace(
      "</body>",
      `<script defer src="${versioned("filters.js")}"></script></body>`,
    )
    .replace('href="library.css"', 'href="' + versioned("library.css") + '"')
    .replace('src="library.js"', 'src="' + versioned("library.js") + '"'),
);

const head = page
  .slice(0, page.indexOf("<header"))
  .replace(/<title>.*?<\/title>/, "<title>Wisdom | slash-help.xyz</title>")
  .replace(
    /<meta name="description"[^>]*>/,
    '<meta name="description" content="Five daily actions for AI, tech, business and productivity.">',
  )
  .replace('href="library.css"', 'href="' + versioned("library.css") + '"');
writeFileSync(
  "wisdom.html",
  head +
    html(
      <>
        <Masthead wisdom />
        <div className="filter-block daily-intro">
          <time />
          <p>Five things to try today</p>
        </div>
        <section id="daily" aria-label="Today’s actions">
          <noscript>Enable JavaScript to see today’s selection.</noscript>
        </section>
        <footer>
          Updated daily at midnight, London time.
          <p>© 2027 Cowslip Solutions Ltd</p>
        </footer>
      </>,
    ) +
    `</main><script src="${versioned("wisdom.js")}"></script></body></html>`,
);
