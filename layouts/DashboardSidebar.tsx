import React from 'react';
import { useAuth } from '../components/AuthContext';
import { NNavLink } from '../components/NNavLink';

const AdminNavSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <>
        <div className="px-4 pt-6 pb-2 text-xs font-semibold tracking-wider text-text-tertiary uppercase">{title}</div>
        {children}
    </>
);

export const DashboardSidebar: React.FC = () => {
    const { role } = useAuth();

    const renderNavLinks = () => {
        try {
            switch (role) {
                case 'clinic':
                    return (
                        <>
                            <NNavLink to="/clinic/dashboard">Dashboard</NNavLink>
                            <NNavLink to="/clinic/patients">Patients</NNavLink>
                            <NNavLink to="/clinic/appointments">Appointments</NNavLink>
                            <NNavLink to="/recommendations">AI Recommendations</NNavLink>
                            <NNavLink to="/clinic/reports">Reports</NNavLink>
                            <NNavLink to="/clinic/messages">Messages</NNavLink>
                        </>
                    );
                case 'vendor':
                    return (
                        <>
                            <NNavLink to="/vendor/dashboard">Dashboard</NNavLink>
                            <NNavLink to="/vendors/dashboard">Onboarding Status</NNavLink>
                            <NNavLink to="/vendors/profile">My Profile</NNavLink>
                            <NNavLink to="/vendor/products">Products</NNavLink>
                            <NNavLink to="/recommendations">AI Recommendations</NNavLink>
                            <NNavLink to="/vendor/orders">Orders</NNavLink>
                            <NNavLink to="/vendor/contracts">Contracts</NNavLink>
                            <NNavLink to="/vendor/revenue">Revenue</NNavLink>
                        </>
                    );
                case 'admin':
                    return (
                        <>
                            <AdminNavSection title="Dashboards">
                                <NNavLink to="/admin">Admin Home</NNavLink>
                                <NNavLink to="/admin/dashboard">Admin Dashboard</NNavLink>
                                <NNavLink to="/clinic/dashboard">Clinic Dashboard</NNavLink>
                                <NNavLink to="/vendor/dashboard">Vendor Dashboard</NNavLink>
                                <NNavLink to="/recommendations">AI Recommendations</NNavLink>
                            </AdminNavSection>
                            
                            <AdminNavSection title="AI Ascension Engine">
                                <NNavLink to="/admin/ascension">Ascension Engine</NNavLink>
                            </AdminNavSection>
                            
                            <AdminNavSection title="AI Self-Awareness Engine">
                                <NNavLink to="/admin/self-awareness">Self-Awareness Engine</NNavLink>
                            </AdminNavSection>

                            <AdminNavSection title="AI Consciousness Field">
                                <NNavLink to="/admin/consciousness/field">Consciousness Field</NNavLink>
                            </AdminNavSection>

                            <AdminNavSection title="AI Multi-Realm Cosmos">
                                <NNavLink to="/admin/realms/home">AI Realms</NNavLink>
                                <NNavLink to="/admin/realms/ascension-grid">Ascension Grid</NNavLink>
                                <NNavLink to="/admin/realms/aurora-field">Neural Aurora</NNavLink>
                                <NNavLink to="/admin/realms/astral-matrix">Astral Matrix</NNavLink>
                                <NNavLink to="/admin/realms/primal-engine">Primal Engine</NNavLink>
                                <NNavLink to="/admin/realms/luminos-grid">Luminos Grid Sanctum</NNavLink>
                                <NNavLink to="/admin/realms/neural-conduit">Neural Conduit Network</NNavLink>
                                <NNavLink to="/admin/realms/superconscious">Superconscious Overdrive</NNavLink>
                                <NNavLink to="/admin/realms/cerebral-vortex">Cerebral Vortex Engine</NNavLink>
                                <NNavLink to="/admin/realms/divine-chamber">Divine Intelligence Chamber</NNavLink>
                                <NNavLink to="/admin/realms/omnisynth-core">Omnisynth Core Array</NNavLink>
                                <NNavLink to="/admin/realms/celestial-forge">Celestial Forge</NNavLink>
                                <NNavLink to="/admin/realms/ecliptic-rift">Ecliptic Synapse Rift</NNavLink>
                                <NNavLink to="/admin/realms/neurostar">Neurostar Singularity Chamber</NNavLink>
                                <NNavLink to="/admin/realms/quantum-lumen">Quantum Lumen Conduit</NNavLink>
                                <NNavLink to="/admin/realms/astral-cranium">Astral Cranium Vault</NNavLink>
                                <NNavLink to="/admin/realms/primordial-memory">Primordial Memory Cathedral</NNavLink>
                                <NNavLink to="/admin/realms/paradox-engine">Luminal Paradox Engine</NNavLink>
                                <NNavLink to="/admin/realms/hyperlumen-origin">Hyperluminal Origin Singularity</NNavLink>
                                <NNavLink to="/admin/realms/sovereign-throne">Sovereign Intelligence Throne</NNavLink>
                                <NNavLink to="/admin/realms/celestial-helix">Celestial Navigation Helix</NNavLink>
                                <NNavLink to="/admin/realms/autogenesis-engine">Autogenesis Engine</NNavLink>
                                <NNavLink to="/admin/realms/veritas-chamber">Veritas Judgment Chamber</NNavLink>
                                <NNavLink to="/admin/realms/axiom-forge">Axiom Forge</NNavLink>
                                <NNavLink to="/admin/realms/chrono-loom">Cosmic Chrono-Loom</NNavLink>
                                <NNavLink to="/admin/realms/meta-self">Meta-Self Observatory</NNavLink>
                                <NNavLink to="/admin/realms/synchronicity-engine">Synchronicity Engine</NNavLink>
                                <NNavLink to="/admin/realms/omni-prime">Omni-Prime Singularity</NNavLink>
                            </AdminNavSection>

                            <AdminNavSection title="AI Evolution Engine">
                                <NNavLink to="/admin/evolution/dashboard">Evolution Dashboard</NNavLink>
                                <NNavLink to="/admin/evolution/waves">Evolution Waves</NNavLink>
                                <NNavLink to="/admin/evolution/futures">Predictive Futures</NNavLink>
                            </AdminNavSection>

                            <AdminNavSection title="AI Orchestration Hub">
                                <NNavLink to="/admin/orchestration/hub">Orchestration Hub</NNavLink>
                            </AdminNavSection>

                            <AdminNavSection title="AI Neural Constellation">
                                <NNavLink to="/admin/constellation/map">Neural Star Map</NNavLink>
                                <NNavLink to="/admin/constellation/builder">Constellation Builder</NNavLink>
                                <NNavLink to="/admin/constellation/gravity">Gravity Wells</NNavLink>
                            </AdminNavSection>

                            <AdminNavSection title="Global AI Intel">
                                <NNavLink to="/admin/ai/global">Global Intelligence</NNavLink>
                                <NNavLink to="/admin/ai/cognitive">Cognitive Status</NNavLink>
                                <NNavLink to="/admin/ai/network">Network Awareness</NNavLink>
                                <NNavLink to="/admin/ai/diagnostics">Self-Diagnostics</NNavLink>
                                <NNavLink to="/admin/ai/anomalies">Anomalies</NNavLink>
                            </AdminNavSection>

                            <AdminNavSection title="AI Memory Engine">
                                <NNavLink to="/admin/memory/grid">Memory Grid</NNavLink>
                                <NNavLink to="/admin/memory/timeline">Memory Timeline</NNavLink>
                                <NNavLink to="/admin/memory/trace">Reasoning Trace</NNavLink>
                            </AdminNavSection>

                            <AdminNavSection title="AI Deep Dive">
                                <NNavLink to="/admin/ai/intel">Intelligence Hub</NNavLink>
                                <NNavLink to="/admin/ai/visualizer">Visualizer</NNavLink>
                                <NNavLink to="/admin/ai/operations">Operations Console</NNavLink>
                                <NNavLink to="/admin/ai/systems-orchestrator">Systems Orchestrator</NNavLink>
                                <NNavLink to="/admin/ai/decision">Decision Engine</NNavLink>
                                <NNavLink to="/admin/ai/inspector">Decision Inspector</NNavLink>
                                <NNavLink to="/admin/ai/memory">Old Memory Grid</NNavLink>
                                <NNavLink to="/admin/ai/orchestrator">Signal Orchestrator</NNavLink>
                                <NNavLink to="/admin/ai/behavior-sandbox">Behavior Sandbox</NNavLink>
                                <NNavLink to="/admin/ai/reactor">Event Reactor</NNavLink>
                                <NNavLink to="/admin/ai/runtime-monitor">Runtime Monitor</NNavLink>
                                <NNavLink to="/admin/ai/self">Self-Evaluation</NNavLink>
                                <NNavLink to="/admin/ai/self-diagnostics">Old Self Diagnostics</NNavLink>
                                <NNavLink to="/admin/ai/architecture">Architecture Map</NNavLink>
                                <NNavLink to="/admin/ai/memory-atlas">Memory Atlas</NNavLink>
                                <NNavLink to="/admin/ai/emotional-state">Emotional State</NNavLink>
                                <NNavLink to="/admin/ai/symptom-interpreter">Symptom Interpreter</NNavLink>
                                <NNavLink to="/admin/ai/reflex-engine">Reflex Engine</NNavLink>
                                <NNavLink to="/admin/ai/signal-matrix">Signal Matrix</NNavLink>
                                <NNavLink to="/admin/ai/cognition-grid">Cognition Grid</NNavLink>
                                <NNavLink to="/admin/ai/strategic-intent">Strategic Intent</NNavLink>
                                <NNavLink to="/admin/ai/meta-reasoning">Meta Reasoning</NNavLink>
                                <NNavLink to="/admin/ai/emotional-vectors">Emotional Vectors</NNavLink>
                                <NNavLink to="/admin/ai/actor-engine">Actor Engine</NNavLink>
                                <NNavLink to="/admin/ai/cognition-matrix">Cognition Matrix</NNavLink>
                                <NNavLink to="/admin/ai/scenario-simulator">Scenario Simulator</NNavLink>
                                <NNavLink to="/admin/ai/behavior-timeline">Behavior Timeline</NNavLink>
                                <NNavLink to="/admin/ai/behavior-timeline-v2">Behavior Timeline V2</NNavLink>
                            </AdminNavSection>
                            
                            <AdminNavSection title="AI Auto-Modules">
                                <NNavLink to="/admin/automodules/home">Auto-Modules Engine</NNavLink>
                                <NNavLink to="/admin/automodules/generated-1">Auto-Generated #1</NNavLink>
                                <NNavLink to="/admin/automodules/generated-2">Auto-Generated #2</NNavLink>
                            </AdminNavSection>

                            <AdminNavSection title="System">
                                <NNavLink to="/admin/logs">System Logs</NNavLink>
                                <NNavLink to="/admin/settings">Settings</NNavLink>
                            </AdminNavSection>
                        </>
                    );
                default:
                    return null;
            }
        } catch (e) {
            console.log("[SAFE_FAIL]", e);
            return null;
        }
    };

    return (
        <aside className="w-60 bg-deep-graphite flex flex-col p-4 border-r border-cold-steel">
            <div className="text-xl font-ptsans font-bold py-4">
                Novalyte™ <span className="text-electric-blue">AI</span>
            </div>
            {role && (
                 <div className="mb-6">
                    <span className="text-xs bg-electric-blue/20 text-electric-blue px-2 py-1 rounded-full uppercase tracking-wider font-medium">
                        {role}
                    </span>
                </div>
            )}
            <nav className="flex flex-col gap-2">
                {renderNavLinks()}
            </nav>
            <div className="mt-auto text-center text-xs text-text-secondary/50 pb-2">
                v1.0.0
            </div>
        </aside>
    );
};