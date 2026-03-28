import { useState } from 'react'
import {
  AreaChart, Area, RadialBarChart, RadialBar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts'
import {
  Activity, Flame, Droplets, Target, TrendingUp,
  Heart, Zap, ChevronRight, MoreHorizontal, Calendar,
  Settings, Bell, Search, Home, BarChart2, Users, LogOut
} from 'lucide-react'
import './App.css'

// ── Data ────────────────────────────────────────────────────────────────────
const weeklyCalories = [
  { day: 'Mon', burned: 420, intake: 1800 },
  { day: 'Tue', burned: 580, intake: 2100 },
  { day: 'Wed', burned: 310, intake: 1650 },
  { day: 'Thu', burned: 690, intake: 2200 },
  { day: 'Fri', burned: 520, intake: 1950 },
  { day: 'Sat', burned: 760, intake: 2400 },
  { day: 'Sun', burned: 430, intake: 1700 },
]

const heartRateData = [
  { time: '6am', bpm: 62 }, { time: '8am', bpm: 88 }, { time: '10am', bpm: 145 },
  { time: '12pm', bpm: 110 }, { time: '2pm', bpm: 75 }, { time: '4pm', bpm: 130 },
  { time: '6pm', bpm: 158 }, { time: '8pm', bpm: 95 }, { time: '10pm', bpm: 68 },
]

const workouts = [
  { name: 'Morning Run', duration: '45 min', calories: 380, type: 'Cardio', color: '#00d4aa', done: true },
  { name: 'Upper Body', duration: '50 min', calories: 290, type: 'Strength', color: '#4f8ef7', done: true },
  { name: 'Yoga Flow', duration: '30 min', calories: 140, type: 'Flexibility', color: '#9c5cf7', done: false },
  { name: 'HIIT Circuit', duration: '25 min', calories: 320, type: 'Cardio', color: '#ff7043', done: false },
]

const goals = [
  { label: 'Steps', current: 8240, target: 10000, color: '#00d4aa' },
  { label: 'Calories', current: 1720, target: 2200, color: '#4f8ef7' },
  { label: 'Water', current: 1.8, target: 2.5, color: '#f759ab' },
  { label: 'Sleep', current: 7.2, target: 8, color: '#9c5cf7' },
]

const radialData = [
  { name: 'Steps', value: 82, fill: '#00d4aa' },
  { name: 'Calories', value: 68, fill: '#4f8ef7' },
  { name: 'Active min', value: 91, fill: '#ff7043' },
]

const achievements = [
  { icon: '🏃', title: '5K Streak', desc: '7 days running', unlocked: true },
  { icon: '💧', title: 'Hydration Pro', desc: '2L for 5 days', unlocked: true },
  { icon: '🔥', title: 'Calorie Crusher', desc: '500+ kcal burned', unlocked: false },
  { icon: '💪', title: 'Muscle Builder', desc: '30 sessions', unlocked: false },
]

// ── Sub-components ───────────────────────────────────────────────────────────
function StatCard({ icon: Icon, label, value, unit, delta, color }) {
  return (
    <div className="stat-card" style={{ '--card-accent': color }}>
      <div className="stat-icon" style={{ background: `${color}22` }}>
        <Icon size={20} color={color} />
      </div>
      <div className="stat-body">
        <p className="stat-label">{label}</p>
        <p className="stat-value">{value}<span className="stat-unit">{unit}</span></p>
        {delta && (
          <p className="stat-delta" style={{ color }}>
            <TrendingUp size={12} /> {delta}
          </p>
        )}
      </div>
    </div>
  )
}

function GoalBar({ label, current, target, color }) {
  const pct = Math.min((current / target) * 100, 100)
  return (
    <div className="goal-bar">
      <div className="goal-bar-header">
        <span className="goal-label">{label}</span>
        <span className="goal-value" style={{ color }}>{current} / {target}</span>
      </div>
      <div className="goal-track">
        <div className="goal-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  )
}

function WorkoutCard({ name, duration, calories, type, color, done }) {
  return (
    <div className={`workout-card ${done ? 'done' : ''}`}>
      <div className="workout-dot" style={{ background: color }} />
      <div className="workout-info">
        <p className="workout-name">{name}</p>
        <p className="workout-meta">{type} · {duration}</p>
      </div>
      <div className="workout-right">
        <span className="workout-cal">{calories} kcal</span>
        {done && <span className="workout-badge">Done</span>}
      </div>
    </div>
  )
}

// ── Sidebar ──────────────────────────────────────────────────────────────────
const navItems = [
  { icon: Home, label: 'Dashboard' },
  { icon: Activity, label: 'Workouts' },
  { icon: BarChart2, label: 'Progress' },
  { icon: Users, label: 'Community' },
  { icon: Calendar, label: 'Schedule' },
]

function Sidebar({ active, setActive }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <Flame size={26} color="#00d4aa" />
        <span>FitDash</span>
      </div>
      <nav className="sidebar-nav">
        {navItems.map(({ icon: Icon, label }) => (
          <button
            key={label}
            className={`nav-item ${active === label ? 'active' : ''}`}
            onClick={() => setActive(label)}
          >
            <Icon size={18} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <button className="nav-item">
          <Settings size={18} />
          <span>Settings</span>
        </button>
        <button className="nav-item logout">
          <LogOut size={18} />
          <span>Log out</span>
        </button>
      </div>
    </aside>
  )
}

// ── Main Dashboard ───────────────────────────────────────────────────────────
function Dashboard() {
  return (
    <div className="dashboard-grid">
      {/* Stats row */}
      <div className="stats-row">
        <StatCard icon={Flame} label="Calories Burned" value="2,340" unit=" kcal" delta="+12% this week" color="#ff7043" />
        <StatCard icon={Activity} label="Active Minutes" value="94" unit=" min" delta="+8 vs yesterday" color="#00d4aa" />
        <StatCard icon={Heart} label="Avg Heart Rate" value="78" unit=" bpm" color="#f759ab" />
        <StatCard icon={Droplets} label="Water Intake" value="1.8" unit=" L" delta="Goal: 2.5 L" color="#4f8ef7" />
      </div>

      {/* Charts + Radial */}
      <div className="charts-row">
        <div className="card chart-card">
          <div className="card-header">
            <h3>Weekly Calories</h3>
            <button className="icon-btn"><MoreHorizontal size={16} /></button>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={weeklyCalories} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="gBurned" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ff7043" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#ff7043" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gIntake" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f8ef7" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#4f8ef7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="day" tick={{ fill: '#8892a4', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#8892a4', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#1a1a2e', border: 'none', borderRadius: '8px', color: '#f0f0f0' }} />
              <Area type="monotone" dataKey="burned" stroke="#ff7043" strokeWidth={2} fill="url(#gBurned)" name="Burned" />
              <Area type="monotone" dataKey="intake" stroke="#4f8ef7" strokeWidth={2} fill="url(#gIntake)" name="Intake" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card radial-card">
          <div className="card-header">
            <h3>Today's Goals</h3>
          </div>
          <div className="radial-wrap">
            <ResponsiveContainer width="100%" height={180}>
              <RadialBarChart cx="50%" cy="50%" innerRadius="40%" outerRadius="100%" data={radialData} startAngle={90} endAngle={-270}>
                <RadialBar dataKey="value" background={{ fill: 'rgba(255,255,255,0.04)' }} cornerRadius={6} />
                <Tooltip contentStyle={{ background: '#1a1a2e', border: 'none', borderRadius: '8px', color: '#f0f0f0' }} formatter={(v) => `${v}%`} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="radial-legend">
              {radialData.map(d => (
                <div key={d.name} className="legend-item">
                  <span className="legend-dot" style={{ background: d.fill }} />
                  <span>{d.name}</span>
                  <span style={{ color: d.fill, fontWeight: 600 }}>{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Heart Rate + Workouts + Achievements */}
      <div className="bottom-row">
        <div className="card heart-card">
          <div className="card-header">
            <h3>Heart Rate</h3>
            <span className="live-badge"><span className="live-dot" /> Live</span>
          </div>
          <div className="bpm-display">
            <Heart size={22} color="#f759ab" fill="#f759ab" />
            <span className="bpm-value">78</span>
            <span className="bpm-label">bpm</span>
          </div>
          <ResponsiveContainer width="100%" height={130}>
            <AreaChart data={heartRateData} margin={{ top: 0, right: 5, left: -30, bottom: 0 }}>
              <defs>
                <linearGradient id="gHR" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f759ab" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#f759ab" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="time" tick={{ fill: '#8892a4', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis domain={[50, 180]} tick={{ fill: '#8892a4', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#1a1a2e', border: 'none', borderRadius: '8px', color: '#f0f0f0' }} formatter={(v) => [`${v} bpm`]} />
              <Area type="monotone" dataKey="bpm" stroke="#f759ab" strokeWidth={2} fill="url(#gHR)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card workouts-card">
          <div className="card-header">
            <h3>Today's Workouts</h3>
            <button className="icon-btn"><ChevronRight size={16} /></button>
          </div>
          <div className="workouts-list">
            {workouts.map(w => <WorkoutCard key={w.name} {...w} />)}
          </div>
        </div>

        <div className="card goals-card">
          <div className="card-header">
            <h3>Daily Goals</h3>
            <Target size={16} color="#00d4aa" />
          </div>
          <div className="goals-list">
            {goals.map(g => <GoalBar key={g.label} {...g} />)}
          </div>
          <div className="achievements-mini">
            <p className="section-subtitle">Achievements</p>
            <div className="achievements-grid">
              {achievements.map(a => (
                <div key={a.title} className={`ach-item ${a.unlocked ? 'unlocked' : 'locked'}`}>
                  <span className="ach-icon">{a.icon}</span>
                  <span className="ach-title">{a.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── App Shell ────────────────────────────────────────────────────────────────
export default function App() {
  const [active, setActive] = useState('Dashboard')

  return (
    <div className="app-shell">
      <Sidebar active={active} setActive={setActive} />
      <div className="main-area">
        {/* Topbar */}
        <header className="topbar">
          <div>
            <h2 className="page-title">{active}</h2>
            <p className="page-subtitle">Saturday, March 28 · Welcome back, Alex!</p>
          </div>
          <div className="topbar-actions">
            <button className="icon-btn"><Search size={18} /></button>
            <button className="icon-btn notif"><Bell size={18} /><span className="notif-dot" /></button>
            <div className="avatar">A</div>
          </div>
        </header>

        {/* Content */}
        <main className="content">
          {active === 'Dashboard' ? (
            <Dashboard />
          ) : (
            <div className="placeholder-page">
              <Zap size={48} color="#00d4aa" opacity={0.4} />
              <p>Coming soon — <strong>{active}</strong></p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
