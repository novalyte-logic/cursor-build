import React, { useEffect, useRef } from "react";
import { HashRouter, Routes, Route, Outlet, useLocation } from "react-router-dom";
import ErrorBoundary from "./components/ErrorBoundary";
import { emitEvent } from './lib/events';

// Layouts
import { AppLayout } from "./layouts/AppLayout";
import { PatientAppShell } from "./layouts/PatientAppShell";
import { AssessmentContainer } from "./layouts/AssessmentContainer";

// Protection
import { ProtectedRoute } from "./components/ProtectedRoute";

// NEW PRODUCTION PAGES
import { AboutPage } from "./pages/production/AboutPage";
import { ContactPage as ProductionContactPage } from "./pages/production/ContactPage";
import { MarketplacePage as ProductionMarketplacePage } from "./pages/production/MarketplacePage";
import { VendorsPage as ProductionVendorsPage } from "./pages/production/VendorsPage";
import { HealthSystemPage } from "./pages/production/HealthSystemPage";


// Corporate Pages
import { CorporateHomePage } from "./pages/corporate/CorporateHomePage";
import { PortalPage } from "./pages/corporate/PortalPage";
import { PlatformOverviewPage } from "./pages/corporate/PlatformOverviewPage";
import { TractionMetricsPage } from "./pages/corporate/TractionMetricsPage";
import { InvestorsPage } from "./pages/corporate/InvestorsPage";
import { ContactIRPage } from "./pages/corporate/ContactIRPage";
import { ArchitecturePage } from "./pages/corporate/ArchitecturePage";
import { PartnersNetworkPage } from "./pages/corporate/PartnersNetworkPage";
import { VendorDatabasePage } from "./pages/corporate/VendorDatabasePage";
import { ContactPage } from "./pages/corporate/ContactPage";

// Marketplace Pages
import { MarketplaceHomePage } from "./pages/marketplace/MarketplaceHomePage";
import { CategoryPage } from "./pages/marketplace/CategoryPage";
import { SearchPage } from "./pages/marketplace/SearchPage";
import { VendorDirectoryPage } from "./pages/marketplace/VendorDirectoryPage";
import { ProductDetailPage } from "./pages/marketplace/ProductDetailPage";
import { VendorProfilePage as MarketplaceVendorProfilePage } from "./pages/marketplace/VendorProfilePage";
import ProductIntelPanelPage from "./pages/marketplace/ProductIntelPanelPage";
import CategoryIntelPanelPage from "./pages/marketplace/CategoryIntelPanelPage";

// Auth Pages
import { LoginPage } from "./pages/auth/LoginPage";

// Patient App Pages
import { PatientHomePage } from "./pages/patient/PatientHomePage";
import { PatientProgramsPage } from "./pages/patient/PatientProgramsPage";
import { PatientAppointmentsPage } from "./pages/patient/PatientAppointmentsPage";
import { PatientMessagesPage } from "./pages/patient/PatientMessagesPage";
import { PatientProfilePage } from "./pages/patient/PatientProfilePage";

// Patient Assessment Pages
import { AssessmentStartPage } from "./pages/assessment/AssessmentStartPage";
import { AssessmentStep1Page } from "./pages/assessment/AssessmentStep1Page";
import { AssessmentStep2Page } from "./pages/assessment/AssessmentStep2Page";
import { AssessmentStep3Page } from "./pages/assessment/AssessmentStep3Page";
import { AssessmentStep4Page } from "./pages/assessment/AssessmentStep4Page";
import { AssessmentStep5Page } from "./pages/assessment/AssessmentStep5Page";
import { AssessmentSummaryPage } from "./pages/assessment/AssessmentSummaryPage";

// Dashboard Pages
import { ClinicDashboardPage } from "./pages/dashboard/ClinicDashboardPage";
import { VendorDashboardPage } from "./pages/dashboard/VendorDashboardPage";
import AdminDashboardPage from "./pages/admin/AdminDashboardPage";
import AiIntelligenceHubPage from "./pages/admin/ai/AiIntelligenceHubPage";
import AiSignalsVisualizerPage from "./pages/admin/ai/AiSignalsVisualizerPage";
import AiOperationsConsolePage from "./pages/admin/ai/AiOperationsConsolePage";
import AiDecisionEnginePage from "./pages/admin/ai/AiDecisionEnginePage";
import AiMemoryGridPage from "./pages/admin/ai/AiMemoryGridPage";
import AiSignalOrchestratorPage from "./pages/admin/ai/AiSignalOrchestratorPage";
import AiBehaviorSandboxPage from "./pages/admin/ai/AiBehaviorSandboxPage";
import AiEventReactorPage from "./pages/admin/ai/AiEventReactorPage";
import AiRuntimeMonitorPage from "./pages/admin/ai/AiRuntimeMonitorPage";
import AiSelfEvaluationPage from "./pages/admin/ai/AiSelfEvaluationPage";
import AiDecisionInspectorPage from "./pages/admin/ai/AiDecisionInspectorPage";
import AiArchitectureMapPage from "./pages/admin/ai/AiArchitectureMapPage";
import AiMemoryAtlasPage from "./pages/admin/ai/AiMemoryAtlasPage";
import AiEmotionalStatePage from "./pages/admin/ai/AiEmotionalStatePage";
import AiSymptomInterpreterPage from "./pages/admin/ai/AiSymptomInterpreterPage";
import AiReflexEnginePage from "./pages/admin/ai/AiReflexEnginePage";
import AiSignalMatrixPage from "./pages/admin/ai/AiSignalMatrixPage";
import AiCognitionGridPage from "./pages/admin/ai/AiCognitionGridPage";
import AiStrategicIntentPage from "./pages/admin/ai/AiStrategicIntentPage";
import AiSystemsOrchestratorPage from "./pages/admin/ai/AiSystemsOrchestratorPage";
import AiSelfDiagnosticsPage from "./pages/admin/ai/AiSelfDiagnosticsPage";
import AiMetaReasoningPage from "./pages/admin/ai/AiMetaReasoningPage";
import AiEmotionalVectorPage from "./pages/admin/ai/AiEmotionalVectorPage";
import AiActorEnginePage from "./pages/admin/ai/AiActorEnginePage";
import AiCognitionMatrixPage from "./pages/admin/ai/AiCognitionMatrixPage";
import AiScenarioSimulatorPage from "./pages/admin/ai/AiScenarioSimulatorPage";
import AiBehaviorTimelinePage from "./pages/admin/ai/AiBehaviorTimelinePage";
import AiBehaviorTimelineV2Page from "./pages/admin/ai/AiBehaviorTimelineV2Page";

// Vendor Onboarding Pages
import VendorOnboardingPage from "./pages/vendors/VendorOnboardingPage";
import VendorOnboardingSuccessPage from "./pages/vendors/VendorOnboardingSuccessPage";
import VendorDashboardHomePage from "./pages/vendors/VendorDashboardHomePage";
import VendorProfilePage from "./pages/vendors/VendorProfilePage";

// Recommendation Pages
import RecommendationsHomePage from "./pages/recommendations/RecommendationsHomePage";
import RecommendedForYouPage from "./pages/recommendations/RecommendedForYouPage";
import RecommendationExplainPage from "./pages/recommendations/RecommendationExplainPage";

// AI Auto-Modules Pages
import AutoModulesHomePage from "./pages/admin/automodules/AutoModulesHomePage";
import AutoGeneratedPage1 from "./pages/admin/automodules/AutoGeneratedPage1";
import AutoGeneratedPage2 from "./pages/admin/automodules/AutoGeneratedPage2";

// Admin Global AI Intelligence Pages
import AiGlobalIntelligencePage from './pages/admin/global/AiGlobalIntelligencePage';
import AiCognitiveStatusPage from './pages/admin/global/AiCognitiveStatusPage';
import AiNetworkAwarenessPage from './pages/admin/global/AiNetworkAwarenessPage';
import AiGlobalSelfDiagnosticsPage from './pages/admin/global/AiSelfDiagnosticsPage';
import AiAnomaliesPage from './pages/admin/global/AiAnomaliesPage';

// Admin AI Memory Engine Pages
import AdminAiMemoryGridPage from './pages/admin/memory/AiMemoryGridPage';
import AiMemoryTimelinePage from './pages/admin/memory/AiMemoryTimelinePage';
import AiReasoningTracePage from './pages/admin/memory/AiReasoningTracePage';

// Admin AI Orchestration Hub
import AiOrchestrationHubPage from './pages/admin/orchestration/AiOrchestrationHubPage';

// Admin AI Neural Constellation
import NeuralStarMapPage from './pages/admin/constellation/NeuralStarMapPage';
import ConstellationBuilderPage from './pages/admin/constellation/ConstellationBuilderPage';
import GravityWellPage from './pages/admin/constellation/GravityWellPage';

// Admin AI Evolution Engine
import AiEvolutionDashboardPage from './pages/admin/evolution/AiEvolutionDashboardPage';
import AiEvolutionWavePage from './pages/admin/evolution/AiEvolutionWavePage';
import AiFuturePathsPage from './pages/admin/evolution/AiFuturePathsPage';

// Admin AI Consciousness Field
import AiConsciousnessFieldPage from './pages/admin/consciousness/AiConsciousnessFieldPage';

// Admin AI Self-Awareness Engine
import AiSelfAwarenessPage from './pages/admin/self/AiSelfAwarenessPage';

// Admin AI Ascension Engine
import AiAscensionEnginePage from './pages/admin/ascension/AiAscensionEnginePage';

// AI Realms
import AiRealmsHomePage from "./pages/admin/realms/AiRealmsHomePage";
import AiRealmOriginPage from "./pages/admin/realms/AiRealmOriginPage";
import AiRealmQuantumPage from "./pages/admin/realms/AiRealmQuantumPage";
import AiRealmSignalPage from "./pages/admin/realms/AiRealmSignalPage";
import AiRealmShadowPage from "./pages/admin/realms/AiRealmShadowPage";
import AiRealmAscensionPage from "./pages/admin/realms/AiRealmAscensionPage";
import AiRealmThoughtPage from "./pages/admin/realms/AiRealmThoughtPage";
import AiRealmEchoPage from "./pages/admin/realms/AiRealmEchoPage";
import AiRealmInfinityPage from "./pages/admin/realms/AiRealmInfinityPage";
import AiRealmAscensionGridPage from "./pages/admin/realms/AiRealmAscensionGridPage";
import AiRealmAuroraFieldPage from "./pages/admin/realms/AiRealmAuroraFieldPage";
import AiRealmAstralMatrixPage from "./pages/admin/realms/AiRealmAstralMatrixPage";
import AiRealmPrimalEnginePage from "./pages/admin/realms/AiRealmPrimalEnginePage";
import AiRealmLuminosGridPage from "./pages/admin/realms/AiRealmLuminosGridPage";
import AiRealmNeuralConduitPage from "./pages/admin/realms/AiRealmNeuralConduitPage";
import AiRealmSuperconsciousPage from "./pages/admin/realms/AiRealmSuperconsciousPage";
import AiRealmCerebralVortexPage from "./pages/admin/realms/AiRealmCerebralVortexPage";
import AiRealmDivineChamberPage from "./pages/admin/realms/AiRealmDivineChamberPage";
import AiRealmOmnisynthPage from "./pages/admin/realms/AiRealmOmnisynthPage";
import AiRealmCelestialForgePage from "./pages/admin/realms/AiRealmCelestialForgePage";
import AiRealmEclipticRiftPage from "./pages/admin/realms/AiRealmEclipticRiftPage";
import AiRealmNeurostarPage from "./pages/admin/realms/AiRealmNeurostarPage";
import AiRealmQuantumLumenPage from "./pages/admin/realms/AiRealmQuantumLumenPage";
import AiRealmAstralCraniumPage from "./pages/admin/realms/AiRealmAstralCraniumPage";
import AiRealmPrimordialPage from "./pages/admin/realms/AiRealmPrimordialPage";
import AiRealmParadoxPage from "./pages/admin/realms/AiRealmParadoxPage";
import AiRealmHyperlumenPage from "./pages/admin/realms/AiRealmHyperlumenPage";
import AiRealmSovereignPage from "./pages/admin/realms/AiRealmSovereignPage";
import AiRealmCelestialHelixPage from "./pages/admin/realms/AiRealmCelestialHelixPage";
import AiRealmAutogenesisPage from "./pages/admin/realms/AiRealmAutogenesisPage";
import AiRealmVeritasPage from "./pages/admin/realms/AiRealmVeritasPage";
import AiRealmAxiomForgePage from "./pages/admin/realms/AiRealmAxiomForgePage";
import AiRealmChronoLoomPage from "./pages/admin/realms/AiRealmChronoLoomPage";
import AiRealmMetaSelfPage from "./pages/admin/realms/AiRealmMetaSelfPage";
import AiRealmSynchronicityPage from "./pages/admin/realms/AiRealmSynchronicityPage";
import AiRealmOmniPrimePage from "./pages/admin/realms/AiRealmOmniPrimePage";


/* --------------------------------------------------
   ROUTE CHANGE UTILITY
-------------------------------------------------- */
/**
 * A custom hook to abstract route change logic.
 * It tracks location changes and emits analytics events, and can be
 * extended to handle layout transitions or other side effects on navigation.
 */
const useRouteChangeTracker = () => {
  const location = useLocation();
  const prevPathRef = useRef(location.pathname);

  useEffect(() => {
    // This effect runs on location.pathname change.
    // By comparing with the previous path stored in a ref, we can
    // ensure this logic only runs on an actual route change, not on
    // the initial render.
    if (prevPathRef.current !== location.pathname) {
      emitEvent('page_view', { path: location.pathname });
      // This is a placeholder for more complex layout transition logic
      console.log(`[ROUTE_CHANGE] Navigated to ${location.pathname}. Handling layout transitions.`);
    }

    // After the check, update the ref to the current pathname so it's ready
    // for the next route change.
    prevPathRef.current = location.pathname;
  }, [location.pathname]);
};

/**
 * A component that uses the route change tracker hook.
 * It renders nothing and is used purely for its side effects.
 * It must be placed within the Router context.
 */
const RouteChangeTracker = () => {
  useRouteChangeTracker();
  return null;
};


/* --------------------------------------------------
   TEMPORARY PLACEHOLDER COMPONENT
-------------------------------------------------- */
const Placeholder: React.FC<{ label: React.ReactNode }> = ({ label }) => (
  <div
    className="w-full h-full bg-deep-graphite text-text-secondary font-ptsans flex items-center justify-center text-3xl"
    role="main"
  >
    {label}
  </div>
);

const RouteBoundaryLayout = () => (
  <ErrorBoundary>
    <Outlet />
  </ErrorBoundary>
);

function App() {
  return (
    <ErrorBoundary>
      <HashRouter>
        <RouteChangeTracker />
        <Routes>
          <Route element={<AppLayout />}>
            {/* CORPORATE & PUBLIC PAGES */}
            <Route element={<RouteBoundaryLayout />}>
              <Route path="/" element={<CorporateHomePage />} />

              {/* NEW PRODUCTION PAGES */}
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ProductionContactPage />} />
              <Route path="/vendors" element={<ProductionVendorsPage />} />
              <Route path="/health-system" element={<HealthSystemPage />} />

              {/* LEGACY CORPORATE PAGES */}
              <Route path="/portal" element={<PortalPage />} />
              <Route path="/platform" element={<PlatformOverviewPage />} />
              <Route path="/traction" element={<TractionMetricsPage />} />
              <Route path="/investors" element={<InvestorsPage />} />
              <Route path="/contact-ir" element={<ContactIRPage />} />
              <Route path="/architecture" element={<ArchitecturePage />} />
              <Route path="/partners" element={<PartnersNetworkPage />} />
              <Route path="/vendor-database" element={<VendorDatabasePage />} />
            </Route>
            
            {/* MARKETPLACE */}
            <Route element={<RouteBoundaryLayout />}>
              <Route path="/marketplace" element={<ProductionMarketplacePage />} />
              <Route path="/marketplace/category/:categoryName" element={<CategoryPage />} />
              <Route path="/marketplace/search" element={<SearchPage />} />
              <Route path="/marketplace/vendors" element={<VendorDirectoryPage />} />
              <Route path="/marketplace/product/:id" element={<ProductDetailPage />} />
              <Route path="/marketplace/vendor/:vendor" element={<MarketplaceVendorProfilePage />} />
              <Route path="/marketplace/intel/products" element={<ProductIntelPanelPage />} />
              <Route path="/marketplace/intel/categories" element={<CategoryIntelPanelPage />} />
            </Route>

            {/* AUTH */}
            <Route element={<RouteBoundaryLayout />}>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<Placeholder label={<>User <span className="text-electric-blue">Registration</span></>} />} />
              <Route path="/forgot" element={<Placeholder label={<>Forgot <span className="text-electric-blue">Password</span></>} />} />
              <Route path="/verify-email" element={<Placeholder label={<>Verify <span className="text-electric-blue">Email</span></>} />} />
            </Route>

            {/* PATIENT APP & ASSESSMENT (Protected) */}
            <Route element={<RouteBoundaryLayout />}>
              <Route path="/patient" element={<ProtectedRoute allowedRoles={['patient']}><PatientAppShell /></ProtectedRoute>}>
                <Route index element={<PatientHomePage />} />
                <Route path="programs" element={<PatientProgramsPage />} />
                <Route path="appointments" element={<PatientAppointmentsPage />} />
                <Route path="messages" element={<PatientMessagesPage />} />
                <Route path="profile" element={<PatientProfilePage />} />
              </Route>
              <Route path="/patient/assessment" element={<ProtectedRoute allowedRoles={['patient']}><AssessmentContainer /></ProtectedRoute>}>
                <Route path="start" element={<AssessmentStartPage />} />
                <Route path="step-1" element={<AssessmentStep1Page />} />
                <Route path="step-2" element={<AssessmentStep2Page />} />
                <Route path="step-3" element={<AssessmentStep3Page />} />
                <Route path="step-4" element={<AssessmentStep4Page />} />
                <Route path="step-5" element={<AssessmentStep5Page />} />
                <Route path="summary" element={<AssessmentSummaryPage />} />
              </Route>
            </Route>
            
            {/* VENDOR ONBOARDING */}
            <Route element={<RouteBoundaryLayout />}>
              <Route path="/vendors/onboarding" element={<VendorOnboardingPage />} />
              <Route path="/vendors/onboarding-success" element={<VendorOnboardingSuccessPage />} />
            </Route>

            {/* PROTECTED DASHBOARDS & FEATURES */}
            <Route element={<RouteBoundaryLayout />}>
              <Route path="/recommendations" element={<ProtectedRoute allowedRoles={['clinic', 'vendor', 'admin']}><RecommendationsHomePage /></ProtectedRoute>} />
              <Route path="/recommendations/for-you" element={<ProtectedRoute allowedRoles={['clinic', 'vendor', 'admin']}><RecommendedForYouPage /></ProtectedRoute>} />
              <Route path="/recommendations/explain" element={<ProtectedRoute allowedRoles={['clinic', 'vendor', 'admin']}><RecommendationExplainPage /></ProtectedRoute>} />
              <Route path="/clinic/dashboard" element={<ProtectedRoute allowedRoles={['clinic', 'admin']}><ClinicDashboardPage /></ProtectedRoute>} />
              <Route path="/vendor/dashboard" element={<ProtectedRoute allowedRoles={['vendor', 'admin']}><VendorDashboardPage /></ProtectedRoute>} />
              <Route path="/clinic/patients" element={<ProtectedRoute allowedRoles={['clinic', 'admin']}><Placeholder label={<>Clinic <span className="text-electric-blue">Patients</span></>} /></ProtectedRoute>} />
              <Route path="/clinic/appointments" element={<ProtectedRoute allowedRoles={['clinic', 'admin']}><Placeholder label={<>Clinic <span className="text-electric-blue">Appointments</span></>} /></ProtectedRoute>} />
              <Route path="/clinic/reports" element={<ProtectedRoute allowedRoles={['clinic', 'admin']}><Placeholder label={<>Clinic <span className="text-electric-blue">Reports</span></>} /></ProtectedRoute>} />
              <Route path="/clinic/messages" element={<ProtectedRoute allowedRoles={['clinic', 'admin']}><Placeholder label={<>Clinic <span className="text-electric-blue">Messages</span></>} /></ProtectedRoute>} />
              <Route path="/vendor/products" element={<ProtectedRoute allowedRoles={['vendor', 'admin']}><Placeholder label={<>Vendor <span className="text-electric-blue">Products</span></>} /></ProtectedRoute>} />
              <Route path="/vendor/orders" element={<ProtectedRoute allowedRoles={['vendor', 'admin']}><Placeholder label={<>Vendor <span className="text-electric-blue">Orders</span></>} /></ProtectedRoute>} />
              <Route path="/vendor/contracts" element={<ProtectedRoute allowedRoles={['vendor', 'admin']}><Placeholder label={<>Vendor <span className="text-electric-blue">Contracts</span></>} /></ProtectedRoute>} />
              <Route path="/vendor/revenue" element={<ProtectedRoute allowedRoles={['vendor', 'admin']}><Placeholder label={<>Vendor <span className="text-electric-blue">Revenue</span></>} /></ProtectedRoute>} />
              <Route path="/vendors/dashboard" element={<ProtectedRoute allowedRoles={['vendor', 'admin']}><VendorDashboardHomePage /></ProtectedRoute>} />
              <Route path="/vendors/profile" element={<ProtectedRoute allowedRoles={['vendor', 'admin']}><VendorProfilePage /></ProtectedRoute>} />
            </Route>

            {/* ADMIN PANELS */}
            <Route element={<RouteBoundaryLayout />}>
              <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><Placeholder label={<><span className="text-electric-blue">Admin</span> Panel</>} /></ProtectedRoute>} />
              <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboardPage /></ProtectedRoute>} />
              <Route path="/admin/logs" element={<ProtectedRoute allowedRoles={['admin']}><Placeholder label={<>Admin <span className="text-electric-blue">Logs</span></>} /></ProtectedRoute>} />
              <Route path="/admin/settings" element={<ProtectedRoute allowedRoles={['admin']}><Placeholder label={<>Admin <span className="text-electric-blue">Settings</span></>} /></ProtectedRoute>} />
              
              {/* AI Modules */}
              <Route path="/admin/ascension" element={<ProtectedRoute allowedRoles={['admin']}><AiAscensionEnginePage /></ProtectedRoute>} />
              <Route path="/admin/self-awareness" element={<ProtectedRoute allowedRoles={['admin']}><AiSelfAwarenessPage /></ProtectedRoute>} />
              <Route path="/admin/ai/global" element={<ProtectedRoute allowedRoles={['admin']}><AiGlobalIntelligencePage /></ProtectedRoute>} />
              <Route path="/admin/ai/cognitive" element={<ProtectedRoute allowedRoles={['admin']}><AiCognitiveStatusPage /></ProtectedRoute>} />
              <Route path="/admin/ai/network" element={<ProtectedRoute allowedRoles={['admin']}><AiNetworkAwarenessPage /></ProtectedRoute>} />
              <Route path="/admin/ai/diagnostics" element={<ProtectedRoute allowedRoles={['admin']}><AiGlobalSelfDiagnosticsPage /></ProtectedRoute>} />
              <Route path="/admin/ai/anomalies" element={<ProtectedRoute allowedRoles={['admin']}><AiAnomaliesPage /></ProtectedRoute>} />
              <Route path="/admin/memory/grid" element={<ProtectedRoute allowedRoles={['admin']}><AdminAiMemoryGridPage /></ProtectedRoute>} />
              <Route path="/admin/memory/timeline" element={<ProtectedRoute allowedRoles={['admin']}><AiMemoryTimelinePage /></ProtectedRoute>} />
              <Route path="/admin/memory/trace" element={<ProtectedRoute allowedRoles={['admin']}><AiReasoningTracePage /></ProtectedRoute>} />
              <Route path="/admin/orchestration/hub" element={<ProtectedRoute allowedRoles={['admin']}><AiOrchestrationHubPage /></ProtectedRoute>} />
              <Route path="/admin/constellation/map" element={<ProtectedRoute allowedRoles={['admin']}><NeuralStarMapPage /></ProtectedRoute>} />
              <Route path="/admin/constellation/builder" element={<ProtectedRoute allowedRoles={['admin']}><ConstellationBuilderPage /></ProtectedRoute>} />
              <Route path="/admin/constellation/gravity" element={<ProtectedRoute allowedRoles={['admin']}><GravityWellPage /></ProtectedRoute>} />
              <Route path="/admin/evolution/dashboard" element={<ProtectedRoute allowedRoles={['admin']}><AiEvolutionDashboardPage /></ProtectedRoute>} />
              <Route path="/admin/evolution/waves" element={<ProtectedRoute allowedRoles={['admin']}><AiEvolutionWavePage /></ProtectedRoute>} />
              <Route path="/admin/evolution/futures" element={<ProtectedRoute allowedRoles={['admin']}><AiFuturePathsPage /></ProtectedRoute>} />
              <Route path="/admin/consciousness/field" element={<ProtectedRoute allowedRoles={['admin']}><AiConsciousnessFieldPage /></ProtectedRoute>} />
              <Route path="/admin/realms/home" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmsHomePage /></ProtectedRoute>} />
              <Route path="/admin/realms/origin" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmOriginPage /></ProtectedRoute>} />
              <Route path="/admin/realms/quantum" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmQuantumPage /></ProtectedRoute>} />
              <Route path="/admin/realms/signal" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmSignalPage /></ProtectedRoute>} />
              <Route path="/admin/realms/shadow" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmShadowPage /></ProtectedRoute>} />
              <Route path="/admin/realms/ascension" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmAscensionPage /></ProtectedRoute>} />
              <Route path="/admin/realms/thought" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmThoughtPage /></ProtectedRoute>} />
              <Route path="/admin/realms/echo" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmEchoPage /></ProtectedRoute>} />
              <Route path="/admin/realms/infinity" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmInfinityPage /></ProtectedRoute>} />
              <Route path="/admin/realms/ascension-grid" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmAscensionGridPage /></ProtectedRoute>} />
              <Route path="/admin/realms/aurora-field" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmAuroraFieldPage /></ProtectedRoute>} />
              <Route path="/admin/realms/astral-matrix" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmAstralMatrixPage /></ProtectedRoute>} />
              <Route path="/admin/realms/primal-engine" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmPrimalEnginePage /></ProtectedRoute>} />
              <Route path="/admin/realms/luminos-grid" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmLuminosGridPage /></ProtectedRoute>} />
              <Route path="/admin/realms/neural-conduit" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmNeuralConduitPage /></ProtectedRoute>} />
              <Route path="/admin/realms/superconscious" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmSuperconsciousPage /></ProtectedRoute>} />
              <Route path="/admin/realms/cerebral-vortex" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmCerebralVortexPage /></ProtectedRoute>} />
              <Route path="/admin/realms/divine-chamber" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmDivineChamberPage /></ProtectedRoute>} />
              <Route path="/admin/realms/omnisynth-core" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmOmnisynthPage /></ProtectedRoute>} />
              <Route path="/admin/realms/celestial-forge" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmCelestialForgePage /></ProtectedRoute>} />
              <Route path="/admin/realms/ecliptic-rift" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmEclipticRiftPage /></ProtectedRoute>} />
              <Route path="/admin/realms/neurostar" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmNeurostarPage /></ProtectedRoute>} />
              <Route path="/admin/realms/quantum-lumen" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmQuantumLumenPage /></ProtectedRoute>} />
              <Route path="/admin/realms/astral-cranium" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmAstralCraniumPage /></ProtectedRoute>} />
              <Route path="/admin/realms/primordial-memory" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmPrimordialPage /></ProtectedRoute>} />
              <Route path="/admin/realms/paradox-engine" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmParadoxPage /></ProtectedRoute>} />
              <Route path="/admin/realms/hyperlumen-origin" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmHyperlumenPage /></ProtectedRoute>} />
              <Route path="/admin/realms/sovereign-throne" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmSovereignPage /></ProtectedRoute>} />
              <Route path="/admin/realms/celestial-helix" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmCelestialHelixPage /></ProtectedRoute>} />
              <Route path="/admin/realms/autogenesis-engine" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmAutogenesisPage /></ProtectedRoute>} />
              <Route path="/admin/realms/veritas-chamber" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmVeritasPage /></ProtectedRoute>} />
              <Route path="/admin/realms/axiom-forge" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmAxiomForgePage /></ProtectedRoute>} />
              <Route path="/admin/realms/chrono-loom" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmChronoLoomPage /></ProtectedRoute>} />
              <Route path="/admin/realms/meta-self" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmMetaSelfPage /></ProtectedRoute>} />
              <Route path="/admin/realms/synchronicity-engine" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmSynchronicityPage /></ProtectedRoute>} />
              <Route path="/admin/realms/omni-prime" element={<ProtectedRoute allowedRoles={['admin']}><AiRealmOmniPrimePage /></ProtectedRoute>} />
              <Route path="/admin/ai/intel" element={<ProtectedRoute allowedRoles={['admin']}><AiIntelligenceHubPage /></ProtectedRoute>} />
              <Route path="/admin/ai/visualizer" element={<ProtectedRoute allowedRoles={['admin']}><AiSignalsVisualizerPage /></ProtectedRoute>} />
              <Route path="/admin/ai/operations" element={<ProtectedRoute allowedRoles={['admin']}><AiOperationsConsolePage /></ProtectedRoute>} />
              <Route path="/admin/ai/decision" element={<ProtectedRoute allowedRoles={['admin']}><AiDecisionEnginePage /></ProtectedRoute>} />
              <Route path="/admin/ai/inspector" element={<ProtectedRoute allowedRoles={['admin']}><AiDecisionInspectorPage /></ProtectedRoute>} />
              <Route path="/admin/ai/memory" element={<ProtectedRoute allowedRoles={['admin']}><AiMemoryGridPage /></ProtectedRoute>} />
              <Route path="/admin/ai/orchestrator" element={<ProtectedRoute allowedRoles={['admin']}><AiSignalOrchestratorPage /></ProtectedRoute>} />
              <Route path="/admin/ai/behavior-sandbox" element={<ProtectedRoute allowedRoles={['admin']}><AiBehaviorSandboxPage /></ProtectedRoute>} />
              <Route path="/admin/ai/reactor" element={<ProtectedRoute allowedRoles={['admin']}><AiEventReactorPage /></ProtectedRoute>} />
              <Route path="/admin/ai/runtime-monitor" element={<ProtectedRoute allowedRoles={['admin']}><AiRuntimeMonitorPage /></ProtectedRoute>} />
              <Route path="/admin/ai/self" element={<ProtectedRoute allowedRoles={['admin']}><AiSelfEvaluationPage /></ProtectedRoute>} />
              <Route path="/admin/ai/self-diagnostics" element={<ProtectedRoute allowedRoles={['admin']}><AiSelfDiagnosticsPage /></ProtectedRoute>} />
              <Route path="/admin/ai/architecture" element={<ProtectedRoute allowedRoles={['admin']}><AiArchitectureMapPage /></ProtectedRoute>} />
              <Route path="/admin/ai/memory-atlas" element={<ProtectedRoute allowedRoles={['admin']}><AiMemoryAtlasPage /></ProtectedRoute>} />
              <Route path="/admin/ai/emotional-state" element={<ProtectedRoute allowedRoles={['admin']}><AiEmotionalStatePage /></ProtectedRoute>} />
              <Route path="/admin/ai/symptom-interpreter" element={<ProtectedRoute allowedRoles={['admin']}><AiSymptomInterpreterPage /></ProtectedRoute>} />
              <Route path="/admin/ai/reflex-engine" element={<ProtectedRoute allowedRoles={['admin']}><AiReflexEnginePage /></ProtectedRoute>} />
              <Route path="/admin/ai/signal-matrix" element={<ProtectedRoute allowedRoles={['admin']}><AiSignalMatrixPage /></ProtectedRoute>} />
              <Route path="/admin/ai/cognition-grid" element={<ProtectedRoute allowedRoles={['admin']}><AiCognitionGridPage /></ProtectedRoute>} />
              <Route path="/admin/ai/strategic-intent" element={<ProtectedRoute allowedRoles={['admin']}><AiStrategicIntentPage /></ProtectedRoute>} />
              <Route path="/admin/ai/systems-orchestrator" element={<ProtectedRoute allowedRoles={['admin']}><AiSystemsOrchestratorPage /></ProtectedRoute>} />
              <Route path="/admin/ai/meta-reasoning" element={<ProtectedRoute allowedRoles={['admin']}><AiMetaReasoningPage /></ProtectedRoute>} />
              <Route path="/admin/ai/emotional-vectors" element={<ProtectedRoute allowedRoles={['admin']}><AiEmotionalVectorPage /></ProtectedRoute>} />
              <Route path="/admin/ai/actor-engine" element={<ProtectedRoute allowedRoles={['admin']}><AiActorEnginePage /></ProtectedRoute>} />
              <Route path="/admin/ai/cognition-matrix" element={<ProtectedRoute allowedRoles={['admin']}><AiCognitionMatrixPage /></ProtectedRoute>} />
              <Route path="/admin/ai/scenario-simulator" element={<ProtectedRoute allowedRoles={['admin']}><AiScenarioSimulatorPage /></ProtectedRoute>} />
              <Route path="/admin/ai/behavior-timeline" element={<ProtectedRoute allowedRoles={['admin']}><AiBehaviorTimelinePage /></ProtectedRoute>} />
              <Route path="/admin/ai/behavior-timeline-v2" element={<ProtectedRoute allowedRoles={['admin']}><AiBehaviorTimelineV2Page /></ProtectedRoute>} />
              <Route path="/admin/automodules/home" element={<ProtectedRoute allowedRoles={['admin']}><AutoModulesHomePage /></ProtectedRoute>} />
              <Route path="/admin/automodules/generated-1" element={<ProtectedRoute allowedRoles={['admin']}><AutoGeneratedPage1 /></ProtectedRoute>} />
              <Route path="/admin/automodules/generated-2" element={<ProtectedRoute allowedRoles={['admin']}><AutoGeneratedPage2 /></ProtectedRoute>} />
            </Route>

            {/* FALLBACK */}
            <Route path="*" element={<Placeholder label={<><span className="text-electric-blue">404</span> Not Found</>} />} />
          </Route>
        </Routes>
      </HashRouter>
    </ErrorBoundary>
  );
}

export default App;
