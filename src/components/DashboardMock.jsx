import { motion } from "framer-motion";

// Abstract dashboard mockup used as a stand-in for a real product screenshot.
// Replace with an actual screenshot of the platform when available.
export default function DashboardMock() {
  return (
    <motion.div
      whileHover={{ scale: 1.015 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="relative w-full h-full bg-[#F4EFE3] overflow-hidden"
    >
      {/* browser chrome */}
      <div className="flex items-center gap-1.5 px-4 py-3 bg-white/70 border-b border-ink/10">
        <span className="w-2.5 h-2.5 rounded-full bg-[#FB9B8F]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#FDC3A1]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#F57799]" />
        <span className="ml-4 font-mono text-[10px] text-ink/40">
          portal.metrokota.go.id/dashboard
        </span>
      </div>

      <div className="flex h-full">
        {/* sidebar */}
        <div className="w-14 sm:w-20 bg-white/60 border-r border-ink/10 py-4 flex flex-col items-center gap-3">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={`w-6 h-6 rounded-md ${i === 0 ? "bg-highlight" : "bg-ink/10"}`}
            />
          ))}
        </div>

        {/* main content */}
        <div className="flex-1 p-4 sm:p-6">
          <div className="grid grid-cols-3 gap-3 mb-4">
            {["#FDC3A1", "#FB9B8F", "#F57799"].map((c, i) => (
              <div key={i} className="rounded-lg bg-white/80 p-3 shadow-sm">
                <span
                  className="block w-8 h-2 rounded-full mb-2"
                  style={{ backgroundColor: c }}
                />
                <span className="block w-12 h-4 rounded bg-ink/15" />
              </div>
            ))}
          </div>

          <div className="rounded-lg bg-white/80 p-4 shadow-sm h-24 sm:h-32 flex items-end gap-2">
            {[40, 65, 50, 80, 60, 90, 70].map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-t-sm bg-highlight/70"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
