"use client"

import { useState, useRef } from "react"
import { SectionWrapper } from "@/components/ui/SectionWrapper"
import { StatCard } from "@/components/ui/StatCard"
import { RevenueChart } from "@/components/charts/RevenueChart"
import { SegmentPieChart } from "@/components/charts/SegmentPieChart"
import { CompetitorBarChart } from "@/components/charts/CompetitorBarChart"
import { 
  Banknote, TrendingUp, TrendingDown, Cpu, Factory, Database, 
  LineChart, Building2, AlertTriangle, ShieldCheck, Zap,
  LayoutDashboard, BarChart3, Globe, PieChart,
  Camera, Check, Bell, User, Menu, X, ChevronRight
} from "lucide-react"
import { cn } from "@/lib/utils"
import { domToBlob } from "modern-screenshot"

// --- View Components ---

const OverviewView = () => (
  <div className="animate-in fade-in duration-500">
    {/* Hero Section Style for Overview */}
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 p-8 md:p-12 mb-10 text-white shadow-2xl">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-10" />
      <div className="relative z-10 max-w-3xl">
        <div className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-blue-300 bg-blue-500/20 rounded-full border border-blue-500/30 backdrop-blur-md">
          2025 全方位深度解析
        </div>
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 leading-tight">
          阳光电源：光储双核的 <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">全球化跨越</span>
        </h2>
        <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-medium">
          单年营收突破800亿，净利润跨越130亿。储能业务首次超越光伏逆变器，正式成为核心增长引擎。
        </p>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
      <StatCard 
        title="营业总收入" 
        value="891.84 亿" 
        trend="+14.55%" 
        isPositive={true}
        icon={<Banknote className="w-5 h-5" />} 
      />
      <StatCard 
        title="归母净利润" 
        value="134.61 亿" 
        trend="+21.97%" 
        isPositive={true}
        icon={<TrendingUp className="w-5 h-5" />} 
      />
      <StatCard 
        title="经营现金流净额" 
        value="169.18 亿" 
        trend="+40.18%" 
        isPositive={true}
        icon={<Database className="w-5 h-5" />} 
      />
      <StatCard 
        title="综合毛利率" 
        value="31.83%" 
        trend="+1.89 pct" 
        isPositive={true}
        icon={<LineChart className="w-5 h-5" />} 
      />
    </div>

    <div className="bg-card p-6 md:p-8 rounded-2xl shadow-sm border border-border">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-bold">营收与利润趋势 (2024-2026E)</h3>
          <p className="text-sm text-muted-foreground mt-1">单位：亿人民币</p>
        </div>
        <div className="p-2 bg-primary/5 rounded-lg text-primary">
          <BarChart3 className="w-5 h-5" />
        </div>
      </div>
      <RevenueChart />
      <p className="text-sm text-muted-foreground mt-6 text-center italic border-t border-border pt-4">
        * 利润增速显著高于营收增速，传递出强烈的基本面信号。
      </p>
    </div>
  </div>
)

const SegmentsView = () => (
  <div className="animate-in fade-in duration-500">
    <div className="mb-10">
      <h2 className="text-3xl font-bold tracking-tight mb-2">储能登顶：业务矩阵的跨越式转换</h2>
      <p className="text-lg text-muted-foreground">储能系统以极爆的姿态取代传统光伏逆变器，确立第一大收入支柱地位。</p>
    </div>

    <div className="grid lg:grid-cols-2 gap-10 items-center mb-10">
      <div className="bg-card p-8 rounded-2xl border border-border shadow-sm">
        <div className="flex items-center justify-between mb-8">
           <h3 className="text-xl font-bold">各业务板块营收占比</h3>
           <PieChart className="w-5 h-5 text-muted-foreground" />
        </div>
        <SegmentPieChart />
      </div>
      <div className="space-y-6">
        <div className="bg-card p-6 rounded-2xl border border-border shadow-sm relative overflow-hidden transition-all hover:shadow-md">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-100 rounded-bl-full -z-10 opacity-50" />
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-100 text-blue-700 rounded-lg">
              <Database className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold">储能系统：增长火车头</h3>
          </div>
          <div className="flex items-baseline gap-2 mb-2">
            <p className="text-3xl font-bold text-blue-600">372.87 亿元</p>
            <span className="text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">+49.36%</span>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">
            海外收入占比首破 60%，整体毛利率维持在 36.49% 的极高水平。在构网型储能 (Grid-forming) 技术上取得垄断优势。
          </p>
        </div>

        <div className="bg-card p-6 rounded-2xl border border-border shadow-sm relative overflow-hidden transition-all hover:shadow-md">
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-100 rounded-bl-full -z-10 opacity-50" />
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-amber-100 text-amber-700 rounded-lg">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold">光伏逆变器：王者定力</h3>
          </div>
          <div className="flex items-baseline gap-2 mb-2">
            <p className="text-3xl font-bold text-amber-600">311.36 亿元</p>
            <span className="text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">+6.90%</span>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">
            在出货量微降与持续阴跌环境下，毛利率逆市大幅攀升 3.76pct 达 34.66%。极致的品牌可融资性与超大功率机型迭代引领。
          </p>
        </div>
      </div>
    </div>
  </div>
)

const AnalysisView = () => (
  <div className="animate-in fade-in duration-500">
    <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 mb-10 relative overflow-hidden shadow-xl">
      <div className="absolute top-0 right-0 p-12 opacity-5">
        <AlertTriangle className="w-64 h-64" />
      </div>
      
      <div className="relative z-10">
        <div className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-rose-300 bg-rose-500/20 rounded-full border border-rose-500/30">
          周期异动深度分析
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Q4 业绩承压的深层机制</h2>
        <p className="text-lg text-slate-300 max-w-2xl mb-12">
          2025年Q4营收同比下降 18.37%，净利润暴跌 54.02%。这并非核心竞争力的衰退，而是由三大复合型周期因素共振所致：
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 backdrop-blur-sm transition-all hover:bg-slate-800/80">
            <Building2 className="w-8 h-8 text-rose-400 mb-4" />
            <h4 className="text-xl font-bold mb-2">EPC 集中并网摊薄</h4>
            <p className="text-slate-400 text-sm leading-relaxed">年底为国内新能源开发业务集中并网期，百亿级低毛利 (14.5%) 收入集中涌入利润表，严重摊薄综合毛利率。</p>
          </div>
          <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 backdrop-blur-sm transition-all hover:bg-slate-800/80">
            <Factory className="w-8 h-8 text-rose-400 mb-4" />
            <h4 className="text-xl font-bold mb-2">大宗价格传导错配</h4>
            <p className="text-slate-400 text-sm leading-relaxed">碳酸锂价格剧烈波动，未能及时通过调价机制传导至终端售价，直接压缩了储能系统当季边际利润。</p>
          </div>
          <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 backdrop-blur-sm transition-all hover:bg-slate-800/80">
            <TrendingDown className="w-8 h-8 text-rose-400 mb-4" />
            <h4 className="text-xl font-bold mb-2">区域结构季节性错配</h4>
            <p className="text-slate-400 text-sm leading-relaxed">海外高毛利市场出货通常在前三季度，Q4 则是国内低毛利出货的高峰期，“内增外减”导致毛利环比恶化。</p>
          </div>
        </div>
      </div>
    </div>

    <div className="mb-10">
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-2">同业竞争格局：一超多强</h2>
        <p className="text-muted-foreground">极致的马太效应下，阳光电源正在向“全球综合级清洁能源系统架构与标准制定者”跃迁。</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <div className="bg-card p-8 rounded-2xl border border-border shadow-sm">
          <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-primary" />
            头部玩家财务概览对比
          </h3>
          <CompetitorBarChart />
        </div>
        <div className="space-y-6">
          <div className="bg-card p-6 rounded-2xl border-l-4 border-l-blue-500 shadow-sm transition-all hover:translate-x-1">
            <h4 className="text-lg font-bold mb-2 flex items-center justify-between">
              阳光电源 (绝对护城河)
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </h4>
            <p className="text-muted-foreground text-sm">主打全球大型地面电站、大储及AIDC。壁垒在于 100% 可融资性、构网型系统集成算法及高压 SiC 技术。</p>
          </div>
          <div className="bg-card p-6 rounded-2xl border-l-4 border-l-slate-300 shadow-sm transition-all hover:translate-x-1 opacity-80 hover:opacity-100">
            <h4 className="text-lg font-bold mb-2 flex items-center justify-between">
              德业股份 (差异化生存)
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </h4>
            <p className="text-muted-foreground text-sm">主打亚非拉新兴市场、离网/微网系统。优势在于光储一体化高性价比与下沉渠道分销网络。</p>
          </div>
          <div className="bg-card p-6 rounded-2xl border-l-4 border-l-slate-300 shadow-sm transition-all hover:translate-x-1 opacity-80 hover:opacity-100">
            <h4 className="text-lg font-bold mb-2 flex items-center justify-between">
              锦浪科技 (组串追赶)
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </h4>
            <p className="text-muted-foreground text-sm">深耕欧美及新兴国家户用、工商业组串式系统，依赖下沉渠道分销网络与成本控制。</p>
          </div>
        </div>
      </div>
    </div>
  </div>
)

const FutureView = () => (
  <div className="animate-in fade-in duration-500">
    <div className="mb-10 text-center max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold tracking-tight mb-4">构建跨越周期的多维增长极</h2>
      <p className="text-lg text-muted-foreground">
        前瞻性孵化新兴业务，孕育未来十年的指数级增长曲线。
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-8 mb-10">
      <div className="bg-card p-8 rounded-3xl border border-border shadow-md hover:shadow-xl transition-all relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-bl-full -z-10 transition-all group-hover:scale-110" />
        <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-colors">
          <Cpu className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold mb-4">AIDC 算力电源业务</h3>
        <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
          乘势 GenAI 浪潮，针对万卡智算集群的电力需求，实施降维打击。首创 10kV/2MW 中压能量路由器。
        </p>
        <div className="flex items-center gap-2 text-sm font-bold text-indigo-600 bg-indigo-50 px-4 py-2 rounded-xl w-fit border border-indigo-100">
          预计 2026 落地，2027 大爆发
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex gap-5 items-center hover:bg-slate-50 transition-colors cursor-default">
          <div className="p-3 bg-emerald-100 rounded-xl text-emerald-600">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div className="flex-1">
            <h4 className="text-lg font-bold mb-1">阳光智维 (智能运维SaaS)</h4>
            <p className="text-sm text-muted-foreground">运营总容量超 60GW，依托 SolarEye 5.0 实现毫秒级预警。</p>
          </div>
          <div className="text-emerald-600 font-bold text-xs uppercase tracking-wider">高毛利</div>
        </div>
        <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex gap-5 items-center hover:bg-slate-50 transition-colors cursor-default">
          <div className="p-3 bg-cyan-100 rounded-xl text-cyan-600">
            <Zap className="w-7 h-7" />
          </div>
          <div className="flex-1">
            <h4 className="text-lg font-bold mb-1">新能源汽车电控</h4>
            <p className="text-sm text-muted-foreground">年产能达 300 万台，在价格血拼中依然稳健增长。</p>
          </div>
          <div className="text-cyan-600 font-bold text-xs uppercase tracking-wider">规模化</div>
        </div>
        <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex gap-5 items-center hover:bg-slate-50 transition-colors cursor-default">
          <div className="p-3 bg-sky-100 rounded-xl text-sky-600">
            <Factory className="w-7 h-7" />
          </div>
          <div className="flex-1">
            <h4 className="text-lg font-bold mb-1">氢能与水面光伏</h4>
            <p className="text-sm text-muted-foreground">MegaFlex 绿氢方案国内中标份额第一，主导多项国际标准。</p>
          </div>
          <div className="text-sky-600 font-bold text-xs uppercase tracking-wider">先锋派</div>
        </div>
      </div>
    </div>
  </div>
)

// --- Main Dashboard ---

export default function Home() {
  const [activeTab, setActiveTab] = useState("overview")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isCapturing, setIsCapturing] = useState(false)
  const [captureSuccess, setCaptureSuccess] = useState(false)
  const dashboardRef = useRef<HTMLElement>(null)

  const handleCapture = async () => {
    if (!dashboardRef.current || isCapturing) return
    
    setIsCapturing(true)
    try {
      // Small delay to ensure any open menus are closed if they were part of the ref
      const blob = await domToBlob(dashboardRef.current, {
        backgroundColor: "#f8fafc", // slate-50
        scale: 2,
      })
      
      if (blob) {
        await navigator.clipboard.write([
          new ClipboardItem({ "image/png": blob })
        ])
        setCaptureSuccess(true)
        setTimeout(() => setCaptureSuccess(false), 3000)
      }
    } catch (err) {
      console.error("Failed to capture dashboard:", err)
    } finally {
      setIsCapturing(false)
    }
  }

  const navItems = [
    { id: "overview", label: "数据概览", icon: LayoutDashboard },
    { id: "segments", label: "业务矩阵", icon: PieChart },
    { id: "analysis", label: "异动分析", icon: BarChart3 },
    { id: "future", label: "未来展望", icon: Globe },
  ]

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 mb-12">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground font-bold text-xl shadow-lg shadow-primary/20">S</div>
        <div className="flex flex-col">
           <span className="font-bold text-lg tracking-tight leading-none text-slate-900">阳光电源</span>
           <span className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1 font-bold">Annual Insight</span>
        </div>
      </div>
      
      <nav className="flex flex-col gap-2 flex-1">
        {navItems.map((item) => (
          <button 
            key={item.id}
            onClick={() => {
              setActiveTab(item.id)
              setIsMobileMenuOpen(false)
            }}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all text-left", 
              activeTab === item.id 
                ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" 
                : "text-slate-600 hover:bg-slate-100"
            )}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
      
      <div className="mt-auto p-4 bg-slate-100/50 rounded-2xl border border-slate-200">
         <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-3">报表工具</p>
         <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
               <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
               2025 分析报告
            </div>
            <button 
              onClick={handleCapture}
              disabled={isCapturing}
              className={cn(
                "p-2 rounded-lg transition-all duration-300",
                captureSuccess 
                  ? "bg-green-100 text-green-600 shadow-sm" 
                  : "bg-white text-slate-600 hover:bg-slate-200 border border-slate-200 shadow-sm"
              )}
              title="截图并复制到剪贴板"
            >
              {captureSuccess ? <Check size={16} /> : <Camera size={16} />}
            </button>
         </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row font-sans">
      {/* Mobile Navigation Header */}
      <header className="lg:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold">S</div>
          <span className="font-bold text-slate-900">阳光电源财报</span>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(true)}
          className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
        >
          <Menu size={24} />
        </button>
      </header>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-72 bg-white p-6 shadow-2xl animate-in slide-in-from-left duration-300 flex flex-col">
            <div className="flex justify-end mb-4">
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-slate-400 hover:text-slate-600">
                <X size={24} />
              </button>
            </div>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="w-64 border-r border-slate-200 p-6 flex-col hidden lg:flex sticky top-0 h-screen bg-white">
        <SidebarContent />
      </aside>

      {/* Main Content Area */}
      <main ref={dashboardRef as any} className="flex-1 p-4 md:p-10 max-w-7xl mx-auto w-full bg-slate-50 overflow-y-auto">
        {/* Top Header Section */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
              阳光电源 2025 年度财报看板
            </h1>
            <div className="flex items-center gap-2 mt-2">
              <span className="flex items-center gap-1 text-xs font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                <Globe size={12} /> 全球市场
              </span>
              <span className="text-slate-300">|</span>
              <p className="text-slate-500 text-xs font-medium">更新时间：2026年4月</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button className="p-2.5 text-slate-500 hover:bg-white hover:text-primary transition-all rounded-xl relative border border-slate-200 bg-slate-50/50 shadow-sm">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            
            <div className="flex items-center gap-3 border border-slate-200 p-1.5 pr-4 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow cursor-default">
              <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center border border-blue-100">
                <User size={20} className="text-blue-600" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold leading-none text-slate-900">高级分析师</span>
                <span className="text-[10px] text-slate-500 mt-1 font-medium">策略研究部</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content Views */}
        <div className="min-h-[calc(100vh-250px)]">
          {activeTab === "overview" && <OverviewView />}
          {activeTab === "segments" && <SegmentsView />}
          {activeTab === "analysis" && <AnalysisView />}
          {activeTab === "future" && <FutureView />}
        </div>

        {/* Global Footer */}
        <footer className="mt-20 pt-10 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6 text-[11px] text-slate-400 uppercase tracking-widest font-bold mb-10">
          <p>© 2026 SUNPOWER FINANCIAL INTELLIGENCE. 数据来源于官方报告及深度调研.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary transition-colors">隐私政策</a>
            <a href="#" className="hover:text-primary transition-colors">服务条款</a>
            <a href="#" className="hover:text-primary transition-colors">联系分析师</a>
          </div>
        </footer>
      </main>
    </div>
  )
}
