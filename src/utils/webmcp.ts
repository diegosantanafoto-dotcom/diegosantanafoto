interface WebMCPToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (input?: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface NavigatorWithModelContext extends Navigator {
  modelContext?: {
    registerTool: (tool: WebMCPToolDefinition) => void;
  };
}

let webMcpRegistered = false;

export function registerStudioWebMcpTools(): void {
  if (typeof window === 'undefined' || webMcpRegistered) return;
  const nav = navigator as NavigatorWithModelContext;
  const mc = nav.modelContext;
  if (!mc || typeof mc.registerTool !== 'function') return;

  webMcpRegistered = true;

  try {
    mc.registerTool({
      name: 'get_studio_info',
      description: 'Get verified overview, services, languages (DE/EN), and contact details for Diego Santana Foto (diegosantanafoto.com) in St. Gallen, Switzerland.',
      inputSchema: {
        type: 'object',
        properties: {},
      },
      execute: async () => ({
        name: 'Diego Santana Foto',
        founder: 'Diego Sánchez Santana',
        experience: '15+ years',
        notableClients: ['Stadler IT', 'Ático Norte', 'Fluge AV', 'Monkie Films'],
        location: 'St. Gallen, Switzerland',
        languages: ['de', 'en'],
        email: 'diegosantanaphoto@gmail.com',
        phone: '+41 76 215 52 03',
        website: 'https://diegosantanafoto.com',
        services: ['Editorial Photography', 'Cinema & Commercial Video', 'Digital, Branding & AI Solutions'],
      }),
    });

    mc.registerTool({
      name: 'list_portfolio_categories',
      description: 'List available portfolio and service categories on diegosantanafoto.com.',
      inputSchema: {
        type: 'object',
        properties: {},
      },
      execute: async () => ({
        photography: ['bodas', 'lifestyle', 'retratos', 'moda', 'marcas'],
        sections: ['portfolio', 'projects', 'videos', 'digital', 'about', 'contact'],
        currency: 'CHF',
      }),
    });

    mc.registerTool({
      name: 'navigate_section',
      description: 'Navigate diegosantanafoto.com to a specific section such as portfolio, projects, videos, digital, about, or contact.',
      inputSchema: {
        type: 'object',
        properties: {
          section: {
            type: 'string',
            enum: ['home', 'portfolio', 'projects', 'videos', 'digital', 'about', 'contact'],
          },
        },
        required: ['section'],
      },
      execute: async (input) => {
        const section = String(input?.section || 'home').toLowerCase();
        window.dispatchEvent(new CustomEvent('dsf:navigate', { detail: { section } }));
        return { navigatedTo: section };
      },
    });
  } catch {
    // Ignore if browser modelContext rejects duplicate registrations
  }
}
