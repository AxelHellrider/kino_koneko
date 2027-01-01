import {defineType, defineField} from 'sanity';

// The color picker also offers gradients; these fields need a plain color.
const solidOnly = (rule: any) =>
    rule.custom((color: any) =>
        color?.isGradient ? 'Please pick a solid color (switch the picker to "Solid").' : true,
    );
const colorOptions = {enableAlpha: false};

export const banner = defineType({
    name: 'banner',
    type: 'document',
    title: 'Banner',
    description: 'Every banner uses the One Piece look. Only the title and figure are required; the rest fine-tunes it.',
    groups: [
        {name: 'content', title: 'Content', default: true},
        {name: 'layout', title: 'Layout'},
        {name: 'colors', title: 'Colors'},
        {name: 'animation', title: 'Animation'},
    ],
    fields: [
        defineField({
            name: 'title',
            type: 'text',
            group: 'content',
            rows: 3,
            description: 'One line per row. The Poster layout stacks the lines (and can color one of them).',
            validation: (r) => r.required(),
        }),
        defineField({name: 'description', type: 'text', group: 'content', rows: 2}),
        defineField({
            name: 'background',
            title: 'Background',
            // stays an image field because existing banners store their color inside it
            type: 'image',
            group: 'colors',
            description: 'Only the color below is used. Leave it empty for the One Piece parchment; the sun rays show on top of any color.',
            fields: [
                defineField({name: 'alt', type: 'string', title: 'Alt text', hidden: true}),
                defineField({name: 'color', type: 'color', title: 'Background color'}),
            ],
        }),
        defineField({
            name: 'figure',
            type: 'image',
            group: 'content',
            description: 'Transparent PNG or WebP works best.',
            options: {hotspot: true},
            validation: (r) => r.required(),
            fields: [
                defineField({
                    name: 'alt',
                    type: 'string',
                    title: 'Alt text',
                    validation: (r) => r.required(),
                }),
            ],
        }),

        // ---- Layout ----
        defineField({
            name: 'layout',
            title: 'Layout',
            type: 'string',
            group: 'layout',
            description: 'Classic: text beside the figure. Poster: a tall figure with the text at the bottom and an optional giant word behind it.',
            options: {
                list: [
                    {title: 'Classic', value: 'split'},
                    {title: 'Poster (giant text behind the figure)', value: 'poster'},
                ],
                layout: 'radio',
            },
            initialValue: 'poster',
        }),

        // ---- Poster layout ----
        defineField({
            name: 'posterFigure',
            title: 'Figure position',
            type: 'string',
            group: 'layout',
            description: 'Where the figure stands. The text block moves to the other side. Works best with a tall image that runs top to bottom.',
            options: {
                list: [
                    {title: 'Left', value: 'left'},
                    {title: 'Center', value: 'center'},
                    {title: 'Right', value: 'right'},
                ],
                layout: 'radio',
                direction: 'horizontal',
            },
            initialValue: 'right',
            hidden: ({parent}) => parent?.layout !== 'poster',
        }),
        defineField({
            name: 'backdropText',
            title: 'Giant background word',
            type: 'string',
            group: 'layout',
            description: 'Short and in capitals works best, for example VOID ROOM.',
            validation: (r) => r.max(24),
            hidden: ({parent}) => parent?.layout !== 'poster',
        }),
        defineField({
            name: 'backdropColor',
            title: 'Giant word color',
            type: 'color',
            group: 'colors',
            options: colorOptions,
            validation: solidOnly,
            hidden: ({parent}) => parent?.layout !== 'poster',
        }),
        defineField({
            name: 'tags',
            title: 'Small tags',
            type: 'array',
            of: [{type: 'string', validation: (r: any) => r.max(16)}],
            group: 'layout',
            description: 'Up to 2 small labels above the title, like CHARACTER or VOID.',
            validation: (r) => r.max(2),
            hidden: ({parent}) => parent?.layout !== 'poster',
        }),
        defineField({
            name: 'sideText',
            title: 'Vertical side text',
            type: 'string',
            group: 'layout',
            description: 'A short line written vertically on the right edge (any language).',
            validation: (r) => r.max(24),
            hidden: ({parent}) => parent?.layout !== 'poster',
        }),
        defineField({
            name: 'titleAccentLine',
            title: 'Title line to highlight',
            type: 'number',
            group: 'layout',
            description: 'Which title line gets the highlight color: 1, 2, 3. Leave empty for none.',
            validation: (r) => r.integer().min(1).max(3),
            hidden: ({parent}) => parent?.layout !== 'poster',
        }),
        defineField({
            name: 'titleAccentColor',
            title: 'Highlight color',
            type: 'color',
            group: 'colors',
            options: colorOptions,
            validation: solidOnly,
            hidden: ({parent}) => parent?.layout !== 'poster',
        }),

        // ---- Figure position ----
        defineField({
            name: 'figureSide',
            title: 'Figure side',
            type: 'string',
            group: 'layout',
            description: 'Classic layout only. Desktop: the figure sits left or right of the text. Mobile: it is aligned left or right under the text.',
            options: {list: [{title: 'Left', value: 'left'}, {title: 'Right', value: 'right'}], layout: 'radio', direction: 'horizontal'},
            initialValue: 'right',
            hidden: ({parent}) => parent?.layout === 'poster',
        }),
        defineField({
            name: 'figureSideApplyTo',
            title: 'Apply the side to',
            type: 'string',
            group: 'layout',
            description: 'Devices that use the side above. The other devices keep the default layout (right on desktop, centered on mobile).',
            options: {
                list: [
                    {title: 'Both', value: 'both'},
                    {title: 'Desktop only', value: 'desktop'},
                    {title: 'Mobile only', value: 'mobile'},
                ],
                layout: 'radio',
                direction: 'horizontal',
            },
            initialValue: 'both',
            hidden: ({parent}) => parent?.layout === 'poster',
        }),

        // ---- Figure animation ----
        defineField({
            name: 'figureAnimation',
            title: 'Animation',
            type: 'object',
            group: 'animation',
            description: "Plays every time this banner comes into view. Leave empty for the default smooth slide-in.",
            options: {columns: 2},
            fields: [
                defineField({
                    name: 'type',
                    type: 'string',
                    options: {
                        list: [
                            {title: 'Slide in', value: 'slide'},
                            {title: 'Fade', value: 'fade'},
                            {title: 'Slide in + fade', value: 'slide-fade'},
                            {title: 'None', value: 'none'},
                        ],
                    },
                }),
                defineField({
                    name: 'direction',
                    title: 'Slide from',
                    type: 'string',
                    description: '"Automatic" slides in from its own side on desktop and from below on mobile.',
                    options: {
                        list: [
                            {title: 'Automatic', value: 'auto'},
                            {title: 'Left', value: 'left'},
                            {title: 'Right', value: 'right'},
                            {title: 'Top', value: 'top'},
                            {title: 'Bottom', value: 'bottom'},
                        ],
                    },
                    hidden: ({parent}) => !['slide', 'slide-fade'].includes(parent?.type),
                }),
                defineField({
                    name: 'ease',
                    title: 'Easing',
                    type: 'string',
                    options: {
                        list: [
                            {title: 'Smooth', value: 'power3.out'},
                            {title: 'Soft', value: 'power2.out'},
                            {title: 'Snappy', value: 'expo.out'},
                            {title: 'Overshoot (bouncy)', value: 'back.out(1.4)'},
                            {title: 'Elastic', value: 'elastic.out(1,0.6)'},
                            {title: 'Gentle in-out', value: 'sine.inOut'},
                            {title: 'Linear', value: 'none'},
                        ],
                    },
                    hidden: ({parent}) => parent?.type === 'none',
                }),
                defineField({
                    name: 'duration',
                    title: 'Duration (ms) — 1 sec = 1000 ms',
                    type: 'number',
                    description: 'How long the animation takes, in milliseconds. 200 to 3000.',
                    validation: (r) => r.min(200).max(3000),
                    hidden: ({parent}) => parent?.type === 'none',
                }),
                defineField({
                    name: 'delay',
                    title: 'Delay (ms) — 1 sec = 1000 ms',
                    type: 'number',
                    description: 'How long to wait before it starts, in milliseconds. 0 to 2000.',
                    validation: (r) => r.min(0).max(2000),
                    hidden: ({parent}) => parent?.type === 'none',
                }),
            ],
        }),

        // ---- Text colors ----
        defineField({
            name: 'titleColor',
            title: 'Title text color',
            type: 'color',
            description: 'Leave empty for the One Piece red.',
            group: 'colors',
            options: colorOptions,
            validation: solidOnly,
        }),
        defineField({
            name: 'titleShadowColor',
            title: 'Title text shadow color',
            type: 'color',
            description: 'Leave empty for the One Piece brown.',
            group: 'colors',
            options: colorOptions,
            validation: solidOnly,
        }),
        defineField({
            name: 'bodyColorMode',
            title: 'Body text color',
            type: 'string',
            group: 'colors',
            description: 'Applies to the description and small texts, not the title or the button. Brown when no colors are set.',
            options: {
                list: [
                    {title: 'Same as title', value: 'same'},
                    {title: 'Custom', value: 'custom'},
                ],
                layout: 'radio',
                direction: 'horizontal',
            },
            initialValue: 'same',
        }),
        defineField({
            name: 'bodyColor',
            title: 'Custom body text color',
            type: 'color',
            group: 'colors',
            options: colorOptions,
            validation: solidOnly,
            hidden: ({parent}) => parent?.bodyColorMode !== 'custom',
        }),

        // ---- Button style ----
        defineField({
            name: 'buttonShape',
            title: 'Button shape',
            type: 'string',
            group: 'colors',
            description: 'The button only shows when the banner has a link.',
            options: {
                list: [
                    {title: 'Default (pill)', value: 'match'},
                    {title: 'Classic (square edges)', value: 'classic'},
                    {title: 'Semi-rounded', value: 'semi'},
                ],
                layout: 'radio',
            },
        }),
        defineField({
            name: 'buttonColor',
            title: 'Button fill color',
            type: 'color',
            group: 'colors',
            description: "Leave empty for the One Piece red.",
            options: colorOptions,
            validation: solidOnly,
        }),
        defineField({
            name: 'buttonTextColor',
            title: 'Button text color',
            type: 'color',
            group: 'colors',
            description: "Leave empty for the One Piece cream.",
            options: colorOptions,
            validation: solidOnly,
        }),

        defineField({name: 'linkLabel', type: 'string', group: 'content', title: 'Button label'}),
        defineField({
            name: 'linkHref',
            type: 'string',
            group: 'content',
            title: 'Button link',
            description: 'For example #shop, or a full URL.',
        }),
        defineField({
            name: 'order',
            type: 'number',
            group: 'content',
            description: 'Lower numbers show first.',
            initialValue: 10,
        }),
        defineField({
            name: 'active',
            type: 'boolean',
            group: 'content',
            title: 'Show on site',
            initialValue: true,
        }),

        // Retired style pickers. Hidden, and ignored by the site; they only stay here so banners
        // saved with them don't show an "unknown field" warning.
        ...['theme', 'buttonTheme'].map((name) =>
            defineField({
                name,
                type: 'string',
                hidden: true,
                readOnly: true,
                deprecated: {reason: 'Every banner uses the One Piece look.'},
            }),
        ),
    ],
    orderings: [{title: 'Display order', name: 'order', by: [{field: 'order', direction: 'asc'}]}],
    preview: {
        select: {title: 'title', media: 'figure', active: 'active'},
        prepare: ({title, media, active}) => ({
            title,
            subtitle: active === false ? 'Hidden' : 'Visible',
            media,
        }),
    },
});
