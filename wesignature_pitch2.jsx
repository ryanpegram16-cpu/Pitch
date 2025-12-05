import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { ChevronLeft, ChevronRight, TrendingUp, DollarSign, Users, Target } from 'lucide-react';

const PitchDeck = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const arrData = [
    { year: 'Current', signature: 0.22, payments: 0.08, total: 0.30, agencies: 605, paymentsAgencies: 42 },
    { year: '2026', signature: 1.00, payments: 0.33, total: 1.33, agencies: 1513, paymentsAgencies: 182 },
    { year: '2027', signature: 2.00, payments: 0.98, total: 2.98, agencies: 3026, paymentsAgencies: 545 },
    { year: '2028', signature: 3.39, payments: 2.31, total: 5.70, agencies: 5144, paymentsAgencies: 1286 },
    { year: '2029', signature: 4.75, payments: 3.26, total: 8.01, agencies: 7202, paymentsAgencies: 1801 },
    { year: '2030', signature: 6.65, payments: 4.25, total: 10.90, agencies: 10083, paymentsAgencies: 2521 }
  ];

  const agencyGrowthData = [
    { year: 'Today', agencies: 605, growth: '' },
    { year: 'Year 1', agencies: 1513, growth: '150%' },
    { year: 'Year 2', agencies: 3026, growth: '100%' },
    { year: 'Year 3', agencies: 5144, growth: '70%' }
  ];

  const useOfFundsData = [
    { name: 'Engineering & Infrastructure', value: 750, color: '#3b82f6' },
    { name: 'Sales & Marketing', value: 500, color: '#8b5cf6' },
    { name: 'Compliance & Onboarding', value: 400, color: '#ec4899' },
    { name: 'Payments Growth', value: 350, color: '#f59e0b' },
    { name: 'Finance & Ops', value: 250, color: '#10b981' },
    { name: 'Strategic Buffer', value: 1000, color: '#6366f1' }
  ];

  const paymentsAdoptionData = [
    { year: 'Today', rate: 7, agencies: 42 },
    { year: 'Year 1', rate: 12, agencies: 182 },
    { year: 'Year 2', rate: 18, agencies: 545 },
    { year: 'Year 3', rate: 25, agencies: 1286 },
    { year: 'Year 4', rate: 30, agencies: 1801 },
    { year: 'Year 5', rate: 35, agencies: 2521 }
  ];

  const slides = [
    // Slide 1: Cover
    <div key="cover" className="h-full flex flex-col justify-center items-center bg-gradient-to-br from-blue-600 to-indigo-800 text-white p-8">
      <div className="text-5xl font-bold mb-4">WeSignature</div>
      <div className="text-xl mb-6 text-blue-100">E-Signature + Payments Platform for Insurance</div>
      <div className="text-lg mb-8 text-blue-200">Growth Capital Raise: $3-4M</div>
      <div className="grid grid-cols-3 gap-4 w-full max-w-3xl">
        <div className="bg-white/10 backdrop-blur p-4 rounded-lg text-center">
          <div className="text-3xl font-bold">605</div>
          <div className="text-sm text-blue-200">Current Agencies</div>
        </div>
        <div className="bg-white/10 backdrop-blur p-4 rounded-lg text-center">
          <div className="text-3xl font-bold">31K</div>
          <div className="text-sm text-blue-200">Agency Pipeline</div>
        </div>
        <div className="bg-white/10 backdrop-blur p-4 rounded-lg text-center">
          <div className="text-3xl font-bold">39K</div>
          <div className="text-sm text-blue-200">Independent Agencies (TAM)</div>
          <div className="text-xs text-blue-300 mt-1">P&C market only</div>
        </div>
      </div>
    </div>,

    // Slide 2: Market Traction
    <div key="traction" className="h-full p-8 bg-gray-50 overflow-auto">
      <h2 className="text-3xl font-bold mb-6 text-gray-900">Exceptional Market Traction</h2>
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow-lg border-l-4 border-green-500">
          <div className="text-4xl font-bold text-green-600 mb-1">2x</div>
          <div className="text-base text-gray-700">Growth in Past Year</div>
          <div className="text-sm text-gray-500">298 → 605 agencies</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-lg border-l-4 border-blue-500">
          <div className="text-4xl font-bold text-blue-600 mb-1">95.25%</div>
          <div className="text-base text-gray-700">Retention Rate</div>
          <div className="text-sm text-gray-500">4.75% annual churn</div>
        </div>
      </div>
      <div className="bg-white p-4 rounded-lg shadow-lg">
        <h3 className="text-lg font-bold mb-2 text-gray-900">Agency Growth Trajectory</h3>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={agencyGrowthData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis />
            <Tooltip />
            <Area type="monotone" dataKey="agencies" stroke="#3b82f6" fill="#93c5fd" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>,

    // Slide 3: Revenue Projections
    <div key="revenue" className="h-full p-8 bg-gray-50 overflow-auto">
      <h2 className="text-3xl font-bold mb-4 text-gray-900">Revenue Growth: $300K → $10.9M ARR</h2>
      <div className="bg-white p-4 rounded-lg shadow-lg mb-4">
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={arrData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis label={{ value: 'ARR ($M)', angle: -90, position: 'insideLeft' }} />
            <Tooltip 
              formatter={(value, name, props) => {
                if (name === 'Signature ARR') {
                  return [`$${value.toFixed(2)}M (${props.payload.agencies} agencies)`, name];
                } else if (name === 'Payments ARR') {
                  return [`$${value.toFixed(2)}M (${props.payload.paymentsAgencies} agencies)`, name];
                }
                return [`$${value.toFixed(2)}M`, name];
              }}
            />
            <Legend />
            <Area type="monotone" dataKey="signature" stackId="1" stroke="#3b82f6" fill="#3b82f6" name="Signature ARR" />
            <Area type="monotone" dataKey="payments" stackId="1" stroke="#8b5cf6" fill="#8b5cf6" name="Payments ARR" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-6 gap-2">
        {arrData.map((item, idx) => (
          <div key={idx} className={`${idx === 0 ? 'bg-gradient-to-br from-gray-500 to-gray-700' : 'bg-gradient-to-br from-indigo-500 to-purple-600'} text-white p-3 rounded-lg text-center`}>
            <div className="text-xl font-bold">${item.total}M</div>
            <div className="text-xs opacity-90">{item.year}</div>
          </div>
        ))}
      </div>
    </div>,

    // Slide 4: Payments Opportunity
    <div key="payments" className="h-full p-8 bg-gray-50 overflow-auto">
      <h2 className="text-3xl font-bold mb-4 text-gray-900">Payments: The High-Growth Engine</h2>
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-4 rounded-lg shadow-lg mb-4">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold mb-1">$72K</div>
            <div className="text-sm opacity-90">Current Payments ARR</div>
          </div>
          <div>
            <div className="text-2xl font-bold mb-1">42</div>
            <div className="text-sm opacity-90">Agencies Using Payments</div>
            <div className="text-xs opacity-75">Only 7% adoption</div>
          </div>
          <div>
            <div className="text-2xl font-bold mb-1">$1,714</div>
            <div className="text-sm opacity-90">Per Agency ARR</div>
            <div className="text-xs opacity-75">2.5x subscription value</div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-lg shadow-lg">
            <h3 className="text-lg font-bold mb-2 text-gray-900">Today: Proven Model</h3>
            <div className="text-2xl font-bold text-orange-600">7%</div>
            <div className="text-gray-600">Adoption Rate (42 of 605)</div>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white p-4 rounded-lg shadow-lg">
            <h3 className="text-lg font-bold mb-2">Year 3 Target</h3>
            <div className="text-2xl font-bold">25%</div>
            <div className="opacity-90">Adoption → $2.3M Payments ARR</div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-lg">
          <h3 className="text-lg font-bold mb-2 text-gray-900">Adoption Trajectory</h3>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={paymentsAdoptionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="rate" stroke="#f59e0b" strokeWidth={2} name="Adoption %" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>,

    // Slide 5: Use of Funds
    <div key="funds" className="h-full p-8 bg-gray-50 overflow-auto">
      <h2 className="text-3xl font-bold mb-4 text-gray-900">Use of Funds: $3-4M</h2>
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded-lg shadow-lg">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={useOfFundsData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {useOfFundsData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `$${value}K`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-2">
          {useOfFundsData.map((item, idx) => (
            <div key={idx} className="bg-white p-3 rounded-lg shadow border-l-4" style={{ borderColor: item.color }}>
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-bold text-gray-900 text-sm">{item.name}</div>
                  <div className="text-xs text-gray-500">
                    {item.name === 'Engineering & Infrastructure' && 'Scale platform speed, security, capacity'}
                    {item.name === 'Sales & Marketing' && '2 AEs + 1 SDR, digital campaigns'}
                    {item.name === 'Compliance & Onboarding' && 'SOC 2, payments upgrades, automation'}
                    {item.name === 'Payments Growth' && 'Adoption incentives, partner enablement'}
                    {item.name === 'Finance & Ops' && 'GAAP accounting, FP&A, analytics'}
                    {item.name === 'Strategic Buffer' && 'CEO salary, CTO/CFO hires, contingency'}
                  </div>
                </div>
                <div className="text-lg font-bold" style={{ color: item.color }}>${item.value}K</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>,

    // Slide 6: Strategic Partnerships
    <div key="partnerships" className="h-full p-8 bg-gray-50 overflow-auto">
      <h2 className="text-3xl font-bold mb-4 text-gray-900">Strategic Partnership Pipeline</h2>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-white p-4 rounded-lg shadow-lg">
          <h3 className="text-lg font-bold mb-3 text-indigo-600">Integration Partners</h3>
          <div className="space-y-2">
            {[
              { name: 'Momentum', status: 'integrated', agencies: '3,000+' },
              { name: 'Jenesis', status: 'integrated', agencies: '1,500+' },
              { name: 'Record Guardian', status: 'integrated', isNew: true, agencies: '1,100+' },
              { name: 'QQCatalyst', status: 'coming', agencies: '5,000+' },
              { name: 'Hawksoft', status: 'coming', agencies: '4,000+' },
              { name: 'Vertafore (AMS360)', status: 'coming', agencies: '6,000+' }
            ].map(partner => (
              <div key={partner.name} className="flex items-center justify-between p-2 bg-indigo-50 rounded">
                <div className="flex items-center">
                  <div className={`w-2 h-2 rounded-full mr-2 ${partner.status === 'integrated' ? 'bg-green-600' : 'bg-indigo-400'}`}></div>
                  <span className="text-sm font-medium">{partner.name}</span>
                  {partner.isNew && <span className="ml-1 px-1 bg-green-100 text-green-700 text-xs rounded">NEW</span>}
                </div>
                <span className="text-xs text-gray-500">{partner.agencies}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-lg">
          <h3 className="text-lg font-bold mb-3 text-purple-600">Growth Strategies</h3>
          <div className="space-y-3">
            <div className="p-3 bg-purple-50 rounded">
              <div className="font-bold text-sm text-gray-900">Channel Partners</div>
              <div className="text-xs text-gray-600">SmartChoice: 10,000+ agencies</div>
              <div className="text-xs text-gray-600">ISG United: 100+ agencies</div>
            </div>
            <div className="p-3 bg-purple-50 rounded">
              <div className="font-bold text-sm text-gray-900 flex items-center">
                White Label Partners
                <span className="ml-1 px-1 bg-green-100 text-green-700 text-xs rounded">NEW</span>
              </div>
              <div className="text-xs text-gray-600">Tax Maverick: 600 businesses</div>
            </div>
            <div className="p-3 bg-purple-50 rounded">
              <div className="font-bold text-sm text-gray-900">Vertical Expansion</div>
              <div className="text-xs text-gray-600">Legal, real estate, financial, education</div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-4 rounded-lg shadow-lg">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold">~39,000</div>
            <div className="text-sm opacity-90">Total US Independent Agencies</div>
          </div>
          <div>
            <div className="text-2xl font-bold">32,800+</div>
            <div className="text-sm opacity-90">Partnership Pipeline (84%)</div>
          </div>
          <div>
            <div className="text-2xl font-bold">1.5% → 13%</div>
            <div className="text-sm opacity-90">Market Penetration Growth</div>
          </div>
        </div>
      </div>
    </div>,

    // Slide 7: Key Metrics
    <div key="metrics" className="h-full p-8 bg-gray-50 overflow-auto">
      <h2 className="text-3xl font-bold mb-4 text-gray-900">Key Growth Metrics</h2>
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white p-4 rounded-lg shadow-lg text-center">
          <Users className="w-8 h-8 mb-2 opacity-80 mx-auto" />
          <div className="text-3xl font-bold">3</div>
          <div className="text-sm opacity-90">Users Per Agency</div>
          <div className="text-xs opacity-75">$688/yr ARPA</div>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-700 text-white p-4 rounded-lg shadow-lg text-center">
          <Target className="w-8 h-8 mb-2 opacity-80 mx-auto" />
          <div className="text-3xl font-bold">95.25%</div>
          <div className="text-sm opacity-90">Retention Rate</div>
          <div className="text-xs opacity-75">Best-in-class SMB SaaS</div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-700 text-white p-4 rounded-lg shadow-lg text-center">
          <TrendingUp className="w-8 h-8 mb-2 opacity-80 mx-auto" />
          <div className="text-3xl font-bold">150%</div>
          <div className="text-sm opacity-90">Year 1 Growth</div>
          <div className="text-xs opacity-75">605 → 1,513 agencies</div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-lg">
          <h3 className="text-lg font-bold mb-3 text-gray-900">Revenue Diversification (Year 5)</h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-700">Signature ARR</span>
                <span className="font-bold text-blue-600">$6.65M</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '61%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-700">Payments ARR</span>
                <span className="font-bold text-purple-600">$4.25M</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-600 h-2 rounded-full" style={{ width: '39%' }}></div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-lg">
          <h3 className="text-lg font-bold mb-3 text-gray-900">Market Penetration</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-xs text-gray-600">Current</div>
              <div className="text-2xl font-bold text-gray-900">2.0%</div>
              <div className="text-xs text-gray-500">605 / 31K agencies</div>
            </div>
            <div>
              <div className="text-xs text-gray-600">Year 3 Target</div>
              <div className="text-2xl font-bold text-green-600">16.6%</div>
              <div className="text-xs text-gray-500">5,144 / 31K agencies</div>
            </div>
          </div>
        </div>
      </div>
    </div>,

    // Slide 8: Unit Economics
    <div key="economics" className="h-full p-8 bg-gray-50 overflow-auto">
      <h2 className="text-3xl font-bold mb-4 text-gray-900">Exceptional Unit Economics</h2>
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded-lg shadow-lg">
          <h3 className="text-lg font-bold mb-4 text-gray-900">Key Metrics</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-3 border-b">
              <div>
                <div className="text-xs text-gray-600">Customer Acquisition Cost</div>
                <div className="text-2xl font-bold text-blue-600">$335</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-500">Benchmark: $500-1,500</div>
              </div>
            </div>
            <div className="flex justify-between items-center pb-3 border-b">
              <div>
                <div className="text-xs text-gray-600">Lifetime Value</div>
                <div className="text-2xl font-bold text-green-600">$4,816</div>
                <div className="text-xs text-gray-500">7-year horizon</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-500">Benchmark: $3K-10K</div>
              </div>
            </div>
            <div className="flex justify-between items-center pb-3 border-b">
              <div>
                <div className="text-xs text-gray-600">LTV:CAC Ratio</div>
                <div className="text-2xl font-bold text-purple-600">14:1</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-500">Benchmark: 3:1+</div>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <div className="text-xs text-gray-600">CAC Payback Period</div>
                <div className="text-2xl font-bold text-orange-600">6 mo</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-500">Benchmark: &lt;12 mo</div>
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white p-4 rounded-lg shadow-lg">
            <h3 className="text-lg font-bold mb-3">Current Efficiency</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="opacity-90">Sales & Marketing Spend</span>
                <span className="font-bold">$103K/year</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-90">New Agencies Acquired</span>
                <span className="font-bold">307</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-90">Total Operating Costs</span>
                <span className="font-bold">$370K/year</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-white/30">
                <span className="opacity-90">Net Burn</span>
                <span className="font-bold">-$70K/year</span>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-700 text-white p-4 rounded-lg shadow-lg">
            <h3 className="text-lg font-bold mb-2">With $3-4M Funding</h3>
            <div className="space-y-1 text-sm">
              <div>• Scale S&M from $103K → $500K/year</div>
              <div>• Acquire 1,500+ agencies/year at current CAC</div>
              <div>• Even if CAC doubles, maintain 7:1 LTV:CAC</div>
            </div>
          </div>
        </div>
      </div>
    </div>,

    // Slide 9: Investment Opportunity
    <div key="investment" className="h-full p-8 bg-gradient-to-br from-indigo-600 to-purple-700 text-white overflow-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">Investment Opportunity</h2>
      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="bg-white/10 backdrop-blur p-4 rounded-lg">
          <h3 className="text-xl font-bold mb-3">What We're Seeking</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start">
              <div className="w-2 h-2 bg-white rounded-full mt-1.5 mr-2"></div>
              <span>Strategic partners with fintech & vertical-SaaS expertise</span>
            </li>
            <li className="flex items-start">
              <div className="w-2 h-2 bg-white rounded-full mt-1.5 mr-2"></div>
              <span>Capital structure guidance (convertible vs. equity)</span>
            </li>
            <li className="flex items-start">
              <div className="w-2 h-2 bg-white rounded-full mt-1.5 mr-2"></div>
              <span>Valuation benchmarking & market comparables</span>
            </li>
            <li className="flex items-start">
              <div className="w-2 h-2 bg-white rounded-full mt-1.5 mr-2"></div>
              <span>Growth strategy & GTM optimization</span>
            </li>
          </ul>
        </div>
        <div className="bg-white/10 backdrop-blur p-4 rounded-lg">
          <h3 className="text-xl font-bold mb-3">Investment Highlights</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start">
              <div className="w-2 h-2 bg-white rounded-full mt-1.5 mr-2"></div>
              <span>Early access to embedded fintech in insurance sector</span>
            </li>
            <li className="flex items-start">
              <div className="w-2 h-2 bg-white rounded-full mt-1.5 mr-2"></div>
              <span>Proven 2x growth with 95% retention and 14:1 LTV:CAC</span>
            </li>
            <li className="flex items-start">
              <div className="w-2 h-2 bg-white rounded-full mt-1.5 mr-2"></div>
              <span>Clear path to $100-150M exit in 3-5 years</span>
            </li>
            <li className="flex items-start">
              <div className="w-2 h-2 bg-white rounded-full mt-1.5 mr-2"></div>
              <span>84% market coverage through strategic partnerships</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="bg-white/20 backdrop-blur p-6 rounded-lg text-center">
        <div className="text-2xl font-bold mb-1">$3-4M Growth Capital</div>
        <div className="text-lg opacity-90">Fuel 3-Year Journey to $5.7M ARR and Beyond</div>
      </div>
    </div>
  ];

  const nextSlide = () => setCurrentSlide((prev) => Math.min(prev + 1, slides.length - 1));
  const prevSlide = () => setCurrentSlide((prev) => Math.max(prev - 1, 0));

  return (
    <div className="w-full h-screen bg-gray-900 flex flex-col">
      <div className="flex-1 bg-white relative overflow-hidden">
        {slides[currentSlide]}
      </div>
      
      <div className="bg-gray-800 text-white p-3 flex items-center justify-between">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="flex items-center gap-2 px-3 py-2 bg-gray-700 rounded hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </button>
        
        <div className="text-center">
          <div className="text-sm text-gray-400">Slide {currentSlide + 1} of {slides.length}</div>
          <div className="flex gap-1 mt-1 justify-center">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-2 h-2 rounded-full transition-colors ${idx === currentSlide ? 'bg-blue-500' : 'bg-gray-600 hover:bg-gray-500'}`}
              />
            ))}
          </div>
        </div>
        
        <button
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className="flex items-center gap-2 px-3 py-2 bg-blue-600 rounded hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default PitchDeck;
