export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/_headers");
  eleventyConfig.addPassthroughCopy("src/_redirects");
  eleventyConfig.addPassthroughCopy("src/robots.txt");

  const now = new Date();
  eleventyConfig.addGlobalData("build", {
    year: now.getFullYear(),
    iso: now.toISOString().slice(0, 10),
    version: now.getTime().toString(36),
    long: now.toLocaleDateString("en-AU", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Australia/Sydney",
    }),
  });

  // Only items flagged "public": true are rendered.
  eleventyConfig.addFilter("public", (items) =>
    (items || []).filter((item) => item.public === true)
  );

  eleventyConfig.addFilter("absoluteUrl", (path, base) =>
    new URL(path, base).toString()
  );

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
    templateFormats: ["njk"],
    htmlTemplateEngine: "njk",
  };
}
