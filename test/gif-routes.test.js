const assert = require("node:assert/strict")
const fs = require("fs")
const path = require("path")
const test = require("node:test")

const ROOT = path.resolve(__dirname, "..")

// Same discovery the /gif index and Slack redirects use: a page is a GIF
// route when its index embeds a .gif path.
function discoverGifRoutes() {
  const pagesDir = path.join(ROOT, "pages")
  return fs
    .readdirSync(pagesDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name !== "gif")
    .flatMap((entry) => {
      const indexPath = path.join(pagesDir, entry.name, "index.js")
      if (!fs.existsSync(indexPath)) return []

      const content = fs.readFileSync(indexPath, "utf8")
      const match = content.match(
        /(?:https?:\/\/[^"'`\s]+|\/assets\/[^"'`\s]+)\.gif/,
      )
      if (!match) return []

      return [{ path: entry.name, gif: match[0] }]
    })
}

test("gif pages reference a local gif asset", () => {
  const routes = discoverGifRoutes()
  assert.ok(routes.length > 0)

  for (const route of routes) {
    assert.ok(
      route.gif.startsWith("/assets/"),
      `${route.path} should use a local gif`,
    )
    const file = path.join(ROOT, "public", route.gif)
    const header = fs.readFileSync(file).subarray(0, 6).toString()
    assert.match(
      header,
      /^GIF8[79]a$/,
      `${route.path} asset ${route.gif} is not a GIF`,
    )
  }
})

test("/hero follows the local gif page pattern", async () => {
  const hero = discoverGifRoutes().find((route) => route.path === "hero")
  assert.ok(hero)
  assert.equal(hero.gif, "/assets/hero.gif")

  const page = fs.readFileSync(path.join(ROOT, "pages/hero/index.js"), "utf8")
  assert.match(page, /https:\/\/victor\.barros\.engineer\/hero/)
  assert.match(page, /og:image:width" content="500"/)
  assert.match(page, /og:image:height" content="375"/)

  const config = require(path.join(ROOT, "next.config.js"))
  const redirects = await config.redirects()
  const slack = redirects.find((redirect) => redirect.source === "/hero")
  assert.ok(slack)
  assert.equal(slack.destination, "/assets/hero.gif")
  assert.equal(slack.permanent, false)
  assert.deepEqual(slack.has, [
    {
      type: "header",
      key: "user-agent",
      value: ".*(Slackbot|Slack-ImgProxy).*",
    },
  ])
})
