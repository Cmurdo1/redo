import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts'
import { 
  TrendingUp, 
  TrendingDown, 
  Bot, 
  Activity, 
  DollarSign, 
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Eye
} from 'lucide-react'

const Dashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Mock data for charts
  const performanceData = [
    { time: '00:00', value: 100 },
    { time: '04:00', value: 150 },
    { time: '08:00', value: 200 },
    { time: '12:00', value: 350 },
    { time: '16:00', value: 400 },
    { time: '20:00', value: 500 },
    { time: '24:00', value: 700 },
  ]

  const volumeData = [
    { time: '00:00', volume: 1200 },
    { time: '04:00', volume: 1400 },
    { time: '08:00', volume: 1800 },
    { time: '12:00', volume: 2100 },
    { time: '16:00', volume: 1900 },
    { time: '20:00', volume: 2400 },
    { time: '24:00', volume: 2800 },
  ]

  const tradingBots = [
    { name: 'Scalper-BTC', pair: 'BTC/USDT', profit: 245.32, trades: 28, status: 'active' },
    { name: 'Swing-ETH', pair: 'ETH/USDT', profit: 189.45, trades: 12, status: 'active' },
    { name: 'Arb-Multi', pair: 'Multiple', profit: -23.12, trades: 5, status: 'warning' },
    { name: 'Grid-ADA', pair: 'ADA/USDT', profit: 67.89, trades: 15, status: 'active' },
  ]

  const aiSignals = [
    { pair: 'BTC/USDT', signal: 'BUY', confidence: 87.0, price: '$43,250', time: '2 min ago' },
    { pair: 'ETH/USDT', signal: 'SELL', confidence: 73.0, price: '$2,680', time: '5 min ago' },
    { pair: 'ADA/USDT', signal: 'HOLD', confidence: 65.0, price: '$0.52', time: '8 min ago' },
  ]

  const getSignalIcon = (signal) => {
    switch (signal) {
      case 'BUY': return <ArrowUpRight className="w-4 h-4" />
      case 'SELL': return <ArrowDownRight className="w-4 h-4" />
      case 'HOLD': return <Minus className="w-4 h-4" />
      default: return null
    }
  }

  const getSignalColor = (signal) => {
    switch (signal) {
      case 'BUY': return 'bg-green-500/20 text-green-400 border-green-500/30'
      case 'SELL': return 'bg-red-500/20 text-red-400 border-red-500/30'
      case 'HOLD': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/30'
    }
  }

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-300">Total P&L</CardTitle>
            <DollarSign className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-400">$2847.32</div>
            <p className="text-xs text-slate-400">
              +12.3% from last week
            </p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-300">Active Bots</CardTitle>
            <Bot className="h-4 w-4 text-cyan-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">12</div>
            <p className="text-xs text-slate-400">
              All systems operational
            </p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-300">Total Trades</CardTitle>
            <Activity className="h-4 w-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">156</div>
            <p className="text-xs text-slate-400">
              +23 today
            </p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-300">Win Rate</CardTitle>
            <Target className="h-4 w-4 text-purple-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-400">73.2%</div>
            <p className="text-xs text-slate-400">
              +5.1% this month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white">Performance Overview</CardTitle>
            <CardDescription className="text-slate-400">24-hour P&L trend</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="time" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px',
                    color: '#F9FAFB'
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#06B6D4" 
                  strokeWidth={2}
                  dot={{ fill: '#06B6D4', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white">Trading Volume</CardTitle>
            <CardDescription className="text-slate-400">24-hour volume distribution</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={volumeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="time" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px',
                    color: '#F9FAFB'
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="volume" 
                  stroke="#10B981" 
                  fill="url(#colorVolume)" 
                />
                <defs>
                  <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Trading Bots and AI Signals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Bot className="w-5 h-5" />
              Active Trading Bots
            </CardTitle>
            <CardDescription className="text-slate-400">Current bot performance</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {tradingBots.map((bot, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg border border-slate-600/50">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${
                    bot.status === 'active' ? 'bg-green-500' : 
                    bot.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                  }`} />
                  <div>
                    <p className="font-medium text-white">{bot.name}</p>
                    <p className="text-sm text-slate-400">{bot.pair}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${bot.profit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    ${bot.profit.toFixed(2)}
                  </p>
                  <p className="text-sm text-slate-400">{bot.trades} trades</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Activity className="w-5 h-5" />
              AI Trading Signals
            </CardTitle>
            <CardDescription className="text-slate-400">Latest market analysis</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {aiSignals.map((signal, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg border border-slate-600/50">
                <div className="flex items-center gap-3">
                  <Badge className={`${getSignalColor(signal.signal)} border`}>
                    {getSignalIcon(signal.signal)}
                    {signal.signal}
                  </Badge>
                  <div>
                    <p className="font-medium text-white">{signal.pair}</p>
                    <p className="text-sm text-slate-400">{signal.confidence}%</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-white">{signal.price}</p>
                  <p className="text-sm text-slate-400">{signal.time}</p>
                </div>
              </div>
            ))}
            <Button 
              variant="outline" 
              className="w-full border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white"
            >
              <Eye className="w-4 h-4 mr-2" />
              View All Signals
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard

