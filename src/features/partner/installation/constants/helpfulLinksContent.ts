// src/features/partner/installation/constants/helpfulLinksContent.ts
//
// Body content for each "Helpful Information" row shown on
// InstallationInfoScreen. Keyed by HelpfulLink.id (see installationData.ts).
//
// This is intentionally static/placeholder copy — swap in real installation
// content whenever it's ready. The screen and route stay the same either way.

import type { IconName } from '../types/installation.types';

export interface HelpfulLinkSection {
  heading: string;
  body: string;
}

export interface HelpfulLinkContent {
  id: string;
  label: string;
  icon: IconName;
  summary: string;
  sections: HelpfulLinkSection[];
}

export const HELPFUL_LINK_CONTENT: Record<string, HelpfulLinkContent> = {
  pcs: {
    id: 'pcs',
    label: 'PCS Guide',
    icon: 'book-outline',
    summary:
      'Everything incoming and outgoing families need to know about a Permanent Change of Station move to or from this installation.',
    sections: [
      {
        heading: 'Before You Arrive',
        body:
          'Contact the Housing Office as soon as you receive orders to get on the waitlist. Bring a copy of your orders, PCS travel voucher, and proof of dependents to your in-processing appointment.',
      },
      {
        heading: 'In-Processing Checklist',
        body:
          'Report to the Housing Office within 3 duty days of arrival. You will need your ID card, orders, and vehicle registration to complete installation access and utility setup.',
      },
      {
        heading: 'Out-Processing',
        body:
          'Schedule your housing inspection at least 2 weeks before your report date at the next duty station. Utilities and any base-provided services should be closed out during the same visit.',
      },
    ],
  },
  visitor: {
    id: 'visitor',
    label: 'Visitor Information',
    icon: 'map-outline',
    summary:
      'Guidance for guests and non-installation personnel visiting residents on base.',
    sections: [
      {
        heading: 'Visitor Passes',
        body:
          'All visitors without a DoD ID must obtain a visitor pass at the main Visitor Control Center. A valid government-issued photo ID and the sponsoring resident\u2019s information are required.',
      },
      {
        heading: 'Vehicle Access',
        body:
          'Visitor vehicles must show proof of insurance and registration. Passes are typically valid for the length of the stay, up to 30 days, and can be renewed at the Visitor Control Center.',
      },
      {
        heading: 'After-Hours Visits',
        body:
          'For visits outside normal gate hours, residents should coordinate directly with the gate guard in advance by providing the visitor\u2019s name and expected arrival window.',
      },
    ],
  },
  parking: {
    id: 'parking',
    label: 'Parking Rules',
    icon: 'car-outline',
    summary:
      'Parking policies for residents, guests, and commercial vehicles across installation housing areas.',
    sections: [
      {
        heading: 'Resident Parking',
        body:
          'Each housing unit is allotted assigned parking spaces as noted in the lease. Additional vehicles must use designated overflow lots — street parking overnight is not permitted in most housing areas.',
      },
      {
        heading: 'Guest Parking',
        body:
          'Guest vehicles may use marked visitor spaces for up to 72 hours. Extended stays require notifying the Housing Office to avoid towing.',
      },
      {
        heading: 'Commercial & Recreational Vehicles',
        body:
          'RVs, boats, and trailers must be stored in the designated storage lot rather than in housing driveways or streets, except during active loading or unloading.',
      },
    ],
  },
  security: {
    id: 'security',
    label: 'Security Instructions',
    icon: 'shield-checkmark-outline',
    summary:
      'Access control, identification, and general security procedures for the installation.',
    sections: [
      {
        heading: 'Gate Access',
        body:
          'All personnel must present a valid DoD ID or an approved visitor pass at every gate. Random vehicle inspections may occur at any time regardless of ID status.',
      },
      {
        heading: 'Force Protection Condition (FPCON)',
        body:
          'The installation\u2019s current FPCON level determines gate wait times and inspection frequency. Check the installation website or Facebook page for real-time updates during elevated conditions.',
      },
      {
        heading: 'Reporting Concerns',
        body:
          'Suspicious activity should be reported immediately to installation Security Forces via the non-emergency line, or to the on-duty gate guard for anything in progress.',
      },
    ],
  },
  documents: {
    id: 'documents',
    label: 'Required Documents',
    icon: 'document-text-outline',
    summary:
      'The paperwork residents should have on hand for housing intake, renewals, and installation services.',
    sections: [
      {
        heading: 'Housing Intake',
        body:
          'PCS orders, DoD ID, dependent ID cards, and proof of income (LES) are required to finalize a housing assignment or lease agreement.',
      },
      {
        heading: 'Vehicle Registration',
        body:
          'Vehicle registration on base requires a valid driver\u2019s license, proof of insurance, and current state registration for each vehicle to be registered.',
      },
      {
        heading: 'Utility & Service Setup',
        body:
          'Keep a copy of your lease and orders available when setting up utilities, mail forwarding, or any other on-base services — most offices will ask for both.',
      },
    ],
  },
};