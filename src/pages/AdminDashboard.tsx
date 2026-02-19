import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';
import {
  Brain, LayoutDashboard, Users, Stethoscope, CalendarCheck,
  BarChart3, Settings, LogOut, Menu, X, Moon, Sun, TrendingUp, TrendingDown,
} from 'lucide-react';

const sidebarItems = [
  { key: 'dashboard', icon: LayoutDashboard },
  { key: 'users', icon: Users },
  { key: 'doctors', icon: Stethoscope },
  { key: 'appointments', icon: CalendarCheck },
  { key: 'analytics', icon: BarChart3 },
  { key: 'settings', icon: Settings },
];

const mockUsers = [
  { id: 1, name: 'Sarah Johnson', email: 'sarah@example.com', role: 'Patient', status: 'Active' },
  { id: 2, name: 'Dr. Michael Chen', email: 'chen@hospital.com', role: 'Doctor', status: 'Active' },
  { id: 3, name: 'Emily Davis', email: 'emily@example.com', role: 'Patient', status: 'Pending' },
  { id: 4, name: 'Dr. Ana Lopez', email: 'ana@clinic.com', role: 'Doctor', status: 'Active' },
  { id: 5, name: 'James Wilson', email: 'james@example.com', role: 'Patient', status: 'Inactive' },
];

const AdminDashboard = () => {
  const { t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const stats = [
    { key: 'totalUsers', value: '24,521', change: '+12%', up: true, icon: Users },
    { key: 'totalDoctors', value: '3,847', change: '+8%', up: true, icon: Stethoscope },
    { key: 'totalAppointments', value: '18,203', change: '+23%', up: true, icon: CalendarCheck },
    { key: 'revenue', value: '$142K', change: '-3%', up: false, icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 glass-strong border-r border-border transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static`}>
        <div className="flex items-center gap-2 p-6 border-b border-border">
          <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center glow-sm">
            <Brain className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-display font-bold gradient-text">DocIA</span>
          <span className="ml-auto text-xs font-medium text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">Admin</span>
        </div>

        <nav className="p-4 space-y-1">
          {sidebarItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.key;
            return (
              <button
                key={item.key}
                onClick={() => { setActiveTab(item.key); setSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'gradient-primary text-primary-foreground glow-sm'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                }`}
              >
                <Icon className="w-5 h-5" />
                {t(`admin.${item.key}`)}
              </button>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground transition-all"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </Link>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-background/60 backdrop-blur-sm z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main */}
      <main className="flex-1 min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-30 glass-strong border-b border-border px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-secondary text-muted-foreground">
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-lg font-display font-semibold text-foreground capitalize">{t(`admin.${activeTab}`)}</h1>
          </div>
          <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-secondary text-muted-foreground">
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </header>

        <div className="p-6">
          {activeTab === 'dashboard' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              {/* Stats grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, i) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={stat.key}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="glass rounded-xl p-6"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <span className={`text-xs font-medium flex items-center gap-1 ${stat.up ? 'text-emerald-500' : 'text-red-500'}`}>
                          {stat.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                          {stat.change}
                        </span>
                      </div>
                      <div className="text-2xl font-display font-bold text-foreground">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{t(`admin.${stat.key}`)}</div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Recent users table */}
              <div className="glass rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-border">
                  <h2 className="font-display font-semibold text-foreground">Recent Users</h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase">Name</th>
                        <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase">Email</th>
                        <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase">Role</th>
                        <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockUsers.map(user => (
                        <tr key={user.id} className="border-b border-border/50 hover:bg-secondary/50 transition-colors">
                          <td className="px-6 py-4 text-sm font-medium text-foreground">{user.name}</td>
                          <td className="px-6 py-4 text-sm text-muted-foreground">{user.email}</td>
                          <td className="px-6 py-4">
                            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                              user.role === 'Doctor' ? 'bg-primary/10 text-primary' : 'bg-secondary text-secondary-foreground'
                            }`}>{user.role}</span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                              user.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500'
                              : user.status === 'Pending' ? 'bg-amber-500/10 text-amber-500'
                              : 'bg-red-500/10 text-red-500'
                            }`}>{user.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab !== 'dashboard' && (
            <div className="flex items-center justify-center h-64 glass rounded-xl">
              <p className="text-muted-foreground font-medium">{t(`admin.${activeTab}`)} — Coming soon</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
