/**
 * Gatsby redirect rules
 * Docs: https://www.gatsbyjs.com/docs/reference/config-files/actions/#createRedirect
 */

/**
 * Create simple redirects so navigation works both on the server and in the browser.
 */
exports.createPages = async ({ actions }) => {
  const { createRedirect } = actions

  // /old-blog -> /blog (permanent)
  createRedirect({
    fromPath: "/old-blog",
    toPath: "/blog",
    isPermanent: true,
    redirectInBrowser: true,
  })

  // /old-profile -> /profile (permanent)
  createRedirect({
    fromPath: "/old-profile",
    toPath: "/profile",
    isPermanent: true,
    redirectInBrowser: true,
  })

  // Wildcard: /legacy/* -> /blog/:splat (keeps subpaths)
  createRedirect({
    fromPath: "/legacy/*",
    toPath: "/blog/:splat",
    isPermanent: true,
    redirectInBrowser: true,
  })
}


