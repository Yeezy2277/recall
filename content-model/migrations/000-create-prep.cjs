/**
 * Recall content model — `prepTopic` and `prepQuestion`.
 *
 * Namespaced (`prep*`) so they live safely alongside the portfolio's own content
 * types (profile / project / blogPost) in the same Contentful space — no need
 * for a second space on the free tier. The Recall app reads only these two.
 *
 *   npm run migrate
 *   npm run seed
 */
module.exports = function (migration) {
  const topic = migration
    .createContentType("prepTopic")
    .name("Prep · Topic")
    .displayField("title")
    .description("An epic / area of interview prep (e.g. React, Behavioral, My Repos).");

  topic.createField("title").name("Title").type("Symbol").required(true);
  topic.createField("slug").name("Slug").type("Symbol").required(true);
  topic.createField("emoji").name("Emoji").type("Symbol");
  topic.createField("description").name("Description").type("Text");
  topic.createField("order").name("Order").type("Integer");

  const q = migration
    .createContentType("prepQuestion")
    .name("Prep · Question")
    .displayField("prompt")
    .description("One prep card: prompt, short answer, deep answer (markdown), related cards.");

  q.createField("prompt").name("Prompt").type("Symbol").required(true);
  q.createField("slug").name("Slug").type("Symbol").required(true);
  q.createField("topic").name("Topic").type("Link").linkType("Entry").validations([
    { linkContentType: ["prepTopic"] },
  ]);
  q.createField("kind")
    .name("Kind")
    .type("Symbol")
    .validations([{ in: ["technical", "behavioral", "repo"] }]);
  q.createField("difficulty")
    .name("Difficulty")
    .type("Symbol")
    .validations([{ in: ["easy", "medium", "hard"] }]);
  q.createField("shortAnswer").name("Short answer (cheat-sheet)").type("Text");
  q.createField("answer").name("Answer (markdown)").type("Text");
  q.createField("tags").name("Tags").type("Array").items({ type: "Symbol" });
  q.createField("related")
    .name("Related questions")
    .type("Array")
    .items({ type: "Link", linkType: "Entry", validations: [{ linkContentType: ["prepQuestion"] }] });

  q.changeFieldControl("answer", "builtin", "markdown");
  q.changeFieldControl("shortAnswer", "builtin", "multipleLine");
};
