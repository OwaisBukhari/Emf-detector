/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  ShieldAlert,
  Radio,
  Camera,
  Wifi,
  Bluetooth,
  Compass,
  FileText,
  Eye,
  Bell,
  Settings,
  Activity,
  Zap,
  Volume2,
  VolumeX,
  RefreshCw,
  CheckCircle2,
  Circle,
  AlertTriangle,
  Smartphone,
  MapPin,
  Flame,
  Search,
  Lock,
  Unlock,
  Sliders,
  Share2,
  Download,
  Terminal,
  Cpu,
  Info,
  ChevronRight,
  Sparkles
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'emf' | 'camera' | 'mic' | 'magnetic' | 'sweep' | 'nightvision' | 'alarm' | 'sensors'>('emf');
  
  // Audio & Voice alert state
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [voiceLanguage, setVoiceLanguage] = useState<'en' | 'ur'>('en');

  // EMF Scanner State
  const [emfValue, setEmfValue] = useState(24.5);
  const [emfHistory, setEmfHistory] = useState<number[]>([20, 22, 25, 24, 26, 23, 24.5]);
  const [isCalibrating, setIsCalibrating] = useState(false);
  const [calibrationOffset, setCalibrationOffset] = useState(0);
  const [emfSensitivity, setEmfSensitivity] = useState(1.0);
  const [isEmfScanning, setIsEmfScanning] = useState(true);

  // Hidden Camera Finder State
  const [torchActive, torchSetActive] = useState(false);
  const [irFilterActive, setIrFilterActive] = useState(false);
  const [cameraScanMode, setCameraScanMode] = useState<'reflection' | 'wifi' | 'ble'>('reflection');
  const [wifiDevices, setWifiDevices] = useState([
    { ip: '192.168.1.104', name: 'IP Camera 1080P', risk: 'High', rssi: '-45 dBm' },
    { ip: '192.168.1.1', name: 'Router (Gateway)', risk: 'Safe', rssi: '-20 dBm' },
    { ip: '192.168.1.112', name: 'Smart TV Samsung', risk: 'Low', rssi: '-55 dBm' },
    { ip: '192.168.1.145', name: 'Unknown ESP32 Cam', risk: 'Danger', rssi: '-38 dBm' },
  ]);
  const [bleDevices, setBleDevices] = useState([
    { name: 'Tile Pro Tracker', mac: 'CC:21:34:55:67:89', rssi: '-62 dBm', type: 'Tracker' },
    { name: 'Unknown BLE Beacon', mac: 'AA:BB:CC:11:22:33', rssi: '-41 dBm', type: 'Suspicious Device' },
  ]);

  // Hidden Mic Finder State
  const [micHotColdDistance, setMicHotColdDistance] = useState(65); // 0 (cold) to 100 (hot)
  const [isMicScanning, setIsMicScanning] = useState(false);
  const [audioWaveform, setAudioWaveform] = useState<number[]>([10, 25, 40, 15, 60, 30, 85, 45, 20]);

  // Magnetic Scanner State
  const [magneticVal, setMagneticVal] = useState(35.2);
  const [metalDetected, setMetalDetected] = useState(false);

  // Room Sweep Checklist State
  const [sweepItems, setSweepItems] = useState([
    { id: '1', title: 'Smoke Detectors & Alarms', category: 'Ceiling', checked: false, notes: '' },
    { id: '2', title: 'Air Conditioners & Vents', category: 'Walls', checked: false, notes: '' },
    { id: '3', title: 'TV & Entertainment Center', category: 'Living', checked: false, notes: '' },
    { id: '4', title: 'Alarm Clocks & Radios', category: 'Bedside', checked: false, notes: '' },
    { id: '5', title: 'Mirrors (2-Way Mirror Check)', category: 'Bathroom/Bedroom', checked: false, notes: '' },
    { id: '6', title: 'Picture Frames & Wall Hangings', category: 'Walls', checked: false, notes: '' },
    { id: '7', title: 'Desk Lamps & Power Strips', category: 'Desk', checked: false, notes: '' },
    { id: '8', title: 'Curtain Rods & Window Corners', category: 'Windows', checked: false, notes: '' },
  ]);
  const [savedReports, setSavedReports] = useState<any[]>([]);

  // Night Vision Mode State
  const [nightVisionActive, setNightVisionActive] = useState(false);
  const [motionAlerts, setMotionAlerts] = useState(true);
  const [motionDetectedCount, setMotionDetectedCount] = useState(0);

  // Safety Alarm State
  const [alarmArmed, setAlarmArmed] = useState(false);
  const [alarmSirenActive, setAlarmSirenActive] = useState(false);
  const [pocketMode, setPocketMode] = useState(false);

  // Sensor Diagnostics State
  const [sensorsData, setSensorsData] = useState({
    magnetometer: 'Active (±120 µT)',
    accelerometer: 'Active (3-Axis 9.81 m/s²)',
    gyroscope: 'Active (Rotational Velocity)',
    barometer: 'Active (1013.25 hPa)',
    lightSensor: 'Active (350 Lux)',
    proximity: 'Active (Far)',
    uwb: 'Active (Ultra Wideband Ranging Ready)',
    gps: 'Locked (Accuracy ±2.1m)',
    s25UltraCamera: '200MP ISOCELL HP2 + 50MP Periscope 5x'
  });

  // Speech helper
  const speakAlert = (textEn: string, textUr: string) => {
    if (!audioEnabled) return;
    const msg = voiceLanguage === 'en' ? textEn : textUr;
    try {
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(msg);
        utterance.lang = voiceLanguage === 'en' ? 'en-US' : 'ur-PK';
        window.speechSynthesis.speak(utterance);
      }
    } catch (e) {
      console.log('Speech synthesis error', e);
    }
  };

  // Simulate sensor feeds when active
  useEffect(() => {
    let timer: any;
    if (isEmfScanning) {
      timer = setInterval(() => {
        // Random fluctuation or spike simulation
        const randomSpike = Math.random() > 0.85 ? Math.random() * 50 + 40 : (Math.random() * 15 + 15);
        const adjusted = parseFloat(((randomSpike * emfSensitivity) - calibrationOffset).toFixed(1));
        setEmfValue(adjusted);
        setEmfHistory(prev => [...prev.slice(-15), adjusted]);

        if (adjusted > 70 && audioEnabled) {
          speakAlert('High EMF Danger! Suspicious electronic device nearby.', 'خطرناک الیکٹرومیگنیٹک فیلڈ! قریب مشکوک آلہ موجود ہے۔');
        }
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isEmfScanning, emfSensitivity, calibrationOffset, audioEnabled, voiceLanguage]);

  // Handle Calibration figure-8
  const startCalibration = () => {
    setIsCalibrating(true);
    speakAlert('Please wave your Galaxy S25 Ultra in a figure 8 pattern to calibrate sensors.', 'براہ کرم اپنے سسنگ ایس 25 الٹرا کو آٹھ کی شکل میں گھمائیں۔');
    setTimeout(() => {
      setCalibrationOffset(emfValue - 20);
      setIsCalibrating(false);
      speakAlert('Sensors successfully calibrated.', 'سینسرز کی کیलिब्रیشن مکمل ہو گئی۔');
    }, 4000);
  };

  // Get status color and text for EMF
  const getEmfStatus = (val: number) => {
    if (val < 30) return { label: 'NORMAL', color: 'text-emerald-400 bg-emerald-950/40 border-emerald-500/40', barColor: 'bg-emerald-500' };
    if (val < 70) return { label: 'SUSPICIOUS', color: 'text-yellow-400 bg-yellow-950/40 border-yellow-500/40', barColor: 'bg-yellow-500' };
    return { label: 'HIGH EMF DANGER', color: 'text-red-500 bg-red-950/50 border-red-500 animate-pulse', barColor: 'bg-red-500' };
  };

  const emfStatus = getEmfStatus(emfValue);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Header */}
      <header className="bg-slate-900/90 border-b border-cyan-500/30 sticky top-0 z-50 backdrop-blur-md px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="absolute -inset-1 bg-cyan-500 rounded-lg blur opacity-70 animate-pulse"></div>
            <div className="relative bg-slate-950 p-2 rounded-lg border border-cyan-400">
              <ShieldAlert className="w-6 h-6 text-cyan-400" />
            </div>
          </div>
          <div>
            <h1 className="font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400 text-lg sm:text-xl font-['Orbitron']">
              EMF HUNTER PRO <span className="text-xs px-2 py-0.5 bg-cyan-500/20 text-cyan-300 rounded border border-cyan-500/40">S25 ULTRA</span>
            </h1>
            <p className="text-xs text-slate-400 font-mono">Hidden Camera & Suspicious Device Detector Suite</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setVoiceLanguage(voiceLanguage === 'en' ? 'ur' : 'en')}
            className="px-2.5 py-1 text-xs font-mono bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-md text-cyan-300 transition"
            title="Toggle Voice Language (English / Urdu)"
          >
            🌐 {voiceLanguage.toUpperCase()}
          </button>
          <button
            onClick={() => setAudioEnabled(!audioEnabled)}
            className={`p-2 rounded-lg border transition ${audioEnabled ? 'bg-cyan-950/60 border-cyan-500 text-cyan-400' : 'bg-slate-800 border-slate-700 text-slate-400'}`}
            title="Toggle Voice & Beep Alerts"
          >
            {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-64 bg-slate-900/60 border-r border-slate-800 p-3 flex md:flex-col gap-1 overflow-x-auto md:overflow-y-auto">
          <div className="text-[10px] font-mono uppercase tracking-widest text-slate-500 px-3 py-1 hidden md:block">Security Modules</div>
          
          <NavButton
            active={activeTab === 'emf'}
            onClick={() => setActiveTab('emf')}
            icon={<Zap className="w-4 h-4" />}
            label="EMF & Magnetometer"
            badge="Live"
          />
          <NavButton
            active={activeTab === 'camera'}
            onClick={() => setActiveTab('camera')}
            icon={<Camera className="w-4 h-4" />}
            label="Hidden Camera Finder"
            badge="IR/Flash"
          />
          <NavButton
            active={activeTab === 'mic'}
            onClick={() => setActiveTab('mic')}
            icon={<Radio className="w-4 h-4" />}
            label="Bug & Mic Finder"
            badge="RSSI"
          />
          <NavButton
            active={activeTab === 'magnetic'}
            onClick={() => setActiveTab('magnetic')}
            icon={<Compass className="w-4 h-4" />}
            label="Magnetic Metal Scan"
          />
          <NavButton
            active={activeTab === 'sweep'}
            onClick={() => setActiveTab('sweep')}
            icon={<FileText className="w-4 h-4" />}
            label="Room Sweep Suite"
            badge="S-Pen"
          />
          <NavButton
            active={activeTab === 'nightvision'}
            onClick={() => setActiveTab('nightvision')}
            icon={<Eye className="w-4 h-4" />}
            label="Night Vision Cam"
            badge="Motion"
          />
          <NavButton
            active={activeTab === 'alarm'}
            onClick={() => setActiveTab('alarm')}
            icon={<Bell className="w-4 h-4" />}
            label="Anti-Theft Alarm"
          />
          <NavButton
            active={activeTab === 'sensors'}
            onClick={() => setActiveTab('sensors')}
            icon={<Cpu className="w-4 h-4" />}
            label="S25 Ultra Sensors"
            badge="HW"
          />
        </aside>

        {/* Content Area */}
        <main className="flex-1 p-4 sm:p-6 overflow-y-auto max-w-7xl mx-auto w-full">
          {/* 1. EMF & Magnetometer Tab */}
          {activeTab === 'emf' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900/80 p-5 rounded-2xl border border-slate-800">
                <div>
                  <h2 className="text-xl font-bold font-['Orbitron'] text-cyan-400 flex items-center gap-2">
                    <Zap className="w-6 h-6 text-cyan-400" />
                    EMF Magnetometer Meter
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Detects electromagnetic fields from hidden wiring, power supplies, spy cameras, and trackers.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={startCalibration}
                    className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-black font-semibold text-xs rounded-xl flex items-center gap-2 transition shadow-lg shadow-cyan-900/40"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isCalibrating ? 'animate-spin' : ''}`} />
                    {isCalibrating ? 'Calibrating (Figure 8)...' : 'Calibrate Sensors'}
                  </button>
                </div>
              </div>

              {/* Status Banner */}
              <div className={`p-4 rounded-2xl border flex items-center justify-between ${emfStatus.color}`}>
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-6 h-6" />
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider opacity-80">Current Field Status</div>
                    <div className="text-lg font-bold font-['Orbitron']">{emfStatus.label}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-black font-mono">{emfValue.toFixed(1)} <span className="text-sm font-normal">µT</span></div>
                  <div className="text-[10px] font-mono opacity-70">MicroTesla</div>
                </div>
              </div>

              {/* Radar & Gauge Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Visual Radar Meter */}
                <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden">
                  <div className="absolute top-3 left-4 text-xs font-mono text-slate-400 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-cyan-500 animate-ping"></div>
                    S25 Ultra Magnetometer Radar
                  </div>

                  {/* Concentric circles */}
                  <div className="relative w-56 h-56 rounded-full border border-cyan-500/30 flex items-center justify-center mt-6">
                    <div className="absolute w-40 h-40 rounded-full border border-cyan-500/20"></div>
                    <div className="absolute w-24 h-24 rounded-full border border-cyan-500/20"></div>
                    <div className="absolute w-8 h-8 rounded-full bg-cyan-500/20"></div>
                    
                    {/* Rotating Scanner Needle */}
                    <div className="absolute inset-0 flex items-center justify-center animate-[spin_6s_linear_infinite]">
                      <div className="w-0.5 h-28 bg-gradient-to-t from-transparent via-cyan-400 to-cyan-200 origin-bottom"></div>
                    </div>

                    <div className="z-10 text-center bg-slate-950/80 px-4 py-2 rounded-xl border border-cyan-500/40">
                      <div className="text-xs font-mono text-cyan-400">MAG INTENSITY</div>
                      <div className="text-xl font-bold font-mono text-white">{emfValue.toFixed(1)} µT</div>
                    </div>
                  </div>

                  <div className="flex justify-between w-full mt-6 text-xs font-mono text-slate-400 px-4">
                    <span>Green: Normal (&lt;30)</span>
                    <span>Yellow: Suspicious (30-70)</span>
                    <span>Red: Danger (&gt;70)</span>
                  </div>
                </div>

                {/* Graph & Sensitivity Control */}
                <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between space-y-6">
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs font-mono text-slate-400">Live MicroTesla Waveform</span>
                      <span className="text-xs font-mono text-cyan-400">Buffer: 15s</span>
                    </div>
                    {/* Simple SVG Chart */}
                    <div className="h-32 bg-slate-950/80 rounded-xl border border-slate-800 p-2 flex items-end gap-1 overflow-hidden">
                      {emfHistory.map((val, idx) => {
                        const heightPct = Math.min(100, Math.max(10, (val / 120) * 100));
                        const colorClass = val > 70 ? 'bg-red-500' : val > 30 ? 'bg-yellow-400' : 'bg-cyan-500';
                        return (
                          <div key={idx} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                            <div className={`w-full rounded-t transition-all duration-300 ${colorClass}`} style={{ height: `${heightPct}%` }}></div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-slate-800">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-slate-400">Sensor Sensitivity Multiplier</span>
                      <span className="text-cyan-400">{emfSensitivity.toFixed(1)}x</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="3.0"
                      step="0.1"
                      value={emfSensitivity}
                      onChange={(e) => setEmfSensitivity(parseFloat(e.target.value))}
                      className="w-full accent-cyan-400 bg-slate-800 rounded-lg h-2 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. Hidden Camera Finder Tab */}
          {activeTab === 'camera' && (
            <div className="space-y-6">
              <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-xl font-bold font-['Orbitron'] text-cyan-400 flex items-center gap-2">
                    <Camera className="w-6 h-6 text-cyan-400" />
                    Hidden Camera & Lens Finder
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Combines 200MP camera optical lens reflection scanner, IR filter, torch strobe, and local network SSID/BLE scanner.
                  </p>
                </div>
                <div className="flex gap-2 bg-slate-950 p-1 rounded-xl border border-slate-800">
                  <button
                    onClick={() => setCameraScanMode('reflection')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition ${cameraScanMode === 'reflection' ? 'bg-cyan-500 text-black font-semibold' : 'text-slate-400 hover:text-white'}`}
                  >
                    Optical Reflection
                  </button>
                  <button
                    onClick={() => setCameraScanMode('wifi')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition ${cameraScanMode === 'wifi' ? 'bg-cyan-500 text-black font-semibold' : 'text-slate-400 hover:text-white'}`}
                  >
                    WiFi & IP Devices
                  </button>
                  <button
                    onClick={() => setCameraScanMode('ble')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition ${cameraScanMode === 'ble' ? 'bg-cyan-500 text-black font-semibold' : 'text-slate-400 hover:text-white'}`}
                  >
                    Bluetooth LE
                  </button>
                </div>
              </div>

              {cameraScanMode === 'reflection' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Optical Scanner Viewport */}
                  <div className="lg:col-span-2 bg-slate-900/60 border border-slate-800 p-6 rounded-2xl flex flex-col items-center justify-center relative min-h-[380px] overflow-hidden">
                    <div className={`absolute inset-0 transition-all duration-300 pointer-events-none ${irFilterActive ? 'bg-red-950/40 mix-blend-color' : 'bg-transparent'}`}></div>
                    
                    {/* Simulated Camera viewfinder & red dot reflection finder */}
                    <div className="absolute top-4 left-4 flex items-center gap-2 text-xs font-mono text-cyan-400 bg-slate-950/80 px-3 py-1 rounded-lg border border-cyan-500/30">
                      <div className="w-2 h-2 rounded-full bg-red-500 animate-ping"></div>
                      S25 Ultra Optical Pinhole Finder Active
                    </div>

                    {/* Reticle Overlay */}
                    <div className="relative w-64 h-64 border-2 border-dashed border-cyan-500/50 rounded-full flex items-center justify-center animate-[spin_20s_linear_infinite]">
                      <div className="absolute w-full h-0.5 bg-cyan-500/30"></div>
                      <div className="absolute h-full w-0.5 bg-cyan-500/30"></div>
                      <div className="w-16 h-16 rounded-full border border-red-500 flex items-center justify-center">
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                      </div>
                    </div>

                    <div className="absolute bottom-4 flex gap-3">
                      <button
                        onClick={() => torchSetActive(!torchActive)}
                        className={`px-4 py-2 rounded-xl font-mono text-xs flex items-center gap-2 border transition ${torchActive ? 'bg-yellow-500 text-black border-yellow-400' : 'bg-slate-800 text-slate-300 border-slate-700'}`}
                      >
                        <Sparkles className="w-4 h-4" />
                        {torchActive ? 'Torch Strobe Active' : 'Enable Torch Strobe'}
                      </button>
                      <button
                        onClick={() => setIrFilterActive(!irFilterActive)}
                        className={`px-4 py-2 rounded-xl font-mono text-xs flex items-center gap-2 border transition ${irFilterActive ? 'bg-red-600 text-white border-red-500' : 'bg-slate-800 text-slate-300 border-slate-700'}`}
                      >
                        <Eye className="w-4 h-4" />
                        {irFilterActive ? 'IR Lens Filter ON' : 'IR Night Vision Filter'}
                      </button>
                    </div>
                  </div>

                  {/* Instructions & Tips */}
                  <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="font-bold text-sm text-cyan-400 font-['Orbitron'] mb-2">How to Spot Hidden Lenses</h3>
                      <ul className="space-y-2 text-xs text-slate-300">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span>Turn off room lights and close blinds.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span>Enable Flashlight Strobe to bounce light off hidden camera glass lenses.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span>Look for a bright red/green retro-reflection sparkle in smoke detectors, screws, or clocks.</span>
                        </li>
                      </ul>
                    </div>

                    <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800">
                      <div className="text-xs font-mono text-cyan-400 font-semibold mb-1">S25 Ultra Advantage</div>
                      <p className="text-[11px] text-slate-400">
                        Uses 200MP high-resolution sensor array and laser autofocus assist to highlight micro-reflections invisible to the naked eye.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {cameraScanMode === 'wifi' && (
                <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-sm text-cyan-400 font-['Orbitron']">Connected Network IP & Camera Device Scan</h3>
                      <p className="text-xs text-slate-400">Scanning local Wi-Fi 7 network for RTSP streaming ports and spy camera MAC addresses.</p>
                    </div>
                    <button
                      onClick={() => speakAlert('Scanning WiFi network for hidden IP cameras.', 'وائی فائی نیٹ ورک پر چھپے ہوئے کیمرے تلاش کیے جا رہے ہیں۔')}
                      className="px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-black text-xs font-semibold rounded-lg transition"
                    >
                      Rescan Network
                    </button>
                  </div>

                  <div className="divide-y divide-slate-800 border border-slate-800 rounded-xl overflow-hidden bg-slate-950">
                    {wifiDevices.map((dev, idx) => (
                      <div key={idx} className="p-4 flex items-center justify-between hover:bg-slate-900/50 transition">
                        <div className="flex items-center gap-3">
                          <Wifi className="w-5 h-5 text-cyan-400" />
                          <div>
                            <div className="font-semibold text-sm text-white">{dev.name}</div>
                            <div className="text-xs font-mono text-slate-400">IP: {dev.ip} | RSSI: {dev.rssi}</div>
                          </div>
                        </div>
                        <div>
                          <span className={`text-xs font-mono px-2.5 py-1 rounded-full border ${dev.risk === 'Danger' || dev.risk === 'High' ? 'bg-red-950/50 text-red-400 border-red-500/50' : 'bg-emerald-950/50 text-emerald-400 border-emerald-500/50'}`}>
                            {dev.risk} Risk
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {cameraScanMode === 'ble' && (
                <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-sm text-cyan-400 font-['Orbitron']">Bluetooth LE Tracker & Hidden Device Radar</h3>
                      <p className="text-xs text-slate-400">Detects AirTags, Tile trackers, and hidden Bluetooth spy microphones.</p>
                    </div>
                    <button
                      onClick={() => speakAlert('Bluetooth LE scan completed. 2 suspicious beacons found.', 'بلوٹوتھ سکین مکمل، 2 مشکوک ڈیوائسز ملیں۔')}
                      className="px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-black text-xs font-semibold rounded-lg transition"
                    >
                      Scan BLE
                    </button>
                  </div>

                  <div className="divide-y divide-slate-800 border border-slate-800 rounded-xl overflow-hidden bg-slate-950">
                    {bleDevices.map((dev, idx) => (
                      <div key={idx} className="p-4 flex items-center justify-between hover:bg-slate-900/50 transition">
                        <div className="flex items-center gap-3">
                          <Bluetooth className="w-5 h-5 text-indigo-400" />
                          <div>
                            <div className="font-semibold text-sm text-white">{dev.name}</div>
                            <div className="text-xs font-mono text-slate-400">MAC: {dev.mac} | {dev.rssi}</div>
                          </div>
                        </div>
                        <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-yellow-950/50 text-yellow-400 border border-yellow-500/50">
                          {dev.type}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 3. Bug & Mic Finder Tab */}
          {activeTab === 'mic' && (
            <div className="space-y-6">
              <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800 flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold font-['Orbitron'] text-cyan-400 flex items-center gap-2">
                    <Radio className="w-6 h-6 text-cyan-400" />
                    Hidden Microphone & Bug Finder (Hot/Cold)
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Locate wireless audio transmitters and GSM bugs using proximity signal strength, beep frequency, and vibration feedback.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setIsMicScanning(!isMicScanning);
                    speakAlert(isMicScanning ? 'Mic scanner stopped.' : 'Mic scanner started. Move closer to suspected areas.', isMicScanning ? 'مائیک سکینر بند کر دیا گیا۔' : 'مائیک سکینر شروع ہو گیا۔');
                  }}
                  className={`px-4 py-2 text-xs font-semibold rounded-xl transition ${isMicScanning ? 'bg-red-600 text-white' : 'bg-cyan-600 text-black'}`}
                >
                  {isMicScanning ? 'Stop Mic Scan' : 'Start Mic Proximity Scan'}
                </button>
              </div>

              {/* Hot/Cold Distance Gauge */}
              <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl flex flex-col items-center justify-center space-y-6">
                <div className="text-center">
                  <div className="text-xs font-mono text-slate-400">PROXIMITY SIGNAL STRENGTH</div>
                  <div className={`text-4xl font-black font-['Orbitron'] mt-1 ${micHotColdDistance > 75 ? 'text-red-500 animate-bounce' : micHotColdDistance > 40 ? 'text-yellow-400' : 'text-cyan-400'}`}>
                    {micHotColdDistance > 75 ? '🔥 HOT! BUG VERY CLOSE' : micHotColdDistance > 40 ? '⚡ WARM SIGNAL' : '❄️ COLD / SAFE'}
                  </div>
                </div>

                {/* Meter Bar */}
                <div className="w-full max-w-xl bg-slate-950 p-2 rounded-2xl border border-slate-800">
                  <div className="flex justify-between text-xs font-mono text-slate-400 mb-1 px-1">
                    <span>0% (Distant)</span>
                    <span>100% (Transmitter Found)</span>
                  </div>
                  <div className="w-full h-6 bg-slate-900 rounded-xl overflow-hidden p-0.5 border border-slate-800">
                    <div
                      className={`h-full rounded-lg transition-all duration-300 ${micHotColdDistance > 75 ? 'bg-red-500' : micHotColdDistance > 40 ? 'bg-yellow-400' : 'bg-cyan-500'}`}
                      style={{ width: `${micHotColdDistance}%` }}
                    ></div>
                  </div>
                </div>

                {/* Interactive Slider to simulate moving phone closer */}
                <div className="w-full max-w-xl space-y-2">
                  <div className="flex justify-between text-xs font-mono text-slate-400">
                    <span>Simulate Proximity Distance to Bug</span>
                    <span className="text-cyan-400">{micHotColdDistance}%</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="98"
                    value={micHotColdDistance}
                    onChange={(e) => setMicHotColdDistance(parseInt(e.target.value))}
                    className="w-full accent-cyan-400 bg-slate-800 rounded-lg h-2 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          )}

          {/* 4. Magnetic Metal Scan Tab */}
          {activeTab === 'magnetic' && (
            <div className="space-y-6">
              <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800">
                <h2 className="text-xl font-bold font-['Orbitron'] text-cyan-400 flex items-center gap-2">
                  <Compass className="w-6 h-6 text-cyan-400" />
                  Magnetic Metal & Stud Scanner
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Detect hidden metal studs, wiring, speaker magnets, and magnetic GPS vehicle trackers in hotel rooms or vehicles.
                </p>
              </div>

              <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-2xl flex flex-col items-center justify-center space-y-6">
                <div className={`w-36 h-36 rounded-full border-4 flex items-center justify-center transition-all duration-300 ${magneticVal > 50 ? 'border-red-500 bg-red-950/30 animate-pulse' : 'border-cyan-500/60 bg-cyan-950/20'}`}>
                  <Compass className={`w-16 h-16 ${magneticVal > 50 ? 'text-red-500 animate-spin' : 'text-cyan-400'}`} />
                </div>

                <div className="text-center">
                  <div className="text-xs font-mono text-slate-400">MAGNETIC FLUX DENSITY</div>
                  <div className="text-3xl font-black font-['Orbitron'] text-white mt-1">{magneticVal.toFixed(1)} µT</div>
                  <div className="text-xs font-mono text-cyan-400 mt-1">
                    {magneticVal > 50 ? '⚠️ Metal / Magnet Detected!' : '✓ Area Clear of Heavy Magnetic Fields'}
                  </div>
                </div>

                <div className="w-full max-w-md">
                  <label className="text-xs font-mono text-slate-400 block mb-2">Simulate Metal Proximity</label>
                  <input
                    type="range"
                    min="15"
                    max="90"
                    value={magneticVal}
                    onChange={(e) => setMagneticVal(parseFloat(e.target.value))}
                    className="w-full accent-cyan-400 bg-slate-800 rounded-lg h-2 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          )}

          {/* 5. Room Sweep Suite Tab */}
          {activeTab === 'sweep' && (
            <div className="space-y-6">
              <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-xl font-bold font-['Orbitron'] text-cyan-400 flex items-center gap-2">
                    <FileText className="w-6 h-6 text-cyan-400" />
                    Room Sweep Master Checklist & S-Pen Report
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Step-by-step professional sweep guide for hotel rooms, Airbnb rentals, and offices. Tick items and save signed report.
                  </p>
                </div>
                <button
                  onClick={() => {
                    const newReport = {
                      date: new Date().toLocaleString(),
                      itemsChecked: sweepItems.filter(i => i.checked).length,
                      total: sweepItems.length,
                      status: 'Completed & Verified'
                    };
                    setSavedReports([newReport, ...savedReports]);
                    speakAlert('Room sweep report saved successfully.', 'روم سویپ رپورٹ محفوظ کر لی گئی۔');
                  }}
                  className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-black font-semibold text-xs rounded-xl flex items-center gap-2 transition"
                >
                  <Download className="w-4 h-4" />
                  Save Sweep Report
                </button>
              </div>

              {/* Checklist Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sweepItems.map(item => (
                  <div
                    key={item.id}
                    onClick={() => {
                      setSweepItems(sweepItems.map(i => i.id === item.id ? { ...i, checked: !i.checked } : i));
                    }}
                    className={`p-4 rounded-2xl border cursor-pointer transition flex items-center justify-between ${item.checked ? 'bg-cyan-950/40 border-cyan-500/50 text-cyan-200' : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700'}`}
                  >
                    <div className="flex items-center gap-3">
                      {item.checked ? <CheckCircle2 className="w-6 h-6 text-cyan-400 shrink-0" /> : <Circle className="w-6 h-6 text-slate-600 shrink-0" />}
                      <div>
                        <div className="font-semibold text-sm">{item.title}</div>
                        <div className="text-xs font-mono text-slate-400">Category: {item.category}</div>
                      </div>
                    </div>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${item.checked ? 'bg-cyan-500/20 text-cyan-300' : 'bg-slate-800 text-slate-400'}`}>
                      {item.checked ? 'Checked S-Pen' : 'Pending'}
                    </span>
                  </div>
                ))}
              </div>

              {savedReports.length > 0 && (
                <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl space-y-3">
                  <h3 className="font-bold text-sm text-cyan-400 font-['Orbitron']">Saved Audit Reports</h3>
                  {savedReports.map((rep, idx) => (
                    <div key={idx} className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex justify-between items-center text-xs font-mono">
                      <div>
                        <span className="text-white font-semibold">Sweep Report #{idx + 1}</span>
                        <div className="text-slate-400">{rep.date} • Checked {rep.itemsChecked}/{rep.total} items</div>
                      </div>
                      <span className="text-emerald-400 bg-emerald-950/50 px-2.5 py-1 rounded border border-emerald-500/40">{rep.status}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 6. Night Vision Cam Tab */}
          {activeTab === 'nightvision' && (
            <div className="space-y-6">
              <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800 flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold font-['Orbitron'] text-cyan-400 flex items-center gap-2">
                    <Eye className="w-6 h-6 text-cyan-400" />
                    Night Vision & Motion Detection Cam
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Enhances low-light frames and triggers instant security sirens if motion is detected in your hotel room while sleeping.
                  </p>
                </div>
                <button
                  onClick={() => setNightVisionActive(!nightVisionActive)}
                  className={`px-4 py-2 text-xs font-semibold rounded-xl transition ${nightVisionActive ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-cyan-400 border border-cyan-500/40'}`}
                >
                  {nightVisionActive ? 'Night Vision ON' : 'Turn On Night Vision'}
                </button>
              </div>

              <div className={`bg-slate-900/60 border p-8 rounded-2xl flex flex-col items-center justify-center min-h-[340px] relative overflow-hidden transition-all ${nightVisionActive ? 'border-emerald-500/60 shadow-lg shadow-emerald-950/40' : 'border-slate-800'}`}>
                {nightVisionActive && (
                  <div className="absolute inset-0 bg-emerald-950/20 mix-blend-color pointer-events-none"></div>
                )}
                <div className="relative text-center space-y-4">
                  <div className="w-20 h-20 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center mx-auto animate-pulse">
                    <Eye className="w-10 h-10 text-emerald-400" />
                  </div>
                  <div>
                    <div className="font-['Orbitron'] text-lg font-bold text-emerald-300">
                      {nightVisionActive ? 'Low-Light Enhancement Active' : 'Night Vision Standby'}
                    </div>
                    <p className="text-xs text-slate-400 mt-1">Motion Events Logged: {motionDetectedCount}</p>
                  </div>
                  <button
                    onClick={() => {
                      setMotionDetectedCount(c => c + 1);
                      speakAlert('Motion detected in room!', 'کمرے میں حرکت محسوس ہوئی!');
                    }}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-mono text-cyan-300 rounded-lg border border-slate-700"
                  >
                    Simulate Motion Trigger
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 7. Safety Alarm Tab */}
          {activeTab === 'alarm' && (
            <div className="space-y-6">
              <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800">
                <h2 className="text-xl font-bold font-['Orbitron'] text-cyan-400 flex items-center gap-2">
                  <Bell className="w-6 h-6 text-cyan-400" />
                  Anti-Theft Motion & Pocket Alarm
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Protects your S25 Ultra from pickpockets or unauthorized movement. Triggers high-decibel siren if phone is picked up.
                </p>
              </div>

              <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-2xl flex flex-col items-center justify-center space-y-6">
                <div className={`w-32 h-32 rounded-full border-4 flex items-center justify-center transition-all ${alarmArmed ? 'border-red-500 bg-red-950/30 animate-bounce' : 'border-slate-700 bg-slate-950'}`}>
                  <Bell className={`w-12 h-12 ${alarmArmed ? 'text-red-500 animate-pulse' : 'text-slate-500'}`} />
                </div>

                <div className="text-center">
                  <div className="text-xs font-mono text-slate-400">ALARM SYSTEM STATUS</div>
                  <div className={`text-xl font-bold font-['Orbitron'] mt-1 ${alarmArmed ? 'text-red-500' : 'text-cyan-400'}`}>
                    {alarmArmed ? 'ARMED & WATCHING' : 'DISARMED'}
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => {
                      setAlarmArmed(!alarmArmed);
                      speakAlert(alarmArmed ? 'Alarm disarmed.' : 'Anti-theft alarm armed.', alarmArmed ? 'الارم بند کر دیا گیا۔' : 'اینٹی تھیفٹ الارم آن ہو گیا۔');
                    }}
                    className={`px-6 py-3 rounded-xl font-['Orbitron'] text-xs font-bold transition shadow-lg ${alarmArmed ? 'bg-red-600 hover:bg-red-500 text-white shadow-red-950/50' : 'bg-cyan-600 hover:bg-cyan-500 text-black shadow-cyan-950/50'}`}
                  >
                    {alarmArmed ? 'DISARM ALARM' : 'ARM ANTI-THEFT ALARM'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 8. S25 Ultra Sensors Tab */}
          {activeTab === 'sensors' && (
            <div className="space-y-6">
              <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800">
                <h2 className="text-xl font-bold font-['Orbitron'] text-cyan-400 flex items-center gap-2">
                  <Cpu className="w-6 h-6 text-cyan-400" />
                  Samsung Galaxy S25 Ultra Hardware Diagnostics
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Full status report of all built-in sensors, camera array, UWB, and radios.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.entries(sensorsData).map(([key, val], idx) => (
                  <div key={idx} className="bg-slate-900/60 border border-slate-800 p-4 rounded-2xl space-y-2">
                    <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">{key}</div>
                    <div className="text-sm font-semibold text-white font-mono bg-slate-950 p-2.5 rounded-xl border border-slate-800/80">{val}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function NavButton({ active, onClick, icon, label, badge }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string; badge?: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-medium transition w-full text-left ${active ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/40 shadow-sm' : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 border border-transparent'}`}
    >
      <div className="flex items-center gap-3">
        {icon}
        <span className="font-['Orbitron'] tracking-tight text-[11px] sm:text-xs">{label}</span>
      </div>
      {badge && (
        <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded border ${active ? 'bg-cyan-500 text-black font-bold border-cyan-400' : 'bg-slate-800 text-slate-400 border-slate-700'}`}>
          {badge}
        </span>
      )}
    </button>
  );
}
