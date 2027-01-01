/**
 * WebMCP: lets an AI agent running in the visitor's browser use the page through named tools
 * instead of guessing at the layout. Read-only, text only: no tool returns artwork.
 * Does nothing in browsers without support.
 */
interface Tool {
    name: string;
    description: string;
    inputSchema: object;
    annotations?: {readOnlyHint?: boolean};
    execute: (input: any) => Promise<{content: {type: 'text'; text: string}[]}>;
}
type ModelContext = {registerTool?: (tool: Tool) => unknown};

const text = (value: unknown) => ({
    content: [{type: 'text' as const, text: typeof value === 'string' ? value : JSON.stringify(value)}],
});
const noInput = {type: 'object', properties: {}};

export const initWebMcp = () => {
    const context = (navigator as Navigator & {modelContext?: ModelContext}).modelContext;
    if (!context?.registerTool) return;

    const cards = [...document.querySelectorAll<HTMLElement>('[data-tarot]')];
    const links = [...document.querySelectorAll<HTMLAnchorElement>('#askme a[href^="https:"], #askme a[href^="mailto:"]')];

    const tools: Tool[] = [
        {
            name: 'list_designs',
            description: 'List the Kino Koneko designs shown on this page, with their titles and descriptions.',
            inputSchema: noInput,
            annotations: {readOnlyHint: true},
            execute: async () => text(cards.map((card) => ({
                title: card.dataset.title,
                description: card.querySelector('[data-card-text]')?.textContent ?? '',
            }))),
        },
        {
            name: 'show_design',
            description: 'Open one design on screen for the visitor, by its title (see list_designs).',
            inputSchema: {
                type: 'object',
                properties: {title: {type: 'string', description: 'Title of the design'}},
                required: ['title'],
            },
            execute: async ({title}) => {
                const wanted = String(title ?? '').trim().toLowerCase();
                const card = cards.find((c) => c.dataset.title?.toLowerCase() === wanted);
                if (!card) return text(`No design called "${title}". Available: ${cards.map((c) => c.dataset.title).join(', ')}.`);
                document.dispatchEvent(new CustomEvent('show-design', {detail: card}));
                return text(`"${card.dataset.title}" is now open on screen.`);
            },
        },
        {
            name: 'get_contact_info',
            description: 'Get the ways to contact Kino Koneko, for questions or orders. The site has no online checkout.',
            inputSchema: noInput,
            annotations: {readOnlyHint: true},
            execute: async () => text(links.map((a) => a.href.replace('mailto:', 'Email: ')).join('\n')),
        },
    ];
    for (const tool of tools) {
        try {
            Promise.resolve(context.registerTool(tool)).catch(() => {});
        } catch {
            // an experimental browser API: never let it break the page
        }
    }
};
