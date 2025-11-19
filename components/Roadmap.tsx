import React from 'react';
import { CheckCircle2, Circle, Clock, Rocket, Calendar, ExternalLink, MessageSquarePlus } from 'lucide-react';

interface RoadmapItem {
  title: string;
  description: string;
  completed: boolean;
}

interface RoadmapSection {
  title: string;
  period: string;
  icon: React.ReactNode;
  status: 'completed' | 'in-progress' | 'planned' | 'future';
  items: RoadmapItem[];
}

export const Roadmap: React.FC = () => {
  const roadmapData: RoadmapSection[] = [
    {
      title: 'Completed',
      period: 'Q3-Q4 2025',
      icon: <CheckCircle2 className="text-green-400" size={20} />,
      status: 'completed',
      items: [
        { title: 'Core simulation engine with Gemini AI', description: 'Natural language to JSON generation', completed: true },
        { title: 'Zod schema validation and parsing', description: 'Runtime type validation for contracts', completed: true },
        { title: 'Web Playground interface', description: 'Interactive simulation testing environment', completed: true },
        { title: 'Export to OpenAPI, Prisma, and NestJS', description: 'Production code generation', completed: true },
        { title: 'Multi-model support', description: 'Flash and Pro model selection', completed: true },
        { title: 'Simulation configuration', description: 'Latency, error rate, temperature controls', completed: true },
        { title: 'Contract management with version history', description: 'CRUD operations and versioning', completed: true },
        { title: 'Mobile responsive design', description: 'Full mobile and tablet support', completed: true },
        { title: 'In-app documentation', description: 'Comprehensive usage guides', completed: true },
      ]
    },
    {
      title: 'In Progress',
      period: 'Q4 2025',
      icon: <Clock className="text-yellow-400" size={20} />,
      status: 'in-progress',
      items: [
        { title: 'Caching System', description: 'Cache responses for faster repeated queries', completed: false },
        { title: 'Batch Requests', description: 'Simulate multiple endpoints simultaneously', completed: false },
        { title: 'Custom Prompts', description: 'User-defined system instructions for AI', completed: false },
        { title: 'Response History', description: 'View and compare previous simulations', completed: false },
      ]
    },
    {
      title: 'Planned',
      period: 'Q1 2026',
      icon: <Calendar className="text-blue-400" size={20} />,
      status: 'planned',
      items: [
        { title: 'Team Collaboration', description: 'Share contracts and configurations', completed: false },
        { title: 'GraphQL Support', description: 'Generate GraphQL schemas and resolvers', completed: false },
        { title: 'VS Code Extension', description: 'Simulate APIs directly from your editor', completed: false },
        { title: 'CI/CD Integration', description: 'Automated contract testing in pipelines', completed: false },
        { title: 'Webhook Simulation', description: 'Test webhook payloads and events', completed: false },
      ]
    },
    {
      title: 'Future',
      period: '2026+',
      icon: <Rocket className="text-purple-400" size={20} />,
      status: 'future',
      items: [
        { title: 'Self-hosted Option', description: 'Deploy your own AISQL instance', completed: false },
        { title: 'Multiple AI Providers', description: 'Support for OpenAI, Anthropic, Mistral', completed: false },
        { title: 'API Marketplace', description: 'Share and discover community contracts', completed: false },
        { title: 'Real-time Collaboration', description: 'Live contract editing with teams', completed: false },
        { title: 'Analytics Dashboard', description: 'Track usage patterns and popular schemas', completed: false },
      ]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'border-green-500/30 bg-green-500/5';
      case 'in-progress': return 'border-yellow-500/30 bg-yellow-500/5';
      case 'planned': return 'border-blue-500/30 bg-blue-500/5';
      case 'future': return 'border-purple-500/30 bg-purple-500/5';
      default: return 'border-slate-700 bg-surface';
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">Roadmap</h1>
        <p className="text-slate-400">
          Our development roadmap for AISQL Contracts. Last updated: November 19, 2025.
        </p>
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {roadmapData.map((section) => (
          <div key={section.title} className={`rounded-xl border p-4 ${getStatusColor(section.status)}`}>
            <div className="flex items-center gap-2 mb-2">
              {section.icon}
              <span className="text-sm font-medium text-white">{section.title}</span>
            </div>
            <p className="text-xs text-slate-400">{section.period}</p>
            <p className="text-lg font-bold text-white mt-1">{section.items.length} items</p>
          </div>
        ))}
      </div>

      {/* Roadmap Sections */}
      <div className="space-y-6">
        {roadmapData.map((section) => (
          <div key={section.title} className={`rounded-xl border ${getStatusColor(section.status)} overflow-hidden`}>
            {/* Section Header */}
            <div className="p-4 sm:p-6 border-b border-slate-700/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {section.icon}
                  <div>
                    <h2 className="text-lg font-semibold text-white">{section.title}</h2>
                    <p className="text-sm text-slate-400">{section.period}</p>
                  </div>
                </div>
                <span className="text-sm text-slate-500">
                  {section.items.filter(i => i.completed).length}/{section.items.length} completed
                </span>
              </div>
            </div>

            {/* Items */}
            <div className="p-4 sm:p-6">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {section.items.map((item, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border transition-all ${
                      item.completed
                        ? 'border-green-500/20 bg-green-500/5'
                        : 'border-slate-700 bg-slate-800/50 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {item.completed ? (
                        <CheckCircle2 className="text-green-400 mt-0.5 flex-shrink-0" size={16} />
                      ) : (
                        <Circle className="text-slate-500 mt-0.5 flex-shrink-0" size={16} />
                      )}
                      <div>
                        <h3 className={`text-sm font-medium ${item.completed ? 'text-green-300' : 'text-white'}`}>
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-400 mt-1">{item.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Feature Request CTA */}
      <div className="mt-8 p-6 rounded-xl border border-slate-700 bg-surface text-center">
        <MessageSquarePlus className="mx-auto text-primary mb-3" size={32} />
        <h3 className="text-lg font-semibold text-white mb-2">Have a Feature Request?</h3>
        <p className="text-sm text-slate-400 mb-4">
          We'd love to hear your ideas! Open an issue on GitHub with the "enhancement" label.
        </p>
        <a
          href="https://github.com/lukchamo/aisql-v1/issues/new?labels=enhancement"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg font-medium transition-colors"
        >
          <ExternalLink size={16} />
          Open Issue on GitHub
        </a>
      </div>

      {/* Developer Info */}
      <div className="mt-6 text-center text-sm text-slate-500">
        <p>Developed by <span className="text-slate-300">Luis Carlos Charris Molina</span> (Lucho con IA)</p>
      </div>
    </div>
  );
};
