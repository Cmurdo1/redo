import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts'
import { 
  Brain, 
  TrendingUp, 
  TrendingDown, 
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Activity,
  Target,
  Zap,
  AlertTriangle
} from 'lucide-react'

const AIAnalysis = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('1h')

  const marketSignals = [
    {
      pair: 'BTC/USDT',
      signal: 'BUY',
      confidence: 87.0,
      price: '$43,250',
      change: '+2.3%',
      volume: '$2.1B',
      time: '2 min ago',
      analysis: 'Strong bullish momentum with high volume support'
    },
    {
      pair: 'ETH/USDT',
      signal: 'SELL',
      confidence: 73.0,
      price: '$2,680',
      change: '-1.8%',
      volume: '$1.5B',
      time: '5 min ago',
      analysis: 'Resistance level reached, potential correction incoming'
    },
    {
      pair: 'ADA/USDT',
      signal: 'HOLD',
      confidence: 65.0,
      price: '$0.52',
      change: '+0.5%',
      volume: '$180M',
      time: '8 min ago',
      analysis: 'Consolidation phase, waiting for clear direction'
    },
    {
      pair: 'SOL/USDT',
      signal: 'BUY',
      confidence: 82.5,
      price: '$98.45',
      change: '+4.2%',
      volume: '$890M',
      time: '12 min ago',
      analysis: 'Breakout above key resistance with strong volume'
    },
    {
      pair: 'MATIC/USDT',
      signal: 'SELL',
      confidence: 69.0,
      price: '$0.89',
      change: '-3.1%',
      volume: '$320M',
      time: '15 min ago',
      analysis: 'Bearish divergence detected on RSI'
    }
  ]

  const marketTrends = [
    { time: '00:00', sentiment: 65, volatility: 45, volume: 80 },
    { time: '04:00', sentiment: 72, volatility: 52, volume: 75 },
    { time: '08:00', sentiment: 68, volatility: 48, volume: 85 },
    { time: '12:00', sentiment: 78, volatility: 55, volume: 90 },
    { time: '16:00', sentiment: 82, volatility: 42, volume: 88 },
    { time: '20:00', sentiment: 75, volatility: 38, volume: 92 },
    { time: '24:00', sentiment: 85, volatility: 35, volume: 95 },
  ]

  const confidenceData = [
    { signal: 'BUY', count: 12, avgConfidence: 84.2 },
    { signal: 'SELL', count: 8, avgConfidence: 76.8 },
    { signal: 'HOLD', count: 5, avgConfidence: 68.5 },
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

  const getConfidenceColor = (confidence) => {
    if (confidence >= 80) return 'text-green-400'
    if (confidence >= 70) return 'text-yellow-400'
    return 'text-red-400'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white">AI Analysis</h1>
          <p className="text-slate-400">Real-time market analysis and trading signals</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-slate-300">AI Engine Active</span>
        </div>
      </div>

      {/* AI Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-300">Active Signals</CardTitle>
            <Brain className="h-4 w-4 text-cyan-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{marketSignals.length}</div>
            <p className="text-xs text-slate-400">
              Updated 2 min ago
            </p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-300">Avg Confidence</CardTitle>
            <Target className="h-4 w-4 text-purple-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-400">
              {(marketSignals.reduce((sum, signal) => sum + signal.confidence, 0) / marketSignals.length).toFixed(1)}%
            </div>
            <p className="text-xs text-slate-400">
              Across all signals
            </p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-300">Market Sentiment</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-400">Bullish</div>
            <p className="text-xs text-slate-400">
              85% positive sentiment
            </p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-300">Volatility Index</CardTitle>
            <Activity className="h-4 w-4 text-orange-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-400">35</div>
            <p className="text-xs text-slate-400">
              Low volatility
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="signals" className="space-y-6">
        <TabsList className="bg-slate-800/50 border border-slate-700">
          <TabsTrigger value="signals" className="data-[state=active]:bg-slate-700">Trading Signals</TabsTrigger>
          <TabsTrigger value="trends" className="data-[state=active]:bg-slate-700">Market Trends</TabsTrigger>
          <TabsTrigger value="analysis" className="data-[state=active]:bg-slate-700">Deep Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="signals" className="space-y-6">
          <div className="grid grid-cols-1 gap-4">
            {marketSignals.map((signal, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Badge className={`${getSignalColor(signal.signal)} border px-3 py-1`}>
                        {getSignalIcon(signal.signal)}
                        {signal.signal}
                      </Badge>
                      <div>
                        <h3 className="text-lg font-semibold text-white">{signal.pair}</h3>
                        <p className="text-sm text-slate-400">{signal.analysis}</p>
                      </div>
                    </div>
                    <div className="text-right space-y-1">
                      <div className="flex items-center gap-4">
                        <div>
                          <p className="text-sm text-slate-400">Price</p>
                          <p className="text-lg font-semibold text-white">{signal.price}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-400">Change</p>
                          <p className={`text-lg font-semibold ${signal.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                            {signal.change}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-400">Confidence</p>
                          <p className={`text-lg font-semibold ${getConfidenceColor(signal.confidence)}`}>
                            {signal.confidence}%
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-400">Volume</p>
                          <p className="text-lg font-semibold text-white">{signal.volume}</p>
                        </div>
                      </div>
                      <p className="text-xs text-slate-500">{signal.time}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Market Sentiment Trend</CardTitle>
                <CardDescription className="text-slate-400">24-hour sentiment analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={marketTrends}>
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
                      dataKey="sentiment" 
                      stroke="#10B981" 
                      strokeWidth={2}
                      dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Signal Distribution</CardTitle>
                <CardDescription className="text-slate-400">Signal types and confidence levels</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={confidenceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="signal" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1F2937', 
                        border: '1px solid #374151',
                        borderRadius: '8px',
                        color: '#F9FAFB'
                      }} 
                    />
                    <Bar dataKey="avgConfidence" fill="#06B6D4" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analysis" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-400" />
                  Market Opportunities
                </CardTitle>
                <CardDescription className="text-slate-400">AI-identified trading opportunities</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    <span className="font-semibold text-green-400">High Probability Setup</span>
                  </div>
                  <p className="text-sm text-slate-300">
                    BTC showing strong bullish momentum with volume confirmation. 
                    Target: $45,000 | Stop: $42,500
                  </p>
                </div>
                
                <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Activity className="w-4 h-4 text-blue-400" />
                    <span className="font-semibold text-blue-400">Arbitrage Opportunity</span>
                  </div>
                  <p className="text-sm text-slate-300">
                    Price discrepancy detected between exchanges for ETH/USDT. 
                    Potential profit: 0.3%
                  </p>
                </div>
                
                <div className="p-4 bg-purple-500/10 border border-purple-500/30 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="w-4 h-4 text-purple-400" />
                    <span className="font-semibold text-purple-400">Grid Trading Setup</span>
                  </div>
                  <p className="text-sm text-slate-300">
                    ADA/USDT in consolidation range. Grid strategy recommended 
                    between $0.48 - $0.56
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-400" />
                  Risk Alerts
                </CardTitle>
                <CardDescription className="text-slate-400">Market risks and warnings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-4 h-4 text-yellow-400" />
                    <span className="font-semibold text-yellow-400">Medium Risk</span>
                  </div>
                  <p className="text-sm text-slate-300">
                    High correlation detected between major altcoins. 
                    Diversification recommended.
                  </p>
                </div>
                
                <div className="p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingDown className="w-4 h-4 text-orange-400" />
                    <span className="font-semibold text-orange-400">Volatility Warning</span>
                  </div>
                  <p className="text-sm text-slate-300">
                    Increased volatility expected around market close. 
                    Consider tighter stop losses.
                  </p>
                </div>
                
                <div className="p-4 bg-slate-500/10 border border-slate-500/30 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Activity className="w-4 h-4 text-slate-400" />
                    <span className="font-semibold text-slate-400">Low Volume Alert</span>
                  </div>
                  <p className="text-sm text-slate-300">
                    Several pairs showing low volume. 
                    Avoid large position sizes during low liquidity.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default AIAnalysis

