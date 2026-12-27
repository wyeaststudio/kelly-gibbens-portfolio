import { defineField, defineType } from "@sanity/types";

export const pattern = defineType({
  name: "pattern",
  title: "Pattern teardown",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Interaction & Micro-UX", value: "interaction" },
          { title: "Systems & A11y", value: "systems" },
          { title: "Architecture", value: "architecture" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "order",
      title: "Display order",
      type: "number",
      validation: (rule) => rule.required().integer().min(0),
    }),
    defineField({
      name: "demoKey",
      title: "Next.js demo",
      description: "Select a component identifier registered in the application.",
      type: "string",
      options: {
        list: [
          { title: "Multi-filter combobox", value: "multi-filter-combobox" },
          { title: "Tactile state machine", value: "tactile-state-machine" },
          { title: "Directional stepper", value: "directional-stepper" },
          { title: "Scroll data overlay", value: "scroll-data-overlay" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "portableText",
      title: "Teardown content",
      type: "array",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Heading 2", value: "h2" },
            { title: "Heading 3", value: "h3" },
            { title: "Quote", value: "blockquote" },
          ],
          marks: {
            decorators: [
              { title: "Strong", value: "strong" },
              { title: "Emphasis", value: "em" },
              { title: "Code", value: "code" },
            ],
            annotations: [
              {
                name: "link",
                title: "Link",
                type: "object",
                fields: [
                  defineField({
                    name: "href",
                    title: "URL",
                    type: "url",
                    validation: (rule) => rule.required(),
                  }),
                ],
              },
            ],
          },
        },
      ],
    }),
    defineField({
      name: "codeBlocks",
      title: "Code examples",
      type: "array",
      of: [
        {
          type: "object",
          name: "codeBlock",
          fields: [
            defineField({
              name: "language",
              title: "Language",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "caption",
              title: "Caption",
              type: "string",
            }),
            defineField({
              name: "code",
              title: "Code",
              type: "text",
              rows: 8,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: {
              title: "caption",
              subtitle: "language",
            },
          },
        },
      ],
    }),
    defineField({
      name: "specAndTradeoffs",
      title: "Spec & trade-offs",
      type: "object",
      fields: [
        defineField({ name: "constraints", title: "Constraints", type: "text" }),
        defineField({ name: "decisions", title: "Decisions", type: "text" }),
        defineField({ name: "tradeoffs", title: "Trade-offs", type: "text" }),
        defineField({ name: "outcome", title: "Outcome", type: "text" }),
      ],
    }),
    defineField({
      name: "keyboardShortcuts",
      title: "Keyboard & accessibility shortcuts",
      type: "array",
      of: [
        {
          type: "object",
          name: "keyboardShortcut",
          fields: [
            defineField({
              name: "keys",
              title: "Keys",
              type: "array",
              of: [{ type: "string" }],
              validation: (rule) => rule.required().min(1),
            }),
            defineField({
              name: "description",
              title: "Description",
              type: "string",
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: {
              title: "description",
              subtitle: "keys",
            },
          },
        },
      ],
    }),
    defineField({
      name: "seoTitle",
      title: "SEO title",
      type: "string",
    }),
    defineField({
      name: "seoDescription",
      title: "SEO description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "publishedAt",
      title: "Published at",
      type: "datetime",
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "category",
    },
  },
});
