function QuickActionCard({
    title,
    description,
    icon: Icon,
    color,
    onClick,
}) {

    return (

        <div
            onClick={onClick}
            className={`
            group
            cursor-pointer
            rounded-3xl
            p-8
            ${color}
            transition-all
            duration-300
            hover:-translate-y-2
            hover:shadow-2xl
            `}
        >

            <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center">

                <Icon size={32} className="text-white"/>

            </div>

            <h2 className="text-white text-3xl font-bold mt-8">

                {title}

            </h2>

            <p className="text-slate-300 mt-4">

                {description}

            </p>

            <div className="mt-10 flex justify-between items-center">

                <span className="text-white font-semibold">

                    Continue

                </span>

                <span className="group-hover:translate-x-2 transition">

                    →

                </span>

            </div>

        </div>

    );

}

export default QuickActionCard;