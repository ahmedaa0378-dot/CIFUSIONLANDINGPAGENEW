import { Link } from 'react-router-dom';
import { Brain, Lightbulb, GitBranch, BarChart3, Repeat, Shield, ArrowRight, ChevronRight, Zap, Target, CheckCircle2, ClipboardCheck, Map, Settings2, MessageSquare } from 'lucide-react';

const capabilities = [
  {
    icon: Lightbulb, title: 'Guided Idea Submission',
    desc: 'A step-by-step wizard that helps any employee articulate their improvement idea — no training required. The AI asks smart follow-up questions to capture full context.',
    details: ['Category & area selection', 'Problem description wizard', 'Impact estimation helper', 'Photo & document attachments'],
    img: '/platform-idea-submission.png',
  },
  {
    icon: Brain, title: 'AI Analysis Engine',
    desc: 'AI analyzes every submission and recommends the optimal Lean Six Sigma methodology. It considers problem type, scope, data availability, and organizational context.',
    details: ['DMAIC, Kaizen, 5 Whys, FMEA, A3', 'Confidence scoring', 'Methodology justification', 'Alternative recommendations'],
    img: '/platform-ai-analysis.png',
  },
  {
    icon: GitBranch, title: 'Smart Approval Workflow',
    desc: 'Configurable two-level (or N-level) approval flow. Managers and CSI Heads see AI recommendations alongside the original submission.',
    details: ['Role-based routing', 'Bulk approval actions', 'Comments & feedback loop', 'Escalation rules'],
    img: '/platform-approval-workflow.png',
  },
  {
    icon: Target, title: 'Project Execution',
    desc: 'Approved ideas become tracked projects on Kanban boards with automatic progress calculation, milestone tracking, and team assignment.',
    details: ['Kanban boards with drag & drop', 'Milestone & phase tracking', 'Team member assignment', 'Auto progress calculation'],
    img: '/platform-project-kanban.png',
  },
  {
    icon: BarChart3, title: 'ROI & Impact Tracking',
    desc: 'Measure documented savings, track cost avoidance, and validate ROI across every improvement project with real-time analytics.',
    details: ['Financial impact tracking', 'Before/after metrics', 'Savings validation workflow', 'Executive dashboards'],
    img: '/platform-roi-tracking.png',
  },
  {
    icon: Repeat, title: 'Multi-Site Replication',
    desc: 'When an improvement proves successful, replicate it across facilities with one click. Track adoption and impact at every site.',
    details: ['One-click replication', 'Site-specific adaptation', 'Replication success tracking', 'Cross-site benchmarking'],
    img: '/platform-replication.png',
  },
];

const newCapabilities = [
  {
    icon: ClipboardCheck, title: 'Framework Studio: Assessments',
    desc: 'Start top-down. Assess your organization against ISO 9001 or run the Industry 4.0 Readiness Assessment, then let AI turn the gaps into prioritised recommendations and projects.',
    details: ['Upload an existing report or answer a guided questionnaire', 'ISO 9001 gap assessment', 'Industry 4.0 readiness, scored in bands 0 to 5', 'Bring your own framework or standard', 'Findings become projects in one click'],
  },
  {
    icon: Map, title: 'Strategy and Roadmap Board',
    desc: 'One board from strategic goal to finished task. Plan on a timeline, run the work on a board, and rank the portfolio by impact.',
    details: ['Strategy, Roadmap, Board, List and Prioritise views', 'Gantt timeline with editable dates', 'Goals, sub-goals, tasks and subtasks', 'Prioritisation scoring you control'],
  },
  {
    icon: MessageSquare, title: 'AI Assistant',
    desc: 'An assistant that speaks the language of continuous improvement, knows which screen and record you are on, and points you to the next step.',
    details: ['Aware of the screen and record in front of you', 'Answers with links to the right place in CIFusion', 'Coaching inside every Lean Six Sigma template', 'Monthly chat credits per user'],
  },
  {
    icon: Settings2, title: 'Admin Center',
    desc: 'Configure CIFusion to match how your organization works, without code. Each department gets a workspace with its own roles and vocabulary.',
    details: ['Workspaces, departments and role names', 'Approval workflows and project lifecycle gates', 'Savings rules, custom fields and terminology', 'AI governance, audit log and data retention'],
  },
];

const lssTemplates = [
  { name: 'DMAIC', desc: 'Define, Measure, Analyze, Improve, Control — for complex, data-driven problems.' },
  { name: 'Kaizen', desc: 'Rapid improvement events for quick wins and team-driven solutions.' },
  { name: '5 Whys', desc: 'Root cause analysis through iterative questioning — AI builds each question on the last.' },
  { name: 'FMEA', desc: 'Failure Mode and Effects Analysis for proactive risk identification.' },
  { name: 'A3', desc: 'Structured problem-solving on a single page — the Toyota way.' },
];

export default function Platform() {
  return (
    <div>
      {/* Hero */}
      <section className="section-padding pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute top-[30%] left-[15%] w-[500px] h-[500px] bg-purple-500/5 dark:bg-purple-500/10 rounded-full blur-[120px]" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="text-xs font-mono font-medium text-purple-600 dark:text-purple-400 tracking-widest uppercase mb-3">Platform</p>
          <h1 className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight mb-6 leading-tight text-gray-900 dark:text-white">
            The Operating System for <span className="gradient-text">Operational Savings</span>
          </h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed mb-8">
            From assessment and idea to documented savings. CIFusion connects strategy and the shop floor in one pipeline, with AI at every step.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/demo" className="btn-primary inline-flex items-center gap-2">Request a Demo <ArrowRight className="w-4 h-4" /></Link>
            <Link to="/pricing" className="btn-secondary inline-flex items-center gap-2">View Pricing <ChevronRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </section>

      {/* Workflow steps */}
      <section className="section-padding py-16 border-y border-gray-200/50 dark:border-purple-500/8 bg-gray-50/50 dark:bg-gray-950/30">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {['Assess or Submit', 'Analyze', 'Approve', 'Execute', 'Measure'].map((step, i) => (
              <div key={step} className="relative text-center">
                <div className="w-12 h-12 mx-auto rounded-xl gradient-bg flex items-center justify-center mb-3">
                  <span className="text-white font-heading font-bold text-sm">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <p className="font-heading text-sm font-bold text-gray-900 dark:text-white">{step}</p>
                {i < 4 && <ChevronRight className="hidden md:block absolute top-4 -right-2 w-4 h-4 text-purple-500/30" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section-padding py-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-mono font-medium text-purple-600 dark:text-purple-400 tracking-widest uppercase mb-3">Capabilities</p>
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              Every Tool You Need, <span className="gradient-text">Nothing You Don't</span>
            </h2>
          </div>
          <div className="space-y-8">
            {capabilities.map((cap, i) => (
              <div key={cap.title} className="card-glass p-8 md:p-10 grid md:grid-cols-2 gap-8 items-center">
                <div className={i % 2 === 1 ? 'md:order-2' : ''}>
                  <div className="w-11 h-11 rounded-xl gradient-bg flex items-center justify-center mb-5">
                    <cap.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-heading text-xl font-bold mb-3 text-gray-900 dark:text-white">{cap.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-5">{cap.desc}</p>
                  <ul className="space-y-2">
                    {cap.details.map((d) => (
                      <li key={d} className="flex items-center gap-2.5 text-sm text-gray-500 dark:text-gray-400">
                        <CheckCircle2 className="w-4 h-4 text-purple-500 flex-shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`relative rounded-xl bg-gradient-to-br from-purple-500/5 to-orange-500/5 dark:from-purple-500/10 dark:to-orange-500/5 h-48 md:h-64 overflow-hidden ${i % 2 === 1 ? 'md:order-1' : ''}`}>
                  {/* Fallback icon (shown if image missing) */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <cap.icon className="w-16 h-16 text-purple-500/15" />
                  </div>
                  {/* Screenshot in a light browser-style frame */}
                  <div className="absolute inset-0 p-3 md:p-4">
                    <div className="w-full h-full rounded-lg overflow-hidden border border-gray-200/70 dark:border-gray-700/60 shadow-lg bg-white dark:bg-gray-900">
                      <img
                        src={cap.img}
                        alt={`${cap.title} screen in CIFusion`}
                        className="w-full h-full object-cover object-top"
                        loading="lazy"
                        onError={(e) => { (e.currentTarget.closest('.absolute.inset-0.p-3') as HTMLElement)?.style.setProperty('display', 'none'); }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New capabilities */}
      <section className="section-padding py-24 bg-gray-50/50 dark:bg-gray-950/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full text-[11px] font-extrabold tracking-[2px] uppercase gradient-bg text-white mb-4">New</span>
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              Top-Down Strategy Meets <span className="gradient-text">Bottom-Up Ideas</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-3 max-w-2xl mx-auto">
              Assessments set the direction. Frontline ideas supply the detail. Both land in the same portfolio, are prioritised together, and are tracked to validated savings.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {newCapabilities.map((cap) => (
              <div key={cap.title} className="card-glass p-8 relative overflow-hidden">
                <span className="absolute top-6 right-6 px-2.5 py-1 rounded-full text-[10px] font-extrabold tracking-[1.5px] uppercase bg-orange-500/10 text-orange-600 dark:text-orange-400">New</span>
                <div className="w-11 h-11 rounded-xl gradient-bg flex items-center justify-center mb-5">
                  <cap.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-heading text-xl font-bold mb-3 text-gray-900 dark:text-white">{cap.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-5">{cap.desc}</p>
                <ul className="space-y-2">
                  {cap.details.map((d) => (
                    <li key={d} className="flex items-start gap-2.5 text-sm text-gray-500 dark:text-gray-400">
                      <CheckCircle2 className="w-4 h-4 text-purple-500 flex-shrink-0 mt-0.5" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500 text-center mt-8 max-w-2xl mx-auto">
            Assessments in CIFusion are indicative self-assessments that guide your improvement roadmap. They are not a certification or an official third-party assessment.
          </p>
        </div>
      </section>

      {/* LSS Templates */}
      <section className="section-padding py-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-mono font-medium text-purple-600 dark:text-purple-400 tracking-widest uppercase mb-3">Built-in Methodologies</p>
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              Lean Six Sigma <span className="gradient-text">Templates</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-3 max-w-xl mx-auto">
              Interactive, AI-powered templates that guide users through each methodology with contextual coaching.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {lssTemplates.map((t) => (
              <div key={t.name} className="card-glass p-6 hover:border-purple-500/20 transition-all group">
                <h3 className="font-heading text-lg font-bold mb-2 text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">{t.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-500 leading-relaxed">{t.desc}</p>
              </div>
            ))}
            <div className="card-glass p-6 flex items-center justify-center bg-gradient-to-br from-purple-500/5 to-orange-500/5">
              <div className="text-center">
                <Zap className="w-8 h-8 text-purple-500/30 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-400 dark:text-gray-500">Custom templates on Enterprise</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="section-padding py-24 bg-gray-50/50 dark:bg-gray-950/30">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs font-mono font-medium text-purple-600 dark:text-purple-400 tracking-widest uppercase mb-3">Enterprise-Grade Security</p>
            <h2 className="font-heading text-3xl font-extrabold tracking-tight mb-5 text-gray-900 dark:text-white">
              Built for <span className="gradient-text">Enterprise Trust</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-6">
              Multi-tenant architecture with row-level security, SSO integration, and full data isolation.
            </p>
            <ul className="space-y-3">
              {['Row-level security with data isolation', 'Azure Entra, Okta, Google SSO', 'SCIM user provisioning', 'Audit logging & compliance', 'SOC 2 Type II (in progress)', '99.9% uptime SLA on Enterprise'].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-gray-500 dark:text-gray-400">
                  <Shield className="w-4 h-4 text-purple-500 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-purple-500/5 to-orange-500/5 dark:from-purple-500/10 dark:to-orange-500/5 h-64 md:h-80 flex items-center justify-center">
            <Shield className="w-20 h-20 text-purple-500/15" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding py-20 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-heading text-2xl md:text-3xl font-extrabold tracking-tight mb-4 text-gray-900 dark:text-white">
            Ready to See It <span className="gradient-text">Live?</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6">Book a 30-minute demo and see how CIFusion transforms your CI program.</p>
          <Link to="/demo" className="btn-primary inline-flex items-center gap-2">Request a Demo <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </section>
    </div>
  );
}
