import React from 'react';
import { VenueDashboardShell } from '../../../components/dashboard/VenueDashboardShell';

export const metadata = {
  title: 'Venue Dashboard - Venue Owner | SPORTEO',
  description: 'Manage active sports facilities, booking approvals, and revenue on SPORTEO.',
};

export default function VenueDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <VenueDashboardShell>{children}</VenueDashboardShell>;
}
