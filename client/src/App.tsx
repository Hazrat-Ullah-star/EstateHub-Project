import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import { UserRole } from '@estatehub/shared';
import { getRoleDashboard } from './utils/auth';

import PublicLayout from './components/layouts/PublicLayout';
import DashboardLayout from './components/layouts/DashboardLayout';
import AuthLayout from './components/layouts/AuthLayout';
import AdminLayout from './components/layouts/AdminLayout';

import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import OTPVerification from './pages/auth/OTPVerification';
import Onboarding from './pages/auth/Onboarding';

import Home from './pages/Home';
import Search from './pages/Search';
import { PropertyDetails } from './pages/PropertyDetails';
import MapDiscovery1 from './pages/discovery/MapDiscovery1';
import MapDiscovery2 from './pages/discovery/MapDiscovery2';
import SearchResults from './pages/discovery/SearchResults';
import AIGlobalSearch from './pages/discovery/AIGlobalSearch';
import PropertyComparison from './pages/discovery/PropertyComparison';
import PropertyComparisonDashboard from './pages/discovery/PropertyComparisonDashboard';

import HelpCenter from './pages/public/HelpCenter';
import NewsMarketInsights from './pages/public/NewsMarketInsights';
import ArticleDetail from './pages/public/ArticleDetail';
import ExploreCategories from './pages/public/ExploreCategories';
import Landing1 from './pages/public/Landing1';
import Landing2 from './pages/public/Landing2';
import HomeDashboard1 from './pages/public/HomeDashboard1';
import HomeDashboard2 from './pages/public/HomeDashboard2';

import { Dashboard } from './pages/Dashboard';
import UserProfile from './pages/user/UserProfile';
import EditProfile from './pages/user/EditProfile';
import { UserSettings } from './pages/user/UserSettings';
import MyBookings from './pages/user/MyBookings';
import BookingDetails from './pages/user/BookingDetails';
import BookingCalendar from './pages/user/BookingCalendar';
import ScheduleVisit from './pages/user/ScheduleVisit';
import Wishlist1 from './pages/user/Wishlist1';
import Wishlist2 from './pages/user/Wishlist2';
import DashboardOverview from './pages/user/DashboardOverview';
import VerificationStatus from './pages/user/VerificationStatus';
import VerificationTrust from './pages/user/VerificationTrust';
import SecurityKYC from './pages/user/SecurityKYC';
import PreferencesNotifications from './pages/user/PreferencesNotifications';
import PaymentHistory from './pages/user/PaymentHistory';
import PremiumPlans from './pages/user/PremiumPlans';

import AgentDashboard from './pages/agent/AgentDashboard';
import MyListings from './pages/agent/MyListings';
import CreateNewListing from './pages/agent/CreateNewListing';
import ListingApprovalQueue from './pages/agent/ListingApprovalQueue';
import LeadManagementDashboard from './pages/agent/LeadManagementDashboard';
import DealHistoryPortfolio from './pages/agent/DealHistoryPortfolio';

import OwnerDashboard from './pages/owner/OwnerDashboard';
import BuyerDashboard from './pages/buyer/BuyerDashboard';

// Admin pages
import AdminDashboardOverview from './pages/admin/AdminDashboardOverview';
import AdminPropertyManagement from './pages/admin/AdminPropertyManagement';
import UserManagement from './pages/admin/UserManagement';
import DeveloperConsole from './pages/admin/DeveloperConsole';
import SystemLogsObservability from './pages/admin/SystemLogsObservability';
import AuditLogsSecurity from './pages/admin/AuditLogsSecurity';
import PlatformAnalytics from './pages/admin/PlatformAnalytics';
import NewsManagementCMS from './pages/admin/NewsManagementCMS';
import ReportsFraudManagement from './pages/admin/ReportsFraudManagement';
import PlatformHealthInfrastructure from './pages/admin/PlatformHealthInfrastructure';
import SystemConfiguration from './pages/admin/SystemConfiguration';
import PricingIntelligence from './pages/admin/PricingIntelligence';
import PlatformControlCenter from './pages/admin/PlatformControlCenter';
import MonetizationRevenue from './pages/admin/MonetizationRevenue';
import InvestmentRecommendations from './pages/admin/InvestmentRecommendations';
import InfrastructureGlobalHealth from './pages/admin/InfrastructureGlobalHealth';
import GlobalExecutiveSummary from './pages/admin/GlobalExecutiveSummary';
import BusinessIntelligence from './pages/admin/BusinessIntelligence';
import AIMarketInsights from './pages/admin/AIMarketInsights';

import Chat from './pages/Chat';

import Messages from './pages/communication/Messages';
import Notifications1 from './pages/communication/Notifications1';
import Notifications2 from './pages/communication/Notifications2';
import ChatWithAgent1 from './pages/communication/ChatWithAgent1';
import ChatWithAgent2 from './pages/communication/ChatWithAgent2';

import MortgageCalculator from './pages/transactions/MortgageCalculator';
import DocumentUpload from './pages/transactions/DocumentUpload';
import SecureDocuments from './pages/transactions/SecureDocuments';
import PropertyOfferNegotiation from './pages/transactions/PropertyOfferNegotiation';
import OffersLeads from './pages/transactions/OffersLeads';
import SecureDealClosure from './pages/transactions/SecureDealClosure';

import Forbidden from './pages/system/Forbidden';
import EmptyStates from './pages/system/EmptyStates';
import ErrorHandling from './pages/system/ErrorHandling';
import UIFeedbackKit from './pages/system/UIFeedbackKit';

// ---------------------------------------------------------------------------
// ProtectedRoute – enforces authentication + optional role whitelist
// ---------------------------------------------------------------------------
interface ProtectedRouteProps {
  allowedRoles?: UserRole[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRoles }) => {
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (user && !user.isVerified) {
    return <Navigate to="/verify-otp" replace />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return <Navigate to="/403" replace />;
  }

  return <Outlet />;
};

// ---------------------------------------------------------------------------
// RoleDashboardRedirect – redirects each role to their primary dashboard
// ---------------------------------------------------------------------------
const RoleDashboardRedirect: React.FC = () => {
  const { user } = useAuthStore();
  if (!user) return <Dashboard />;
  if (user.role === UserRole.ADMIN) return <Navigate to="/admin/dashboard" replace />;
  if (user.role === UserRole.AGENT) return <Navigate to="/dashboard/agent" replace />;
  if (user.role === UserRole.OWNER) return <Navigate to="/dashboard/owner" replace />;
  if (user.role === UserRole.BUYER || user.role === UserRole.TENANT) return <Navigate to="/dashboard/buyer" replace />;
  return <Dashboard />;
};

// ---------------------------------------------------------------------------
// App
// ---------------------------------------------------------------------------
export const App: React.FC = () => {
  const { checkAuth, isAuthenticated, isLoading, user } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 gap-3">
        <span className="text-sm text-slate-500 font-semibold">
          Bootstrapping EstateHub...
        </span>
      </div>
    );
  }

  // Helper: redirect authenticated user to their correct dashboard
  const authRedirect = () => {
    if (!isAuthenticated) return null; // render the page normally
    if (!user?.isVerified) return <Navigate to="/verify-otp" />;
    return <Navigate to={getRoleDashboard(user?.role)} />;
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* ---------------------------------------------------------------- */}
        {/* AUTH ROUTES (login, register, etc.)                              */}
        {/* ---------------------------------------------------------------- */}
        <Route element={<AuthLayout />}>
          <Route
            path="/login"
            element={authRedirect() ?? <Login />}
          />
          <Route
            path="/register"
            element={authRedirect() ?? <Register />}
          />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/verify-otp" element={<OTPVerification />} />
          <Route path="/onboarding" element={<Onboarding />} />
        </Route>

        {/* ---------------------------------------------------------------- */}
        {/* PUBLIC ROUTES                                                     */}
        {/* ---------------------------------------------------------------- */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/search-results" element={<SearchResults />} />
          <Route path="/map" element={<MapDiscovery1 />} />
          <Route path="/map-2" element={<MapDiscovery2 />} />
          <Route path="/ai-search" element={<AIGlobalSearch />} />
          <Route path="/compare" element={<PropertyComparison />} />
          <Route path="/compare-dashboard" element={<PropertyComparisonDashboard />} />
          <Route path="/properties/:id" element={<PropertyDetails />} />
          <Route path="/help" element={<HelpCenter />} />
          <Route path="/news" element={<NewsMarketInsights />} />
          <Route path="/news/:id" element={<ArticleDetail />} />
          <Route path="/categories" element={<ExploreCategories />} />
          <Route path="/landing-1" element={<Landing1 />} />
          <Route path="/landing-2" element={<Landing2 />} />
          <Route path="/home-dashboard-1" element={<HomeDashboard1 />} />
          <Route path="/home-dashboard-2" element={<HomeDashboard2 />} />
          <Route path="/mortgage-calculator" element={<MortgageCalculator />} />
        </Route>

        {/* ---------------------------------------------------------------- */}
        {/* ADMIN ROUTES — AdminLayout, ADMIN role only                      */}
        {/* ---------------------------------------------------------------- */}
        <Route element={<ProtectedRoute allowedRoles={[UserRole.ADMIN]} />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin/dashboard" element={<AdminDashboardOverview />} />
            <Route path="/admin/users" element={<UserManagement />} />
            <Route path="/admin/properties" element={<AdminPropertyManagement />} />
            <Route path="/admin/analytics" element={<PlatformAnalytics />} />
            <Route path="/admin/news" element={<NewsManagementCMS />} />
            <Route path="/admin/reports" element={<ReportsFraudManagement />} />
            <Route path="/admin/logs" element={<SystemLogsObservability />} />
            <Route path="/admin/audit" element={<AuditLogsSecurity />} />
            <Route path="/admin/health" element={<PlatformHealthInfrastructure />} />
            <Route path="/admin/config" element={<SystemConfiguration />} />
            <Route path="/admin/pricing" element={<PricingIntelligence />} />
            <Route path="/admin/control" element={<PlatformControlCenter />} />
            <Route path="/admin/revenue" element={<MonetizationRevenue />} />
            <Route path="/admin/investments" element={<InvestmentRecommendations />} />
            <Route path="/admin/infrastructure" element={<InfrastructureGlobalHealth />} />
            <Route path="/admin/executive" element={<GlobalExecutiveSummary />} />
            <Route path="/admin/bi" element={<BusinessIntelligence />} />
            <Route path="/admin/ai-insights" element={<AIMarketInsights />} />
            <Route path="/admin/developer" element={<DeveloperConsole />} />
            {/* Catch-all: redirect /admin to /admin/dashboard */}
            <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
          </Route>
        </Route>

        {/* ---------------------------------------------------------------- */}
        {/* BUYER / AGENT / OWNER PROTECTED ROUTES — DashboardLayout         */}
        {/* ---------------------------------------------------------------- */}
        <Route element={<ProtectedRoute />}>
          <Route path="/wishlist" element={<DashboardLayout />}>
            <Route index element={<Wishlist1 />} />
            <Route path="alt" element={<Wishlist2 />} />
          </Route>

          <Route path="/notifications" element={<DashboardLayout />}>
            <Route index element={<Notifications1 />} />
            <Route path="alt" element={<Notifications2 />} />
          </Route>

          <Route path="/chat" element={<DashboardLayout />}>
            <Route index element={<Chat />} />
            <Route path="messages" element={<Messages />} />
            <Route path="agent-1" element={<ChatWithAgent1 />} />
            <Route path="agent-2" element={<ChatWithAgent2 />} />
          </Route>

          <Route path="/dashboard" element={<DashboardLayout />}>
            {/* Index: Redirect each role to their primary dashboard */}
            <Route index element={<RoleDashboardRedirect />} />
            <Route path="overview" element={<DashboardOverview />} />
            <Route path="profile" element={<UserProfile />} />
            <Route path="edit-profile" element={<EditProfile />} />
            <Route path="settings" element={<UserSettings />} />
            <Route path="payments" element={<PaymentHistory />} />
            <Route path="membership" element={<PremiumPlans />} />

            <Route path="bookings" element={<MyBookings />} />
            <Route path="bookings/:id" element={<BookingDetails />} />
            <Route path="calendar" element={<BookingCalendar />} />
            <Route path="schedule-visit" element={<ScheduleVisit />} />

            <Route path="verification" element={<VerificationStatus />} />
            <Route path="trust" element={<VerificationTrust />} />
            <Route path="security" element={<SecurityKYC />} />
            <Route path="preferences" element={<PreferencesNotifications />} />

            <Route path="documents" element={<DocumentUpload />} />
            <Route path="secure-documents" element={<SecureDocuments />} />
            <Route path="offers" element={<PropertyOfferNegotiation />} />
            <Route path="leads" element={<OffersLeads />} />
            <Route path="deal-closure" element={<SecureDealClosure />} />

            {/* Agent routes — AGENT only */}
            <Route element={<ProtectedRoute allowedRoles={[UserRole.AGENT]} />}>
              <Route path="agent" element={<AgentDashboard />} />
              <Route path="agent/listings" element={<MyListings />} />
              <Route path="agent/create" element={<CreateNewListing />} />
              <Route path="agent/approval" element={<ListingApprovalQueue />} />
              <Route path="agent/leads" element={<LeadManagementDashboard />} />
              <Route path="agent/deals" element={<DealHistoryPortfolio />} />
            </Route>

            {/* Owner routes — OWNER only */}
            <Route element={<ProtectedRoute allowedRoles={[UserRole.OWNER]} />}>
              <Route path="owner" element={<OwnerDashboard />} />
            </Route>

            {/* Buyer routes — BUYER / TENANT */}
            <Route element={<ProtectedRoute allowedRoles={[UserRole.BUYER, UserRole.TENANT]} />}>
              <Route path="buyer" element={<BuyerDashboard />} />
            </Route>
          </Route>
        </Route>

        {/* ---------------------------------------------------------------- */}
        {/* SYSTEM / UTILITY ROUTES                                          */}
        {/* ---------------------------------------------------------------- */}
        <Route path="/403" element={<Forbidden />} />
        <Route path="/empty-states" element={<EmptyStates />} />
        <Route path="/error-handling" element={<ErrorHandling />} />
        <Route path="/ui-kit" element={<UIFeedbackKit />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;