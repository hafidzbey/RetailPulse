import type { DashboardPayload, StoreRecord } from '../types/retail.ts';

/**
 * Sample data shown only when the RetailPulse backend API is unreachable
 * (for example on a frontend-only static deployment). Every value here is
 * illustrative demo data, not live store telemetry.
 */

const now = () => new Date().toISOString();

const demoStores: StoreRecord[] = [
  {
    id: 3,
    code: 'Store 3',
    name: 'Westfield',
    area: 'Westfield',
    footfall: 1284,
    conversionRate: 31.4,
    avgDwellMin: 18.6,
    rankDelta: 1,
    status: 'Good',
    cameraId: 'CAM-WF-01',
    cameraLocation: 'Front Entrance',
    cameraModel: 'C01FE',
    signalStrength: 'High',
    streamType: 'webrtc_demo',
    streamUrl: '',
    inStoreNow: 86,
    staffOnFloor: 8,
    customerWaiting: 4,
    topAgeRange: '25-34',
    femaleCount: 712,
    maleCount: 572,
    updatedAt: now(),
  },
  {
    id: 2,
    code: 'Store 2',
    name: 'Riverside',
    area: 'Riverside',
    footfall: 964,
    conversionRate: 27.9,
    avgDwellMin: 15.2,
    rankDelta: -1,
    status: 'Good',
    cameraId: 'CAM-RS-02',
    cameraLocation: 'Main Atrium',
    cameraModel: 'C02MA',
    signalStrength: 'High',
    streamType: 'webrtc_demo',
    streamUrl: '',
    inStoreNow: 54,
    staffOnFloor: 6,
    customerWaiting: 7,
    topAgeRange: '35-44',
    femaleCount: 521,
    maleCount: 443,
    updatedAt: now(),
  },
  {
    id: 1,
    code: 'Store 1',
    name: 'Downtown',
    area: 'Downtown',
    footfall: 741,
    conversionRate: 22.6,
    avgDwellMin: 12.8,
    rankDelta: 0,
    status: 'Critical',
    cameraId: 'CAM-DT-01',
    cameraLocation: 'Checkout Lane B',
    cameraModel: 'C01CB',
    signalStrength: 'Medium',
    streamType: 'webrtc_demo',
    streamUrl: '',
    inStoreNow: 39,
    staffOnFloor: 3,
    customerWaiting: 11,
    topAgeRange: '18-24',
    femaleCount: 398,
    maleCount: 343,
    updatedAt: now(),
  },
];

export function getDemoDashboard(activeStoreId = 3): DashboardPayload {
  const activeStore =
    demoStores.find((s) => s.id === activeStoreId) ?? demoStores[0];
  const totalFootfall = demoStores.reduce((sum, s) => sum + s.footfall, 0);
  const estimatedBuyers = demoStores.reduce(
    (sum, s) => sum + Math.round((s.footfall * s.conversionRate) / 100),
    0
  );

  return {
    stores: demoStores,
    activeStoreId: activeStore.id,
    summary: {
      dateLabel: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      totalFootfall,
      footfallDeltaPct: 6.8,
      conversionPct: Math.round((estimatedBuyers / totalFootfall) * 1000) / 10,
      estimatedBuyers,
    },
    intervals: [
      { label: '09:00', rangeLabel: '09:00 to 12:00', footfall: 512, conversionRate: 24.1 },
      { label: '12:00', rangeLabel: '12:00 to 15:00', footfall: 884, conversionRate: 29.6 },
      { label: '15:00', rangeLabel: '15:00 to 18:00', footfall: 1036, conversionRate: 31.2 },
      { label: '18:00', rangeLabel: '18:00 to 21:00', footfall: 429, conversionRate: 26.4 },
      { label: '21:00', rangeLabel: '21:00 to 24:00', footfall: 128, conversionRate: 19.8 },
      { label: '24:00', rangeLabel: '24:00 close', footfall: 0, conversionRate: 0 },
    ].map((interval, index) => ({
      id: index + 1,
      storeId: activeStore.id,
      intervalIndex: index,
      ...interval,
    })),
    staffing: {
      id: 1,
      avgDwellMin: 15.9,
      avgQueueMin: 3.4,
      statusLabel: 'Balanced staffing (demo)',
      networkRatio: 0.82,
      updatedAt: now(),
    },
    alerts: [
      {
        id: 1,
        storeId: 1,
        storeCode: 'Store 1',
        severity: 'High',
        title: 'Checkout queue building',
        description:
          'Sample alert: 11 customers waiting at Downtown checkout with 3 staff on floor.',
        actionLabel: 'Review staffing',
        acknowledged: false,
        createdAt: now(),
      },
      {
        id: 2,
        storeId: 2,
        storeCode: 'Store 2',
        severity: 'Medium',
        title: 'Dwell time rising',
        description:
          'Sample alert: average dwell at Riverside is up versus the morning baseline.',
        actionLabel: 'View store',
        acknowledged: false,
        createdAt: now(),
      },
      {
        id: 3,
        storeId: 3,
        storeCode: 'Store 3',
        severity: 'Medium',
        title: 'Entrance zone busy',
        description:
          'Sample alert: front entrance traffic at Westfield is above the usual peak.',
        actionLabel: 'View store',
        acknowledged: false,
        createdAt: now(),
      },
    ],
    zoneAlert: {
      id: 'demo-zone-alert',
      zone: 'Front Entrance',
      messagePrefix: 'Demo: entrance zone is',
      messageHighlight: 'busier than usual',
      messageSuffix: '— sample data only.',
      actionLabel: 'Acknowledge',
      anchorX: 0.62,
      anchorY: 0.34,
      acknowledged: false,
    },
    latestDetections: {
      storeId: activeStore.id,
      cameraId: activeStore.cameraId,
      frameTimestamp: now(),
      imageWidth: 1280,
      imageHeight: 720,
      sourceEngine: 'demo-sample',
      detections: [
        {
          id: 'demo-person-1',
          label: 'person',
          confidence: 0.94,
          bbox: [0.18, 0.28, 0.11, 0.42],
          color: 'green',
        },
        {
          id: 'demo-person-2',
          label: 'person',
          confidence: 0.91,
          bbox: [0.44, 0.24, 0.1, 0.46],
          color: 'blue',
        },
        {
          id: 'demo-person-3',
          label: 'person',
          confidence: 0.88,
          bbox: [0.68, 0.32, 0.09, 0.38],
          color: 'purple',
        },
        {
          id: 'demo-person-4',
          label: 'person',
          confidence: 0.85,
          bbox: [0.82, 0.38, 0.08, 0.32],
          color: 'amber',
        },
      ],
    },
    dbBackend: 'memory-fallback',
  };
}
