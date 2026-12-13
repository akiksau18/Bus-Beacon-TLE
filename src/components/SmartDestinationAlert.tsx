import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BellRing,
  CheckCircle2,
  MapPin,
  ShieldAlert,
  Sparkles,
  Volume2,
} from 'lucide-react';
import type { BusStop, MatchedBus } from '../types/transit';

export type AlertThreshold = '1-stop' | '2-stops' | '500m';

interface SmartDestinationAlertProps {
  destinationStop: BusStop;
  selectedBus: MatchedBus | null;
  alertArmed: boolean;
  onToggleArm: () => void;
  threshold: AlertThreshold;
  onThresholdChange: (t: AlertThreshold) => void;
  alertTriggered: boolean;
  onTestTrigger: () => void;
  onDismissTriggered: () => void;
}

const THRESHOLD_OPTIONS: { id: AlertThreshold; label: string; sub: string }[] = [
  { id: '1-stop', label: '1 Stop Before', sub: '~3 mins prior' },
  { id: '2-stops', label: '2 Stops Before', sub: '~6 mins prior' },
  { id: '500m', label: '500m Geofence', sub: 'GPS radius' },
];

export const SmartDestinationAlert: React.FC<SmartDestinationAlertProps> = ({
  destinationStop,
  selectedBus,
  alertArmed,
  onToggleArm,
  threshold,
  onThresholdChange,
  alertTriggered,
  onTestTrigger,
  onDismissTriggered,
}) => {
  return (
    <div className="glass-panel flex flex-col justify-between rounded-2xl p-5 sm:p-6">
      <div>
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
              <Sparkles className="h-3.5 w-3.5" />
              Smart Alighting Assistant
            </div>
            <h3 className="mt-1 font-display text-xl font-bold text-white">
              Smart Destination Alert
            </h3>
          </div>

          <button
            type="button"
            onClick={onToggleArm}
            className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-300 ${
              alertArmed
                ? 'border-cyan-400 bg-cyan-500/30'
                : 'border-slate-700 bg-slate-800'
            }`}
            aria-label="Toggle Smart Destination Alert"
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full transition-transform duration-300 ${
                alertArmed
                  ? 'translate-x-6 bg-cyan-300 shadow-[0_0_10px_#22d3ee]'
                  : 'translate-x-1 bg-slate-400'
              }`}
            />
          </button>
        </div>

        <p className="text-sm leading-relaxed text-slate-300">
          Never miss your stop in Kolkata traffic. Bus Beacon monitors your
          simulated GPS proximity and alerts you before reaching{' '}
          <strong className="text-cyan-300">{destinationStop.name}</strong>.
        </p>

        {/* Target Destination Pill */}
        <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/75 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-400">
              <MapPin className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Target Stop
              </p>
              <p className="text-sm font-bold text-white">
                {destinationStop.name}
              </p>
            </div>
          </div>
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
              alertArmed
                ? 'bg-emerald-500/15 text-emerald-300'
                : 'bg-slate-800 text-slate-400'
            }`}
          >
            {alertArmed ? 'Armed' : 'Standby'}
          </span>
        </div>

        {/* Threshold Selector */}
        <div className="mt-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Alert Trigger Radius
          </p>
          <div className="grid grid-cols-3 gap-2">
            {THRESHOLD_OPTIONS.map((opt) => {
              const active = threshold === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onThresholdChange(opt.id)}
                  className={`rounded-xl border px-2.5 py-2.5 text-left transition-all ${
                    active
                      ? 'border-cyan-400/60 bg-cyan-500/15 text-white'
                      : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  <div className="text-xs font-bold">{opt.label}</div>
                  <div className="text-[10px] text-slate-400">{opt.sub}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Triggered Banner or Test Action */}
      <div className="mt-5 space-y-3">
        <AnimatePresence>
          {alertTriggered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              className="rounded-xl border border-cyan-400/60 bg-gradient-to-r from-blue-600/30 via-cyan-500/25 to-sky-500/20 p-4 shadow-lg shadow-cyan-500/20"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-400 text-slate-950">
                    <BellRing className="h-4 w-4 animate-bounce" />
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-bold text-white">
                      Prepare to Alight!
                    </h4>
                    <p className="mt-0.5 text-xs text-cyan-100">
                      {selectedBus
                        ? `Bus ${selectedBus.busNumber} is approaching ${destinationStop.shortName}.`
                        : `Approaching ${destinationStop.shortName}.`}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onDismissTriggered}
                  className="rounded-lg bg-slate-950/60 px-2.5 py-1 text-[11px] font-semibold text-cyan-300 hover:bg-slate-950"
                >
                  Got it
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <span className="flex items-center gap-1.5 text-xs text-slate-400">
            {alertArmed ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                Monitoring simulated bus GPS
              </>
            ) : (
              <>
                <ShieldAlert className="h-3.5 w-3.5 text-slate-500" />
                Enable toggle to arm alert
              </>
            )}
          </span>

          <button
            type="button"
            onClick={onTestTrigger}
            className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-3.5 py-2 text-xs font-semibold text-cyan-300 transition-all hover:bg-cyan-500/25"
          >
            <Volume2 className="h-3.5 w-3.5" />
            Simulate Alert Now
          </button>
        </div>
      </div>
    </div>
  );
};
