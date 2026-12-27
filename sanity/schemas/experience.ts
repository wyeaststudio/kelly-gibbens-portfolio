import { defineField, defineType } from "@sanity/types";

export const experience = defineType({
  name: "experience",
  title: "Experience",
  type: "document",
  fields: [
    defineField({
      name: "organization",
      title: "Organization",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "role",
      title: "Role",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "startDate",
      title: "Start date",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "endDate",
      title: "End date",
      type: "date",
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "impactBullets",
      title: "Impact & responsibilities",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "categories",
      title: "Timeline categories",
      type: "array",
      of: [
        {
          type: "string",
          options: {
            list: [
              { title: "Interaction & Micro-UX", value: "interaction" },
              { title: "Systems & A11y", value: "systems" },
              { title: "Architecture", value: "architecture" },
            ],
          },
        },
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "order",
      title: "Display order",
      type: "number",
      validation: (rule) => rule.required().integer().min(0),
    }),
  ],
  preview: {
    select: {
      title: "organization",
      subtitle: "role",
    },
  },
});
