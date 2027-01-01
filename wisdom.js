const sources = {
  vo: ["Claire Vo", "https://x.com/i/article/2138023741041135616"],
  agent: [
    "Greg Isenberg",
    "https://x.com/gregisenberg/status/2136834481025925190",
  ],
  ergon: ["Ergon Test", "https://ergontest.com/"],
  team: [
    "Harvard Business Review",
    "https://hbr.org/2026/12/ai-makes-individuals-faster-but-teams-slower",
  ],
  design: [
    "Google Labs · DESIGN.md",
    "https://github.com/google-labs-code/design.md",
  ],
  ui: [
    "LLM UI Smells",
    "https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb",
  ],
  code: [
    "Evil Martians",
    "https://evilmartians.com/chronicles/ten-anti-ai-slop-moves-for-frontend-projects-going-faster-than-humans-can-review",
  ],
  html: ["Chris Burnell · HTML Can Do That"],
  growth: [
    "The Vibe Marketer",
    "https://x.com/VibeMarketer_/status/2128855634582073563",
  ],
  landing: ["LaunchLlama · Landing page playbook"],
  problems: ["Justin Skycak · What problem should you work on?"],
  tally: ["Tally · AI search growth"],
  pies: [
    "Dani Bruflodt · PIES",
    "https://thymeishoney.substack.com/p/the-pies-method-for-digital-organization",
  ],
  review: [
    "Matt Rutherford",
    "https://www.mattrutherford.co.uk/how-to-do-an-annual-review/",
  ],
  rice: ["Railsware · RICE", "https://railsware.com/blog/rice-framework/"],
  lee: ["Ivy Lee method"],
  year: [
    "Matt Rutherford · Year Well Built",
    "https://www.mattrutherford.co.uk/year-well-built/",
  ],
};
const topics = {
  AI: [
    [
      "Give your agent a stopping point",
      "Add a limit to your next research prompt. Try “Read three sources, flag any disagreement and stop before drafting.”",
      "vo",
    ],
    [
      "Check whether your notes help",
      "Ask a question you know the answer to twice, once with approved reference notes and once without. Compare the facts each answer gets right.",
      "vo",
    ],
    [
      "Teach with a near miss",
      "Give your assistant one good example and one almost-right example. Point out the single detail that makes the second one unusable.",
      "agent",
    ],
    [
      "Find the hidden review time",
      "Time how long it takes to check an AI draft. Add that to generation time before deciding whether to use the same process again.",
      "team",
    ],
    [
      "Choose a task to delegate",
      "List three tasks from yesterday. Beside each, write what a mistake would cost and who could spot it. Try AI on the easiest one to check.",
      "ergon",
    ],
    [
      "Fix a recurring edit",
      "Find a correction you made to two recent drafts. Turn it into a specific instruction and rerun one draft to see whether it sticks.",
      "vo",
    ],
    [
      "Run a blind model comparison",
      "Give two models the same short task. Hide their names and score both outputs for accuracy and usefulness before comparing cost.",
      "vo",
    ],
    [
      "Make a handover note",
      "Before closing a useful chat, save the decision, the evidence behind it and the next unresolved question in your project notes.",
      "vo",
    ],
  ],
  Tech: [
    [
      "Test a form with the keyboard",
      "Put the mouse aside and complete one form. Fix the first place where focus disappears or the next action is unclear.",
      "ui",
    ],
    [
      "Try a native disclosure",
      "Rebuild a single FAQ answer with HTML details and summary. Test it with Enter and Space before removing any custom code.",
      "html",
    ],
    [
      "Catch a test that always passes",
      "In a local branch, deliberately reverse a small condition. Run the relevant test, undo the change and add a missing assertion if it stayed green.",
      "code",
    ],
    [
      "Write down a design decision",
      "Pick one button that appears across your site. Record its label style, colours and focus state in DESIGN.md, then compare three instances.",
      "design",
    ],
    [
      "Defer an offscreen image",
      'Add loading="lazy" to an image well below the fold. Reload with the network panel open and check when the request starts.',
      "html",
    ],
    [
      "Translate an error message",
      "Find an error that exposes an internal code. Rewrite it to name what failed, what was saved and what the user can try next.",
      "ui",
    ],
    [
      "Trial one code check",
      "Run a new lint rule on a recently changed file. Read the first five warnings and count how many you would actually fix.",
      "code",
    ],
    [
      "Trim a busy screen",
      "Find a status indicator that repeats information already visible nearby. Hide it temporarily and check whether the next action is still clear.",
      "ui",
    ],
  ],
  Business: [
    [
      "Try a five-second homepage test",
      "Show a potential customer the top of your homepage for five seconds. Ask who it helps and what they would click. Rewrite the line they struggled with.",
      "landing",
    ],
    [
      "Find a buyer’s exact question",
      "Look through recent enquiries for a repeated question. Write a short public answer using the buyer’s vocabulary and remove identifying details.",
      "tally",
    ],
    [
      "Check the hardest assumption",
      "Name the one resource your next product needs to work. Try to obtain a small sample today before committing to the full build.",
      "problems",
    ],
    [
      "Show one outcome",
      "Replace a broad benefit on a sales page with an annotated screenshot showing the exact result a customer gets. Use sample data.",
      "landing",
    ],
    [
      "Find a place buyers already gather",
      "Choose one relevant forum and read ten recent discussions. Write down a recurring problem you can answer from experience.",
      "growth",
    ],
    [
      "Ask how someone found you",
      "Add an optional discovery question to onboarding. Leave room for people to describe the search or recommendation in their own words.",
      "tally",
    ],
    [
      "Separate curiosity from demand",
      "For one idea on your roadmap, list what you want to learn and what a buyer has actually asked for. Test the least certain part in a conversation.",
      "problems",
    ],
    [
      "Give readers a reason to return",
      "Take a useful public post and offer a specific follow-up by email. Explain what subscribers will receive and how often before they sign up.",
      "growth",
    ],
  ],
  Productivity: [
    [
      "Pick tomorrow’s first task",
      "Write down up to six tasks before you finish today. Rank them and leave the first file you need ready to open tomorrow.",
      "lee",
    ],
    [
      "Turn a note into a next step",
      "Open a recent meeting note. Move one commitment into your task list and link back to the original note for context.",
      "pies",
    ],
    [
      "Compare two competing projects",
      "Estimate reach, impact, confidence and effort for both over the same period. Multiply the first three and divide by effort. Check which estimate drives the result.",
      "rice",
    ],
    [
      "Reconstruct a good week",
      "Scan your calendar for a week that felt productive. Identify one condition that helped and recreate it in next week’s schedule.",
      "review",
    ],
    [
      "Put commitments on the calendar",
      "List dates you cannot move this month. Block them out before choosing a deadline for your next project.",
      "year",
    ],
    [
      "Give unfinished work a decision",
      "Review yesterday’s open tasks. Choose which still deserve a slot among tomorrow’s six and deliberately defer the rest.",
      "lee",
    ],
    [
      "Test your filing system",
      "Choose a document you used last month. Try to find it in 30 seconds. If you struggle, rename it with the words you searched for.",
      "pies",
    ],
    [
      "Write a short retrospective",
      "Finish three sentences about your last project. What surprised me? What would I repeat? What would I change next time? Save the answers beside the brief.",
      "review",
    ],
  ],
};

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/London",
  dateStyle: "full",
});
const calendar = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/London",
});
function picks(day) {
  const result = [],
    extra = day % 4;
  // Each topic advances five positions over four days, including its bonus turn.
  Object.entries(topics).forEach(([topic, items], i) => {
    const start = day + Math.floor((day + 3 - i) / 4);
    const pick = (n) => [topic, ...items[n % items.length]];
    result.push(pick(start));
    if (i === extra) result.bonus = pick(start + 1);
  });
  return [...result, result.bonus];
}
function element(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}
function refresh() {
  const now = new Date(),
    date = calendar.format(now),
    stamp = document.querySelector("time");
  if (stamp.dateTime === date) return;
  stamp.dateTime = date;
  stamp.textContent = clock.format(now);
  const rows = picks(Date.parse(date) / 86400000).map(
    ([topic, title, body, key]) => {
      const item = document.createElement("article"),
        [name, url] = sources[key];
      const credit = element(url ? "a" : "span", name);
      if (url) credit.href = url;
      item.append(
        element("strong", topic),
        element("h2", title),
        element("p", body),
        credit,
      );
      return item;
    },
  );
  document.querySelector("#daily").replaceChildren(...rows);
}
refresh();
setInterval(refresh, 30000);
document.addEventListener("visibilitychange", refresh);
