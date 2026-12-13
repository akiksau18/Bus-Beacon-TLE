import { useEffect, useMemo, useState } from 'react';
import {
  KOLKATA_STOPS,
  STOP_BY_ID,
  findBusesForJourney,
} from './data/kolkataTransit';
import type { TransitNotification } from './types/transit';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BusResults } from './components/BusResults';
import { LiveMapSection } from './components/LiveMapSection';
import { JourneyProgress } from './components/JourneyProgress';
import {
  SmartDestinationAlert,
  type AlertThreshold,
} from './components/SmartDestinationAlert';
import { NotificationPanel } from './components/NotificationPanel';
import { Footer } from './components/Footer';

const INITIAL_NOTIFICATIONS: TransitNotification[] = [
  {
    id: 'notif-1',
    title: 'AC-12 Approaching Esplanade',
    message:
      'Simulated GPS: Bus AC-12 (WB-05-E-4821) is 4 mins from Esplanade Hub with 34% occupancy.',
    timestamp: 'Just now',
    type: 'arrival',
    read: false,
  },
  {
    id: 'notif-2',
    title: 'EM Bypass Corridor Clear',
    message:
      'Simulated traffic telemetry shows smooth flow between Ruby Crossing and Salt Lake Sector V.',
    timestamp: '3 mins ago',
    type: 'route',
    read: false,
  },
  {
    id: 'notif-3',
    title: 'Smart Beacon Armed',
    message:
      'Destination proximity alert is ready. Configure your stop radius in Timeline & Alerts.',
    timestamp: '8 mins ago',
    type: 'system',
    read: true,
  },
];

export function App() {
  const [sourceId, setSourceId] = useState<string>('howrah');
  const [destinationId, setDestinationId] = useState<string>('jadavpur');
  const [tick, setTick] = useState<number>(0);
  const [selectedBusId, setSelectedBusId] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('planner');

  // Smart Destination Alert state
  const [alertArmed, setAlertArmed] = useState<boolean>(true);
  const [alertThreshold, setAlertThreshold] =
    useState<AlertThreshold>('1-stop');
  const [alertTriggered, setAlertTriggered] = useState<boolean>(false);

  // Notification Panel state
  const [notificationsOpen, setNotificationsOpen] = useState<boolean>(false);
  const [notifications, setNotifications] = useState<TransitNotification[]>(
    INITIAL_NOTIFICATIONS
  );

  // Simulated live telemetry heartbeat every 3 seconds
  useEffect(() => {
    const timer = window.setInterval(() => {
      setTick((prev) => prev + 1);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  const matchedBuses = useMemo(
    () => findBusesForJourney(sourceId, destinationId, tick),
    [sourceId, destinationId, tick]
  );

  const selectedBus = useMemo(
    () =>
      matchedBuses.find((b) => b.id === selectedBusId) ??
      matchedBuses[0] ??
      null,
    [matchedBuses, selectedBusId]
  );

  const activeBusId = selectedBus?.id ?? null;

  const sourceStop = STOP_BY_ID[sourceId] ?? KOLKATA_STOPS[0];
  const destinationStop = STOP_BY_ID[destinationId] ?? KOLKATA_STOPS[7];

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const pushNotification = (
    title: string,
    message: string,
    type: TransitNotification['type']
  ) => {
    const newNotif: TransitNotification = {
      id: `notif-${Date.now()}`,
      title,
      message,
      timestamp: 'Just now',
      type,
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSwap = () => {
    setSourceId(destinationId);
    setDestinationId(sourceId);
    setAlertTriggered(false);
  };

  const handleQuickPreset = (src: string, dst: string) => {
    setSourceId(src);
    setDestinationId(dst);
    setAlertTriggered(false);
    pushNotification(
      'Corridor Updated',
      `Tracking buses from ${STOP_BY_ID[src]?.shortName} to ${STOP_BY_ID[dst]?.shortName}.`,
      'route'
    );
  };

  const handleFindBus = () => {
    if (matchedBuses.length > 0) {
      setSelectedBusId(matchedBuses[0].id);
      pushNotification(
        `${matchedBuses.length} ${
          matchedBuses.length === 1 ? 'Bus' : 'Buses'
        } Found`,
        `Fastest option: ${matchedBuses[0].busNumber} arriving in ${matchedBuses[0].etaToSourceMinutes} mins.`,
        'arrival'
      );
    }
    handleNavigate('results');
  };

  const handleTestTrigger = () => {
    setAlertArmed(true);
    setAlertTriggered(true);
    const busLabel = selectedBus ? selectedBus.busNumber : 'Your bus';
    pushNotification(
      `Prepare to Alight — ${destinationStop.shortName}`,
      `Smart Alert (${alertThreshold}): ${busLabel} is nearing ${destinationStop.name}.`,
      'alert'
    );
  };

  return (
    <div className="bg-grid-navy min-h-screen bg-[#050B16] text-slate-100">
      <Navbar
        unreadCount={unreadCount}
        onToggleNotifications={() => setNotificationsOpen((prev) => !prev)}
        onNavigate={handleNavigate}
        activeSection={activeSection}
      />

      <main>
        <HeroSection
          stops={KOLKATA_STOPS}
          sourceId={sourceId}
          destinationId={destinationId}
          onSourceChange={(id) => {
            setSourceId(id);
            setAlertTriggered(false);
          }}
          onDestinationChange={(id) => {
            setDestinationId(id);
            setAlertTriggered(false);
          }}
          onSwap={handleSwap}
          onFindBus={handleFindBus}
          onQuickPreset={handleQuickPreset}
          resultCount={matchedBuses.length}
        />

        <BusResults
          buses={matchedBuses}
          selectedBusId={activeBusId}
          onSelectBus={(id) => {
            setSelectedBusId(id);
            const bus = matchedBuses.find((b) => b.id === id);
            if (bus) {
              pushNotification(
                `Tracking ${bus.busNumber}`,
                `Map & timeline locked onto ${bus.name} (${bus.vehicleReg}).`,
                'system'
              );
            }
          }}
          sourceName={sourceStop.shortName}
          destinationName={destinationStop.shortName}
          onQuickPreset={handleQuickPreset}
        />

        <LiveMapSection
          selectedBus={selectedBus}
          sourceStop={sourceStop}
          destinationStop={destinationStop}
        />

        {/* Progress Timeline & Smart Destination Alert */}
        <section
          id="progress-section"
          className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <JourneyProgress
                selectedBus={selectedBus}
                sourceStop={sourceStop}
                destinationStop={destinationStop}
              />
            </div>
            <div className="lg:col-span-5">
              <SmartDestinationAlert
                destinationStop={destinationStop}
                selectedBus={selectedBus}
                alertArmed={alertArmed}
                onToggleArm={() => setAlertArmed((prev) => !prev)}
                threshold={alertThreshold}
                onThresholdChange={setAlertThreshold}
                alertTriggered={alertTriggered}
                onTestTrigger={handleTestTrigger}
                onDismissTriggered={() => setAlertTriggered(false)}
              />
            </div>
          </div>
        </section>
      </main>

      <Footer onNavigate={handleNavigate} />

      <NotificationPanel
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
        notifications={notifications}
        onMarkAllRead={() =>
          setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
        }
        onClearAll={() => setNotifications([])}
      />
    </div>
  );
}

export default App;
