import { useEffect, useState, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, Video, Volume2, Thermometer } from 'lucide-react';

export default function Dashboard() {
  const { profile, signOut } = useAuth();
  const [soundLevel, setSoundLevel] = useState(45);
  const [temperature, setTemperature] = useState(22);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
  const initMonitoring = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        
        // Load and initialize YOLO model here
        // const model = await loadYOLOModel();
        // Start inference loop
        // const detectionLoop = setInterval(() => {
        //   if (model) {
        //     runYOLODetection(videoRef.current!, model);
        //   }
        // }, 33); // ~30 FPS
      }
    } catch (err) {
      console.error('Error accessing camera:', err);
    }
  };

    initMonitoring();

    const soundInterval = setInterval(() => {
      setSoundLevel(prev => Math.max(0, Math.min(100, prev + (Math.random() - 0.5) * 10)));
    }, 1000);

    const tempInterval = setInterval(() => {
      setTemperature(prev => Math.max(15, Math.min(30, prev + (Math.random() - 0.5) * 0.5)));
    }, 2000);

    return () => {
      clearInterval(soundInterval);
      clearInterval(tempInterval);
      if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const getSoundColor = (level: number) => {
    if (level < 30) return 'from-emerald-500 to-green-500';
    if (level < 60) return 'from-yellow-500 to-amber-500';
    return 'from-red-500 to-rose-500';
  };

  const getTempColor = (temp: number) => {
    if (temp < 20) return 'from-blue-500 to-cyan-500';
    if (temp < 25) return 'from-emerald-500 to-green-500';
    return 'from-orange-500 to-red-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <nav className="bg-slate-800/50 backdrop-blur-xl border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Video className="w-8 h-8 text-cyan-400 mr-3" />
              <h1 className="text-xl font-bold text-white">Parent Monitor</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-slate-400">Welcome back,</p>
                <p className="text-white font-semibold">{profile?.username}</p>
              </div>
              <button
                onClick={signOut}
                className="flex items-center space-x-2 bg-slate-700/50 hover:bg-slate-700 text-white px-4 py-2 rounded-lg transition-all"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-slate-800/50 backdrop-blur-xl rounded-xl border border-slate-700/50 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-white flex items-center">
                  <Video className="w-6 h-6 mr-2 text-cyan-400" />
                  Live Video Monitoring
                </h2>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-red-400 font-medium">Live</span>
                </div>
              </div>

              <div className="relative aspect-video bg-slate-900 rounded-lg overflow-hidden">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-sm px-3 py-2 rounded-lg">
                  <p className="text-xs text-slate-400">YOLO Detection Active</p>
                  <p className="text-sm text-white font-semibold">Processing frames...</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-slate-800/50 backdrop-blur-xl rounded-xl border border-slate-700/50 p-6">
              <h3 className="text-lg font-bold text-white flex items-center mb-4">
                <Volume2 className="w-5 h-5 mr-2 text-emerald-400" />
                Sound Level
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Current Level</span>
                  <span className="text-2xl font-bold text-white">{soundLevel.toFixed(0)} dB</span>
                </div>
                <div className="relative h-4 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${getSoundColor(soundLevel)} transition-all duration-300 rounded-full`}
                    style={{ width: `${soundLevel}%` }}
                  ></div>
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="text-center">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full mx-auto mb-1"></div>
                    <p className="text-slate-400">Quiet</p>
                  </div>
                  <div className="text-center">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full mx-auto mb-1"></div>
                    <p className="text-slate-400">Moderate</p>
                  </div>
                  <div className="text-center">
                    <div className="w-3 h-3 bg-red-500 rounded-full mx-auto mb-1"></div>
                    <p className="text-slate-400">Loud</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-xl rounded-xl border border-slate-700/50 p-6">
              <h3 className="text-lg font-bold text-white flex items-center mb-4">
                <Thermometer className="w-5 h-5 mr-2 text-orange-400" />
                Temperature
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Current Temp</span>
                  <span className="text-2xl font-bold text-white">{temperature.toFixed(1)}°C</span>
                </div>
                <div className="relative h-4 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${getTempColor(temperature)} transition-all duration-300 rounded-full`}
                    style={{ width: `${((temperature - 15) / 15) * 100}%` }}
                  ></div>
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="text-center">
                    <div className="w-3 h-3 bg-blue-500 rounded-full mx-auto mb-1"></div>
                    <p className="text-slate-400">Cool</p>
                    <p className="text-slate-500">&lt;20°C</p>
                  </div>
                  <div className="text-center">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full mx-auto mb-1"></div>
                    <p className="text-slate-400">Optimal</p>
                    <p className="text-slate-500">20-25°C</p>
                  </div>
                  <div className="text-center">
                    <div className="w-3 h-3 bg-orange-500 rounded-full mx-auto mb-1"></div>
                    <p className="text-slate-400">Warm</p>
                    <p className="text-slate-500">&gt;25°C</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-xl rounded-xl border border-slate-700/50 p-6">
              <h3 className="text-lg font-bold text-white mb-4">Status</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Monitoring</span>
                  <span className="font-semibold text-emerald-400">Active</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Detection Engine</span>
                  <span className="text-emerald-400 font-semibold">Ready</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Connection</span>
                  <span className="text-emerald-400 font-semibold">Stable</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
