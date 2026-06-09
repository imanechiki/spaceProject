import type { Block } from "payload";

export const StatsGrid: Block = {
  slug: "statsGrid",
  interfaceName: "StatsGridBlock",
  imageURL: "/images/blocks/stats-grid.svg",
  imageAltText:"Stats Grid",
  labels: {
    plural: "Stats Grid Sections",
    singular: "Stats Grid",
  },
  fields: [
    {
      name: "mainStat",
      type: "group",
      label: "Main Statistic (Left)",
      fields: [
        {
          name: "number",
          type: "text",
          label: "Number",
          required: true,
          admin: {
            description: 'The large number to display (e.g., "480")',
          },
        },
        {
          name: "label",
          type: "text",
          label: "Label",
          admin: {
            description: 'Text below the number (e.g., "Total Acres")',
          },
        },
      ],
    },
    {
      name: "gridStats",
      type: "array",
      label: "Grid Statistics (Right)",
      minRows: 1,
      maxRows: 6,
      admin: {
        description: "Statistics displayed in a grid on the right side",
      },
      fields: [
        {
          name: "number",
          type: "text",
          label: "Number",
          required: true,
          admin: {
            description: 'The stat number (e.g., "3", "3.2", "4,000")',
          },
        },
        {
          name: "suffix",
          type: "text",
          label: "Suffix",
          admin: {
            description:
              'Small text after the number (e.g., "mi", "\'", "+rm")',
          },
        },
        {
          name: "label",
          type: "text",
          label: "Label",
          admin: {
            description:
              'Description text below the number (e.g., "Tracks", "Road Course")',
          },
        },
      ],
    },
  ],
};
