export default function FeatureCard({ Icon, title, children, gradient = "from-pink-500 to-purple-500" }) {
  return (
    <div className="group relative flex flex-col items-center text-center p-8 bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl hover:shadow-pink-500/25 transform hover:scale-110 transition-all duration-500 overflow-hidden border-2 border-white/30">
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>
      {Icon && (
        <div className={`relative w-20 h-20 bg-gradient-to-br ${gradient} rounded-3xl flex items-center justify-center mb-8 shadow-2xl group-hover:shadow-pink-500/50 transition-all duration-500`}>
          <Icon className="w-10 h-10 text-white" />
          <div className={`absolute inset-0 bg-gradient-to-br ${gradient} rounded-3xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-500`}></div>
        </div>
      )}
      
      <h3 className="relative text-2xl font-black mb-6 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-pink-200 group-hover:to-cyan-200 transition-all duration-500">
        {title}
      </h3>
      
      <p className="relative text-gray-200 text-lg leading-relaxed group-hover:text-white transition-colors duration-500 font-medium">
        {children}
      </p>

      <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500`}></div>
    </div>
  );
}