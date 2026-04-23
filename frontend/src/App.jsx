import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Brain, Activity, Zap, Wifi, Play, Pause, Settings, Heart, Target, Cpu } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'
import axios from 'axios'

const API_URL = 'http://localhost:8002'

function App() {
  const [signalData, setSignalData] = useState([])
  const [isRecording, setIsRecording] = useState(false)
  const [brainState, setBrainState] = useState('idle')
  const [commands, setCommands] = useState([])
  const [deviceStatus, setDeviceStatus] = useState('connected')

  useEffect(() => {
    fetchSignalData()
    fetchCommands()
    const interval = setInterval(fetchSignalData, 1000)
    return () => clearInterval(interval)
  }, [])

  const fetchSignalData = async () => {
    try {
      const response = await axios.get(`${API_URL}/signals`)
      setSignalData(response.data)
    } catch (error) {
      console.error('Failed to fetch signals:', error)
    }
  }

  const fetchCommands = async () => {
    try {
      const response = await axios.get(`${API_URL}/commands`)
      setCommands(response.data)
    } catch (error) {
      console.error('Failed to fetch commands:', error)
    }
  }

  const toggleRecording = async () => {
    try {
      const response = await axios.post(`${API_URL}/record`, { action: isRecording ? 'stop' : 'start' })
      setIsRecording(!isRecording)
      setBrainState(response.data.state)
    } catch (error) {
      console.error('Recording toggle failed:', error)
    }
  }

  const executeCommand = async (commandId) => {
    try {
      await axios.post(`${API_URL}/execute`, { command_id: commandId })
    } catch (error) {
      console.error('Command execution failed:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#0d1117] to-[#0a0a0f]">
      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="border-b border-purple-500/20 bg-[#0a0a0f]/80 backdrop-blur-xl"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Brain className="w-8 h-8 text-purple-400" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              NeuroLink
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${deviceStatus === 'connected' ? 'bg-green-500/10 border border-green-500/20' : 'bg-red-500/10 border border-red-500/20'}`}>
              <Wifi className={`w-4 h-4 ${deviceStatus === 'connected' ? 'text-green-400' : 'text-red-400'}`} />
              <span className={deviceStatus === 'connected' ? 'text-green-400' : 'text-red-400'}>{deviceStatus}</span>
            </div>
            <Settings className="w-6 h-6 text-gray-400 cursor-pointer hover:text-white transition-colors" />
          </div>
        </div>
      </motion.header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12"
        >
          <div className="bg-gradient-to-br from-purple-500/10 to-purple-500/5 border border-purple-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Activity className="w-5 h-5 text-purple-400" />
              <span className="text-gray-400 text-sm">Signal Quality</span>
            </div>
            <p className="text-3xl font-bold text-purple-400">94.2%</p>
          </div>
          <div className="bg-gradient-to-br from-pink-500/10 to-pink-500/5 border border-pink-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Zap className="w-5 h-5 text-pink-400" />
              <span className="text-gray-400 text-sm">Commands/min</span>
            </div>
            <p className="text-3xl font-bold text-pink-400">23</p>
          </div>
          <div className="bg-gradient-to-br from-violet-500/10 to-violet-500/5 border border-violet-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Target className="w-5 h-5 text-violet-400" />
              <span className="text-gray-400 text-sm">Accuracy</span>
            </div>
            <p className="text-3xl font-bold text-violet-400">89.7%</p>
          </div>
          <div className="bg-gradient-to-br from-fuchsia-500/10 to-fuchsia-500/5 border border-fuchsia-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Cpu className="w-5 h-5 text-fuchsia-400" />
              <span className="text-gray-400 text-sm">Latency</span>
            </div>
            <p className="text-3xl font-bold text-fuchsia-400">12ms</p>
          </div>
        </motion.div>

        {/* Signal Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-purple-500/20 rounded-2xl p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-purple-400">Neural Signal Stream</h2>
            <button
              onClick={toggleRecording}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                isRecording
                  ? 'bg-red-500/20 border border-red-500/40 text-red-400'
                  : 'bg-purple-500/20 border border-purple-500/40 text-purple-400'
              }`}
            >
              {isRecording ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              {isRecording ? 'Stop Recording' : 'Start Recording'}
            </button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={signalData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1a2e" />
              <XAxis dataKey="time" stroke="#4a5568" />
              <YAxis stroke="#4a5568" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0a0a0f', border: '1px solid #a855f7' }}
                itemStyle={{ color: '#e0e0e0' }}
              />
              <Area type="monotone" dataKey="alpha" stroke="#a855f7" fill="#a855f7" fillOpacity={0.3} name="Alpha Waves" />
              <Area type="monotone" dataKey="beta" stroke="#ec4899" fill="#ec4899" fillOpacity={0.3} name="Beta Waves" />
              <Area type="monotone" dataKey="gamma" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} name="Gamma Waves" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Brain State & Commands */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-purple-500/20 rounded-2xl p-8"
          >
            <h2 className="text-xl font-semibold mb-6 text-purple-400">Current Brain State</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between bg-[#0a0a0f]/50 rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <Brain className="w-5 h-5 text-purple-400" />
                  <span className="text-gray-400">Focus Level</span>
                </div>
                <span className="text-2xl font-bold text-purple-400">{brainState === 'focused' ? 'High' : 'Normal'}</span>
              </div>
              <div className="flex items-center justify-between bg-[#0a0a0f]/50 rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <Heart className="w-5 h-5 text-pink-400" />
                  <span className="text-gray-400">Stress Level</span>
                </div>
                <span className="text-2xl font-bold text-pink-400">Low</span>
              </div>
              <div className="flex items-center justify-between bg-[#0a0a0f]/50 rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <Activity className="w-5 h-5 text-violet-400" />
                  <span className="text-gray-400">Mental Fatigue</span>
                </div>
                <span className="text-2xl font-bold text-violet-400">12%</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-purple-500/20 rounded-2xl p-8"
          >
            <h2 className="text-xl font-semibold mb-6 text-purple-400">Voice Commands</h2>
            <div className="space-y-3">
              {commands.map((cmd) => (
                <motion.button
                  key={cmd.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => executeCommand(cmd.id)}
                  className="w-full flex items-center justify-between bg-[#0a0a0f]/50 border border-purple-500/20 rounded-lg p-4 hover:border-purple-500/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Zap className="w-5 h-5 text-purple-400" />
                    <span className="font-semibold">{cmd.name}</span>
                  </div>
                  <span className="text-sm text-gray-400">{cmd.pattern}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Accessibility Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-purple-500/20 rounded-2xl p-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-purple-400">Accessibility Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#0a0a0f]/50 rounded-lg p-6">
              <Brain className="w-8 h-8 text-purple-400 mb-4" />
              <h3 className="font-semibold mb-2">Thought Control</h3>
              <p className="text-gray-400 text-sm">Control devices using specific thought patterns and mental imagery</p>
            </div>
            <div className="bg-[#0a0a0f]/50 rounded-lg p-6">
              <Activity className="w-8 h-8 text-pink-400 mb-4" />
              <h3 className="font-semibold mb-2">Gesture Mapping</h3>
              <p className="text-gray-400 text-sm">Map neural patterns to virtual gestures for hands-free interaction</p>
            </div>
            <div className="bg-[#0a0a0f]/50 rounded-lg p-6">
              <Zap className="w-8 h-8 text-violet-400 mb-4" />
              <h3 className="font-semibold mb-2">Predictive Text</h3>
              <p className="text-gray-400 text-sm">AI-powered text prediction based on neural intent patterns</p>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  )
}

export default App
