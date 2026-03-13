import re

# 1. Fix Script.tsx widths and stats
with open("src/pages/Script.tsx", "r") as f:
    script_content = f.read()

# Make Script.tsx responsive max-width instead of fixed max-width, or just w-full max-w-[1000px]
# Actually it already has `max-w-[1000px] mx-auto` which is responsive.
# But grid-cols-3 will break on mobile. We need grid-cols-1 lg:grid-cols-3
script_content = script_content.replace('className="grid grid-cols-3 gap-8 relative z-10"', 'className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10"')
script_content = script_content.replace('className="col-span-2 flex flex-col gap-8"', 'className="lg:col-span-2 flex flex-col gap-8"')

# Fix Header flex items to wrap on mobile
script_content = script_content.replace('className="flex items-start justify-between mb-12 relative z-10"', 'className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-0 mb-12 relative z-10"')

# Fix Game Stats
stats_search = """                 <div className="flex justify-between items-center bg-white/[0.02] px-3 py-2.5 rounded-lg border border-white/5 hover:bg-white/5 transition-colors">
                    <span className="text-[11px] font-bold text-gray-500 tracking-widest uppercase">Total Executions</span>
                    <span className="text-[12px] font-black text-white">1.2M+</span>
                 </div>
                 <div className="flex justify-between items-center bg-white/[0.02] px-3 py-2.5 rounded-lg border border-white/5 hover:bg-white/5 transition-colors">
                    <span className="text-[11px] font-bold text-gray-500 tracking-widest uppercase">Active Users</span>
                    <span className="text-[12px] font-black text-[#00d2ff]">8,432</span>
                 </div>
                 <div className="flex justify-between items-center bg-white/[0.02] px-3 py-2.5 rounded-lg border border-white/5 hover:bg-white/5 transition-colors">
                    <span className="text-[11px] font-bold text-gray-500 tracking-widest uppercase">Ban Rate</span>
                    <span className="text-[12px] font-black text-[#22c55e]">0.00%</span>
                 </div>"""

stats_replace = """                 <div className="flex justify-between items-center bg-white/[0.02] px-3 py-2.5 rounded-lg border border-white/5 hover:bg-white/5 transition-colors">
                    <span className="text-[11px] font-bold text-gray-500 tracking-widest uppercase">Active Players</span>
                    <span className="text-[12px] font-black text-white">45.2K</span>
                 </div>
                 <div className="flex justify-between items-center bg-white/[0.02] px-3 py-2.5 rounded-lg border border-white/5 hover:bg-white/5 transition-colors">
                    <span className="text-[11px] font-bold text-gray-500 tracking-widest uppercase">Total Visits</span>
                    <span className="text-[12px] font-black text-[#00d2ff]">8.4B+</span>
                 </div>
                 <div className="flex justify-between items-center bg-white/[0.02] px-3 py-2.5 rounded-lg border border-white/5 hover:bg-white/5 transition-colors">
                    <span className="text-[11px] font-bold text-gray-500 tracking-widest uppercase">Last Updated</span>
                    <span className="text-[12px] font-black text-[#22c55e]">{activeGame.lastUpdated}</span>
                 </div>"""

script_content = script_content.replace(stats_search, stats_replace)

with open("src/pages/Script.tsx", "w") as f:
    f.write(script_content)


# 2. Fix Home.tsx flex layout and widths
with open("src/pages/Home.tsx", "r") as f:
    home_content = f.read()

home_content = home_content.replace('className="flex gap-12 flex-1 pb-10"', 'className="flex flex-col lg:flex-row gap-12 flex-1 pb-10"')
home_content = home_content.replace('className="w-[380px] shrink-0"', 'className="w-full lg:w-[380px] shrink-0"')

with open("src/pages/Home.tsx", "w") as f:
    f.write(home_content)

print("Updates complete.")
