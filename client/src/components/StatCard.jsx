function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  iconBg,
  valueColor = "text-white",
}) {
  return (
    <div
      className="
        group
        bg-slate-900
        border
        border-slate-800
        rounded-3xl
        p-6
        transition-all
        duration-300
        hover:border-red-600
        hover:-translate-y-2
        hover:shadow-2xl
      "
    >
      <div className="flex justify-between items-start">

        <div>

          <p className="text-slate-400 text-sm">
            {title}
          </p>

          <h2 className={`text-5xl font-bold mt-4 ${valueColor}`}>
            {value}
          </h2>

          <p className="text-slate-500 mt-4 text-sm">
            {subtitle}
          </p>

        </div>

        <div
          className={`
            w-14
            h-14
            rounded-2xl
            flex
            items-center
            justify-center
            ${iconBg}
          `}
        >
          <Icon size={28} className="text-white" />
        </div>

      </div>
    </div>
  );
}

export default StatCard;