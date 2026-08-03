const availability = ["Freelance", "Consulting", "Remote", "Contract"];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="py-14 border-t border-ink/10">
      <div className="max-w-[1320px] mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-10">
          <div>
            <p className="font-display font-semibold text-lg mb-3">
              Available for
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {availability.map((a) => (
                <span key={a} className="flex items-center gap-2 text-sm text-ink/70">
                  <span className="text-highlight">✓</span>
                  {a}
                </span>
              ))}
            </div>
          </div>
          <div className="text-sm text-ink/60 md:text-right">
            <p>Based in Lampung, Indonesia</p>
            <p className="font-mono text-xs mt-1">UTC+7</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-8 border-t border-ink/10 text-sm text-ink/60">
          <p>© {year} VIDITECH — Sidi Mustaqbal. All rights reserved.</p>
          <p className="font-mono">Building Reliable Software</p>
        </div>
      </div>
    </footer>
  );
}
