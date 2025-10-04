import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Bot, 
  Play, 
  Pause, 
  Square, 
  Settings, 
  Plus,
  TrendingUp,
  TrendingDown,
  Activity,
  DollarSign
} from 'lucide-react'

const BotManager = () => {
  const [bots, setBots] = useState([
    {
      id: 1,
      name: 'Scalper-BTC',
      strategy: 'Scalping',
      pair: 'BTC/USDT',
      status: 'running',
      profit: 245.32,
      trades: 28,
      winRate: 78.5,
      lastTrade: '2 min ago'
    },
    {
      id: 2,
      name: 'Swing-ETH',
      strategy: 'Swing Trading',
      pair: 'ETH/USDT',
      status: 'running',
      profit: 189.45,
      trades: 12,
      winRate: 83.3,
      lastTrade: '15 min ago'
    },
    {
      id: 3,
      name: 'Arb-Multi',
      strategy: 'Arbitrage',
      pair: 'Multiple',
      status: 'paused',
      profit: -23.12,
      trades: 5,
      winRate: 40.0,
      lastTrade: '1 hour ago'
    },
    {
      id: 4,
      name: 'Grid-ADA',
      strategy: 'Grid Trading',
      pair: 'ADA/USDT',
      status: 'running',
      profit: 67.89,
      trades: 15,
      winRate: 66.7,
      lastTrade: '5 min ago'
    }
  ])

  const [showCreateBot, setShowCreateBot] = useState(false)
  const [newBot, setNewBot] = useState({
    name: '',
    strategy: '',
    pair: '',
    capital: ''
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'running': return 'bg-green-500/20 text-green-400 border-green-500/30'
      case 'paused': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
      case 'stopped': return 'bg-red-500/20 text-red-400 border-red-500/30'
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/30'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'running': return <Play className="w-3 h-3" />
      case 'paused': return <Pause className="w-3 h-3" />
      case 'stopped': return <Square className="w-3 h-3" />
      default: return null
    }
  }

  const handleBotAction = (botId, action) => {
    setBots(bots.map(bot => 
      bot.id === botId 
        ? { ...bot, status: action }
        : bot
    ))
  }

  const handleCreateBot = () => {
    if (newBot.name && newBot.strategy && newBot.pair && newBot.capital) {
      const bot = {
        id: Date.now(),
        name: newBot.name,
        strategy: newBot.strategy,
        pair: newBot.pair,
        status: 'stopped',
        profit: 0,
        trades: 0,
        winRate: 0,
        lastTrade: 'Never'
      }
      setBots([...bots, bot])
      setNewBot({ name: '', strategy: '', pair: '', capital: '' })
      setShowCreateBot(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white">Bot Manager</h1>
          <p className="text-slate-400">Manage your trading bots and strategies</p>
        </div>
        <Button 
          onClick={() => setShowCreateBot(true)}
          className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Bot
        </Button>
      </div>

      {/* Bot Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-300">Total Bots</CardTitle>
            <Bot className="h-4 w-4 text-cyan-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{bots.length}</div>
            <p className="text-xs text-slate-400">
              {bots.filter(bot => bot.status === 'running').length} running
            </p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-300">Total Profit</CardTitle>
            <DollarSign className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-400">
              ${bots.reduce((sum, bot) => sum + bot.profit, 0).toFixed(2)}
            </div>
            <p className="text-xs text-slate-400">
              Across all bots
            </p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-300">Total Trades</CardTitle>
            <Activity className="h-4 w-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">
              {bots.reduce((sum, bot) => sum + bot.trades, 0)}
            </div>
            <p className="text-xs text-slate-400">
              All time
            </p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-300">Avg Win Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-400">
              {(bots.reduce((sum, bot) => sum + bot.winRate, 0) / bots.length).toFixed(1)}%
            </div>
            <p className="text-xs text-slate-400">
              Across all bots
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Bot List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {bots.map((bot) => (
          <Card key={bot.id} className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-white">{bot.name}</CardTitle>
                    <CardDescription className="text-slate-400">{bot.strategy} • {bot.pair}</CardDescription>
                  </div>
                </div>
                <Badge className={`${getStatusColor(bot.status)} border`}>
                  {getStatusIcon(bot.status)}
                  {bot.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-400">Profit/Loss</p>
                  <p className={`text-lg font-semibold ${bot.profit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    ${bot.profit.toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Win Rate</p>
                  <p className="text-lg font-semibold text-white">{bot.winRate}%</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Total Trades</p>
                  <p className="text-lg font-semibold text-white">{bot.trades}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Last Trade</p>
                  <p className="text-lg font-semibold text-white">{bot.lastTrade}</p>
                </div>
              </div>
              
              <div className="flex gap-2">
                {bot.status === 'running' ? (
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => handleBotAction(bot.id, 'paused')}
                    className="border-yellow-600 text-yellow-400 hover:bg-yellow-500/10"
                  >
                    <Pause className="w-4 h-4 mr-2" />
                    Pause
                  </Button>
                ) : (
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => handleBotAction(bot.id, 'running')}
                    className="border-green-600 text-green-400 hover:bg-green-500/10"
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Start
                  </Button>
                )}
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => handleBotAction(bot.id, 'stopped')}
                  className="border-red-600 text-red-400 hover:bg-red-500/10"
                >
                  <Square className="w-4 h-4 mr-2" />
                  Stop
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  className="border-slate-600 text-slate-300 hover:bg-slate-700"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Config
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Create Bot Modal */}
      {showCreateBot && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Create New Bot</CardTitle>
              <CardDescription className="text-slate-400">
                Configure your new trading bot
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="botName" className="text-slate-200">Bot Name</Label>
                <Input
                  id="botName"
                  value={newBot.name}
                  onChange={(e) => setNewBot({...newBot, name: e.target.value})}
                  placeholder="e.g., My-BTC-Bot"
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="strategy" className="text-slate-200">Strategy</Label>
                <Select value={newBot.strategy} onValueChange={(value) => setNewBot({...newBot, strategy: value})}>
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue placeholder="Select strategy" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    <SelectItem value="scalping">Scalping</SelectItem>
                    <SelectItem value="swing">Swing Trading</SelectItem>
                    <SelectItem value="grid">Grid Trading</SelectItem>
                    <SelectItem value="arbitrage">Arbitrage</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="pair" className="text-slate-200">Trading Pair</Label>
                <Select value={newBot.pair} onValueChange={(value) => setNewBot({...newBot, pair: value})}>
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue placeholder="Select pair" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    <SelectItem value="BTC/USDT">BTC/USDT</SelectItem>
                    <SelectItem value="ETH/USDT">ETH/USDT</SelectItem>
                    <SelectItem value="ADA/USDT">ADA/USDT</SelectItem>
                    <SelectItem value="SOL/USDT">SOL/USDT</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="capital" className="text-slate-200">Initial Capital (USDT)</Label>
                <Input
                  id="capital"
                  type="number"
                  value={newBot.capital}
                  onChange={(e) => setNewBot({...newBot, capital: e.target.value})}
                  placeholder="1000"
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
              
              <div className="flex gap-2 pt-4">
                <Button 
                  onClick={handleCreateBot}
                  className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
                >
                  Create Bot
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setShowCreateBot(false)}
                  className="border-slate-600 text-slate-300 hover:bg-slate-700"
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

export default BotManager

