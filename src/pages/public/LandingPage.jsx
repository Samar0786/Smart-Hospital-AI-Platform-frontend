import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function LandingPage() {
  const { isAuthenticated, user } = useAuth();
  const dashboardPath = user ? `/dashboard/${user.role}` : '/login';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white overflow-hidden">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 md:px-12 py-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center font-bold text-lg shadow-lg shadow-blue-500/25">
            H+
          </div>
          <span className="text-xl font-bold">SmartHospital</span>
        </div>
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <Link to={dashboardPath} className="btn-primary">Go to Dashboard →</Link>
          ) : (
            <>
              <Link to="/login" className="btn-secondary bg-transparent border-white/20 text-white hover:bg-white/10">Login</Link>
              <Link to="/register" className="btn-primary">Get Started</Link>
            </>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 md:px-12 py-20 md:py-32 text-center relative">
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-blue-300 mb-8 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            AI-Powered Healthcare Platform
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
            Smart Healthcare,
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
              Powered by AI
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Predict disease risk with machine learning, manage appointments seamlessly, and deliver better patient outcomes — all from one intelligent platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="btn-primary text-base px-8 py-4 rounded-2xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 text-center">
              Start Free Today →
            </Link>
            <a href="#features" className="btn-secondary bg-white/5 border-white/15 text-white hover:bg-white/10 text-base px-8 py-4 rounded-2xl text-center">
              Explore Features
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="relative z-10 max-w-3xl mx-auto mt-20 grid grid-cols-3 gap-8">
          {[
            { value: '3', label: 'Disease Models' },
            { value: '99%', label: 'Uptime' },
            { value: '< 2s', label: 'Prediction Time' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">{stat.value}</p>
              <p className="text-sm text-slate-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 md:px-12 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Everything You Need</h2>
          <p className="text-slate-400 text-center mb-16 max-w-xl mx-auto">A complete hospital management solution with AI-powered disease prediction capabilities.</p>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: '🧬',
                title: 'AI Disease Prediction',
                desc: 'Predict heart, liver, and diabetes disease risk using advanced machine learning models with real-time probability scores.',
                gradient: 'from-blue-500/20 to-cyan-500/20',
              },
              {
                icon: '📅',
                title: 'Smart Scheduling',
                desc: 'Doctors create time slots, patients book with ease. Automatic capacity management prevents overbooking.',
                gradient: 'from-purple-500/20 to-pink-500/20',
              },
              {
                icon: '🛡️',
                title: 'Role-Based Access',
                desc: 'Patients, doctors, and admins each get their own secure dashboard with appropriate permissions.',
                gradient: 'from-emerald-500/20 to-teal-500/20',
              },
              {
                icon: '📊',
                title: 'Medical Reports',
                desc: 'Complete prediction reports with risk levels, probability scores, doctor notes, and prescriptions.',
                gradient: 'from-amber-500/20 to-orange-500/20',
              },
              {
                icon: '🔐',
                title: 'Secure Authentication',
                desc: 'JWT-based sessions with bcrypt password hashing. Your data is always protected.',
                gradient: 'from-rose-500/20 to-red-500/20',
              },
              {
                icon: '☁️',
                title: 'Cloud Database',
                desc: 'MongoDB Atlas ensures your medical records are safe, scalable, and always available.',
                gradient: 'from-sky-500/20 to-indigo-500/20',
              },
            ].map((f, i) => (
              <div
                key={i}
                className={`bg-gradient-to-br ${f.gradient} border border-white/5 rounded-2xl p-6 backdrop-blur-sm hover:border-white/15 transition-all duration-300 hover:-translate-y-1`}
              >
                <span className="text-4xl mb-4 block">{f.icon}</span>
                <h3 className="text-lg font-bold mb-2">{f.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="px-6 md:px-12 py-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Built for Everyone</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '🧑‍⚕️', role: 'Doctor', features: ['Create consultation slots', 'Predict disease risk with AI', 'Write notes & prescriptions', 'View patient reports'] },
              { icon: '🏥', role: 'Patient', features: ['Book appointments easily', 'View risk reports', 'Track health history', 'Access prescriptions'] },
              { icon: '👨‍💼', role: 'Admin', features: ['Manage all users', 'View all appointments', 'Monitor all reports', 'System-wide overview'] },
            ].map((r, i) => (
              <div key={i} className="glass rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-300">
                <span className="text-5xl mb-4 block">{r.icon}</span>
                <h3 className="text-xl font-bold mb-4">{r.role}</h3>
                <ul className="text-sm text-slate-300 space-y-2">
                  {r.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 justify-center">
                      <span className="text-emerald-400">✓</span> {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-12 py-20">
        <div className="max-w-3xl mx-auto text-center glass rounded-3xl p-12">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Healthcare?</h2>
          <p className="text-slate-300 mb-8">Join our AI-powered platform and deliver better patient outcomes today.</p>
          <Link to="/register" className="btn-primary text-base px-10 py-4 rounded-2xl shadow-lg shadow-blue-500/25">
            Create Your Account →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 px-6 md:px-12 py-8 text-center">
        <p className="text-sm text-slate-500">© 2026 SmartHospital AI Platform. Built with ❤️ by Samar.</p>
      </footer>
    </div>
  );
}
