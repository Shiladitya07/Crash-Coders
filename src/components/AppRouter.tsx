import { useState } from 'react';
import { Welcome } from './onboarding/Welcome';
import { Features } from './onboarding/Features';
import { PhoneVerification } from './onboarding/PhoneVerification';
import { Dashboard } from './dashboard/Dashboard';
import { ReportIssue } from './reporting/ReportIssue';
import { IssueDetails } from './reporting/IssueDetails';
import { LocationConfirmation } from './reporting/LocationConfirmation';
import { SubmissionSuccess } from './reporting/SubmissionSuccess';
import { PointsDashboard } from './gamification/PointsDashboard';
import { Badges } from './gamification/Badges';
import { RewardsStore } from './gamification/RewardsStore';
import { Leaderboard } from './gamification/Leaderboard';
import { TrackingDashboard } from './tracking/TrackingDashboard';
import { IssueDetailView } from './tracking/IssueDetailView';
import { Profile } from './profile/Profile';

export type Screen = 
  | 'welcome' | 'features' | 'phone-verification' 
  | 'dashboard' | 'report-issue' | 'issue-details' | 'location-confirmation' | 'submission-success'
  | 'points-dashboard' | 'badges' | 'rewards-store' | 'leaderboard'
  | 'tracking-dashboard' | 'issue-detail-view' | 'profile';

interface AppRouterProps {
  currentScreen: Screen;
  setCurrentScreen: (screen: Screen) => void;
  userData: any;
  setUserData: (data: any) => void;
}

export function AppRouter({ currentScreen, setCurrentScreen, userData, setUserData }: AppRouterProps) {
  const [reportData, setReportData] = useState<any>(null);
  const [selectedIssue, setSelectedIssue] = useState<any>(null);

  const screenProps = {
    setCurrentScreen,
    userData,
    setUserData,
    reportData,
    setReportData,
    selectedIssue,
    setSelectedIssue
  };

  switch (currentScreen) {
    case 'welcome':
      return <Welcome {...screenProps} />;
    case 'features':
      return <Features {...screenProps} />;
    case 'phone-verification':
      return <PhoneVerification {...screenProps} />;
    case 'dashboard':
      return <Dashboard {...screenProps} />;
    case 'report-issue':
      return <ReportIssue {...screenProps} />;
    case 'issue-details':
      return <IssueDetails {...screenProps} />;
    case 'location-confirmation':
      return <LocationConfirmation {...screenProps} />;
    case 'submission-success':
      return <SubmissionSuccess {...screenProps} />;
    case 'points-dashboard':
      return <PointsDashboard {...screenProps} />;
    case 'badges':
      return <Badges {...screenProps} />;
    case 'rewards-store':
      return <RewardsStore {...screenProps} />;
    case 'leaderboard':
      return <Leaderboard {...screenProps} />;
    case 'tracking-dashboard':
      return <TrackingDashboard {...screenProps} />;
    case 'issue-detail-view':
      return <IssueDetailView {...screenProps} />;
    case 'profile':
      return <Profile {...screenProps} />;
    default:
      return <Welcome {...screenProps} />;
  }
}