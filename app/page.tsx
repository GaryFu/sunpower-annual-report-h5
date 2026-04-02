import { SectionWrapper } from "@/components/ui/SectionWrapper"
import { StatCard } from "@/components/ui/StatCard"
import { RevenueChart } from "@/components/charts/RevenueChart"
import { SegmentPieChart } from "@/components/charts/SegmentPieChart"
import { CompetitorBarChart } from "@/components/charts/CompetitorBarChart"
import { Banknote, TrendingUp, TrendingDown, Cpu, Factory, Database, LineChart, Building2, AlertTriangle, ShieldCheck, Zap } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-4 overflow-hidden bg-gradient-to-b from-slate-50 to-slate-100">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-5" />
        <div className="absolute inset-0 bg-blue-900/5 mix-blend-multiply" />
        
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-primary bg-primary/10 rounded-full">
            2025 全方位深度解析
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 leading-tight">
            阳光电源：光储双核的 <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">全球化跨越</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-12 font-medium">
            单年营收突破800亿，净利润跨越130亿。储能业务首次超越光伏逆变器，正式成为核心增长引擎。同业博弈与未来增长曲线的史诗级战役。
          </p>
        </div>
      </section>

      {/* Core Financials */}
      <SectionWrapper id="financials">
        <div className="mb-12 md:mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">高质量增长的规模效应</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            在光伏与储能行业产能过剩与价格战夹击下，依然凭借全球化布局展现极强的经营杠杆优势。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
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
          <h3 className="text-xl font-bold mb-6">营收与利润趋势 (2024-2026E)</h3>
          <RevenueChart />
          <p className="text-sm text-muted-foreground mt-4 text-center">
            * 利润增速显著高于营收增速，传递出强烈的基本面信号。
          </p>
        </div>
      </SectionWrapper>

      {/* Business Segments */}
      <SectionWrapper id="segments" className="bg-slate-50 rounded-[3rem] my-12">
        <div className="mb-12 md:mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">储能登顶：业务矩阵的跨越式转换</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            储能系统以极爆的姿态取代传统光伏逆变器，确立第一大收入支柱地位。
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SegmentPieChart />
          </div>
          <div className="space-y-8">
            <div className="bg-card p-6 rounded-2xl border border-border shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-blue-100 rounded-bl-full -z-10" />
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-blue-100 text-blue-700 rounded-lg">
                  <Database className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold">储能系统：增长火车头</h3>
              </div>
              <p className="text-3xl font-bold text-blue-600 mb-2">372.87 亿元 <span className="text-base font-normal text-slate-500">(+49.36%)</span></p>
              <p className="text-muted-foreground">海外收入占比首破 60%，整体毛利率维持在 36.49% 的极高水平。在构网型储能 (Grid-forming) 技术上取得垄断优势。</p>
            </div>

            <div className="bg-card p-6 rounded-2xl border border-border shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-amber-100 rounded-bl-full -z-10" />
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-amber-100 text-amber-700 rounded-lg">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold">光伏逆变器：王者定力</h3>
              </div>
              <p className="text-3xl font-bold text-amber-600 mb-2">311.36 亿元 <span className="text-base font-normal text-slate-500">(+6.90%)</span></p>
              <p className="text-muted-foreground">在出货量微降与持续阴跌环境下，毛利率逆市大幅攀升 3.76pct 达 34.66%。极致的品牌可融资性与超大功率机型迭代引领。</p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Q4 Anomaly */}
      <SectionWrapper id="q4">
        <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-10">
            <AlertTriangle className="w-64 h-64" />
          </div>
          
          <div className="relative z-10">
            <div className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-rose-300 bg-rose-500/20 rounded-full border border-rose-500/30">
              周期异动分析
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Q4 业绩承压的深层机制</h2>
            <p className="text-lg text-slate-300 max-w-2xl mb-12">
              2025年Q4营收同比下降 18.37%，净利润暴跌 54.02%。这并非核心竞争力的衰退，而是由三大复合型周期因素共振所致：
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 backdrop-blur-sm">
                <Building2 className="w-8 h-8 text-rose-400 mb-4" />
                <h4 className="text-xl font-bold mb-2">EPC 集中并网摊薄</h4>
                <p className="text-slate-400 text-sm leading-relaxed">年底为国内新能源开发业务集中并网期，百亿级低毛利 (14.5%) 收入集中涌入利润表，严重摊薄综合毛利率。</p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 backdrop-blur-sm">
                <Factory className="w-8 h-8 text-rose-400 mb-4" />
                <h4 className="text-xl font-bold mb-2">大宗价格传导错配</h4>
                <p className="text-slate-400 text-sm leading-relaxed">碳酸锂价格剧烈波动，未能及时通过调价机制传导至终端售价，直接压缩了储能系统当季边际利润。</p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 backdrop-blur-sm">
                <TrendingDown className="w-8 h-8 text-rose-400 mb-4" />
                <h4 className="text-xl font-bold mb-2">区域结构季节性错配</h4>
                <p className="text-slate-400 text-sm leading-relaxed">海外高毛利市场出货通常在前三季度，Q4 则是国内低毛利出货的高峰期，“内增外减”导致毛利环比恶化。</p>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Competitors */}
      <SectionWrapper id="competitors">
        <div className="mb-12 md:mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">同业竞争格局：一超多强</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            极致的马太效应下，阳光电源正在向“全球综合级清洁能源系统架构与标准制定者”跃迁。
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h3 className="text-xl font-bold mb-6">头部玩家财务概览对比</h3>
            <CompetitorBarChart />
          </div>
          <div className="order-1 lg:order-2 space-y-6">
            <div className="bg-card p-6 rounded-2xl border-l-4 border-l-blue-500 shadow-sm">
              <h4 className="text-lg font-bold mb-2">阳光电源 (绝对护城河)</h4>
              <p className="text-muted-foreground text-sm">主打全球大型地面电站、大储及AIDC。壁垒在于 100% 可融资性、构网型系统集成算法及高压 SiC 技术。</p>
            </div>
            <div className="bg-card p-6 rounded-2xl border-l-4 border-l-slate-300 shadow-sm">
              <h4 className="text-lg font-bold mb-2">德业股份 (差异化生存)</h4>
              <p className="text-muted-foreground text-sm">主打亚非拉新兴市场、离网/微网系统。优势在于光储一体化高性价比与下沉渠道分销网络。</p>
            </div>
            <div className="bg-card p-6 rounded-2xl border-l-4 border-l-slate-300 shadow-sm">
              <h4 className="text-lg font-bold mb-2">锦浪科技 (组串追赶)</h4>
              <p className="text-muted-foreground text-sm">深耕欧美及新兴国家户用、工商业组串式系统，依赖下沉渠道分销网络与成本控制。</p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Future Outlook */}
      <SectionWrapper id="future" className="mb-12">
        <div className="mb-12 md:mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">构建跨越周期的多维增长极</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            前瞻性孵化新兴业务，孕育未来十年的指数级增长曲线。
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-card p-8 rounded-3xl border border-border shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mb-6">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold mb-4">AIDC 算力电源业务</h3>
            <p className="text-muted-foreground mb-4">
              乘势 GenAI 浪潮，针对万卡智算集群的电力需求，实施降维打击。首创 10kV/2MW 中压能量路由器。
            </p>
            <div className="flex items-center gap-2 text-sm font-medium text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg w-fit">
              预计 2026 落地，2027 大爆发
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex gap-4 items-start">
              <ShieldCheck className="w-8 h-8 text-emerald-500 shrink-0" />
              <div>
                <h4 className="text-lg font-bold mb-1">阳光智维 (智能运维SaaS)</h4>
                <p className="text-sm text-muted-foreground">运营总容量超 60GW，依托 SolarEye 5.0 实现毫秒级预警，贡献极高毛利软件收入。</p>
              </div>
            </div>
            <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex gap-4 items-start">
              <Zap className="w-8 h-8 text-cyan-500 shrink-0" />
              <div>
                <h4 className="text-lg font-bold mb-1">新能源汽车电控</h4>
                <p className="text-sm text-muted-foreground">年产能达 300 万台，在价格血拼中依然实现 150 万台交付，高度自动化稳居行业前列。</p>
              </div>
            </div>
            <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex gap-4 items-start">
              <Factory className="w-8 h-8 text-sky-500 shrink-0" />
              <div>
                <h4 className="text-lg font-bold mb-1">氢能与水面光伏</h4>
                <p className="text-sm text-muted-foreground">MegaFlex 绿氢方案国内中标份额第一，水面光伏隐形冠军主导多项国际标准。</p>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12 px-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <div>
            <div className="text-xl font-extrabold tracking-tight text-slate-900 mb-2">阳光电源 2025 财报洞察</div>
            <p className="text-sm text-muted-foreground">数据来源：阳光电源2025年年度报告及东吴证券、开源证券等机构预测模型。</p>
          </div>
          <div className="text-sm text-slate-400">
            © 2026 Financial Deep Dive. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  )
}
