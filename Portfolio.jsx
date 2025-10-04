import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts'
import { 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Minus,
  Eye,
  EyeOff,
  RefreshCw
} from 'lucide-react'

const Portfolio = () => {
  const [showBalances, setShowBalances] = useState(true)

  const portfolioData = [
    { name: 'BTC', value: 45.2, color: '#F7931A', amount: 0.0234, price: 43250, change: 2.3 },
    { name: 'ETH', value: 28.7, color: '#627EEA', amount: 4.567, price: 2680, change: -1.8 },
    { name: 'ADA', value: 12.1, color: '#0033AD', amount: 1250.0, price: 0.52, change: 0.5 },
    { name: 'SOL', value: 8.9, color: '#9945FF', amount: 12.34, price: 98.45, change: 4.2 },
    { name: 'USDT', value: 5.1, color: '#26A17B', amount: 2500.0, price: 1.00, change: 0.0 },
  ]

  const performanceHistory = [
    { date: '2025-09-12', value: 48500 },
    { date: '2025-09-13', value: 49200 },
    { date: '2025-09-14', value: 47800 },
    { date: '2025-09-15', value: 51200 },
    { date: '2025-09-16', value: 52100 },
    { date: '2025-09-17', value: 50800 },
    { date: '2025-09-18', value: 53400 },
    { date: '2025-09-19', value: 54750 },
  ]

  const transactions = [
    { type: 'buy', asset: 'BTC', amount: 0.0045, price: 42800, total: 192.60, time: '2 hours ago' },
    { type: 'sell', asset: 'ETH', amount: 0.5, price: 2720, total: 1360.00, time: '5 hours ago' },
    { type: 'buy', asset: 'SOL', amount: 2.1, price: 94.20, total: 197.82, time: '1 day ago' },
    { type: 'sell', asset: 'ADA', amount: 500, price: 0.51, total: 255.00, time: '2 days ago' },
  ]

  const totalValue = portfolioData.reduce((sum, asset) => sum + (asset.amount * asset.price), 0)
  const totalChange = portfolioData.reduce((sum, asset) => sum + (asset.amount * asset.price * asset.change / 100), 0)
  const totalChangePercent = (totalChange / totalValue) * 100

  const formatCurrency = (value) => {
    return showBalances ? `$${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '****'
  }

  const formatAmount = (amount, decimals = 4) => {
    return showBalances ? amount.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : '****'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white">Portfolio</h1>
          <p className="text-slate-400">Manage your crypto assets and track performance</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowBalances(!showBalances)}
            className="border-slate-600 text-slate-300 hover:bg-slate-700"
          >
            {showBalances ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
            {showBalances ? 'Hide' : 'Show'} Balances
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="border-slate-600 text-slate-300 hover:bg-slate-700"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Portfolio Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-300">Total Value</CardTitle>
            <Wallet className="h-4 w-4 text-cyan-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{formatCurrency(totalValue)}</div>
            <p className={`text-xs flex items-center gap-1 ${totalChangePercent >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {totalChangePercent >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {showBalances ? `${totalChangePercent >= 0 ? '+' : ''}${totalChangePercent.toFixed(2)}%` : '****'}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-300">24h Change</CardTitle>
            <DollarSign className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${totalChange >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {showBalances ? `${totalChange >= 0 ? '+' : ''}${formatCurrency(Math.abs(totalChange))}` : '****'}
            </div>
            <p className="text-xs text-slate-400">
              Portfolio change
            </p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-300">Assets</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{portfolioData.length}</div>
            <p className="text-xs text-slate-400">
              Different cryptocurrencies
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="bg-slate-800/50 border border-slate-700">
          <TabsTrigger value="overview" className="data-[state=active]:bg-slate-700">Overview</TabsTrigger>
          <TabsTrigger value="assets" className="data-[state=active]:bg-slate-700">Assets</TabsTrigger>
          <TabsTrigger value="history" className="data-[state=active]:bg-slate-700">History</TabsTrigger>
          <TabsTrigger value="transactions" className="data-[state=active]:bg-slate-700">Transactions</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Asset Allocation</CardTitle>
                <CardDescription className="text-slate-400">Portfolio distribution by value</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={portfolioData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {portfolioData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value) => [`${value.toFixed(1)}%`, 'Allocation']}
                      contentStyle={{ 
                        backgroundColor: '#1F2937', 
                        border: '1px solid #374151',
                        borderRadius: '8px',
                        color: '#F9FAFB'
                      }} 
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {portfolioData.map((asset, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: asset.color }}
                      />
                      <span className="text-sm text-slate-300">{asset.name}</span>
                      <span className="text-sm text-slate-400">{asset.value.toFixed(1)}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Portfolio Performance</CardTitle>
                <CardDescription className="text-slate-400">7-day value trend</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={performanceHistory}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis 
                      dataKey="date" 
                      stroke="#9CA3AF"
                      tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      formatter={(value) => [formatCurrency(value), 'Portfolio Value']}
                      labelFormatter={(value) => new Date(value).toLocaleDateString()}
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
          </div>
        </TabsContent>

        <TabsContent value="assets" className="space-y-6">
          <div className="grid grid-cols-1 gap-4">
            {portfolioData.map((asset, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div 
                        className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold"
                        style={{ backgroundColor: asset.color }}
                      >
                        {asset.name}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">{asset.name}</h3>
                        <p className="text-sm text-slate-400">
                          {formatAmount(asset.amount, asset.name === 'BTC' ? 8 : 4)} {asset.name}
                        </p>
                      </div>
                    </div>
                    <div className="text-right space-y-1">
                      <div className="flex items-center gap-6">
                        <div>
                          <p className="text-sm text-slate-400">Price</p>
                          <p className="text-lg font-semibold text-white">{formatCurrency(asset.price)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-400">Value</p>
                          <p className="text-lg font-semibold text-white">
                            {formatCurrency(asset.amount * asset.price)}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-400">24h Change</p>
                          <p className={`text-lg font-semibold flex items-center gap-1 ${asset.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                            {asset.change >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                            {showBalances ? `${asset.change >= 0 ? '+' : ''}${asset.change.toFixed(1)}%` : '****'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button size="sm" variant="outline" className="border-green-600 text-green-400 hover:bg-green-500/10">
                      <Plus className="w-4 h-4 mr-2" />
                      Buy
                    </Button>
                    <Button size="sm" variant="outline" className="border-red-600 text-red-400 hover:bg-red-500/10">
                      <Minus className="w-4 h-4 mr-2" />
                      Sell
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white">Portfolio Performance History</CardTitle>
              <CardDescription className="text-slate-400">Detailed performance metrics over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={performanceHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis 
                    dataKey="date" 
                    stroke="#9CA3AF"
                    tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip 
                    formatter={(value) => [formatCurrency(value), 'Portfolio Value']}
                    labelFormatter={(value) => new Date(value).toLocaleDateString()}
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
                    strokeWidth={3}
                    dot={{ fill: '#06B6D4', strokeWidth: 2, r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-6">
          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white">Recent Transactions</CardTitle>
              <CardDescription className="text-slate-400">Your trading history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transactions.map((tx, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg border border-slate-600/50">
                    <div className="flex items-center gap-4">
                      <Badge className={`${tx.type === 'buy' ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-red-500/20 text-red-400 border-red-500/30'} border`}>
                        {tx.type === 'buy' ? <Plus className="w-3 h-3 mr-1" /> : <Minus className="w-3 h-3 mr-1" />}
                        {tx.type.toUpperCase()}
                      </Badge>
                      <div>
                        <p className="font-medium text-white">
                          {formatAmount(tx.amount, 4)} {tx.asset}
                        </p>
                        <p className="text-sm text-slate-400">
                          @ {formatCurrency(tx.price)}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-white">
                        {formatCurrency(tx.total)}
                      </p>
                      <p className="text-sm text-slate-400">{tx.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default Portfolio

