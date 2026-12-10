/**
 * Language cards (English C1+, Français, Deutsch) on the existing
 * `prepQuestion` type. Every field is optional: interview cards keep none of
 * them and read as `domain: interview`, so nothing already published changes.
 *
 *   npm run migrate:languages
 *   npm run seed
 */
module.exports = function (migration) {
  const q = migration.editContentType("prepQuestion");

  q.createField("domain")
    .name("Domain")
    .type("Symbol")
    .validations([{ in: ["interview", "en", "fr", "de"] }]);
  q.createField("cefrLevel")
    .name("CEFR level")
    .type("Symbol")
    .validations([{ in: ["A1", "A2", "B1", "B2", "C1"] }]);
  q.createField("moduleId")
    .name("Syllabus module")
    .type("Symbol")
    .validations([{ regexp: { pattern: "^(EN|FR|DE)-(A1|A2|B1|B2|C1)-\\d{2}$" } }]);
  q.createField("cardType")
    .name("Card type")
    .type("Symbol")
    .validations([{ in: ["etymology", "grammar", "false-friend", "en-upgrade", "dialogue", "pronunciation"] }]);
  // { root, ru, en, es_pt, phoneticRule }; shape checked by the app's Zod schema.
  q.createField("etymologyBridge").name("Etymology bridge").type("Object");
  q.createField("phoneticsHint").name("Phonetics hint").type("Text");
  // { b2, c1, context } for English C1+ cards.
  q.createField("upgrade").name("B2 → C1+ upgrade").type("Object");
  q.createField("say").name("Text to speak").type("Symbol");

  q.changeFieldControl("phoneticsHint", "builtin", "multipleLine");
};
