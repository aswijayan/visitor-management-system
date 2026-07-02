function RecentVisitorsTable({ visitors }) {

  const getStatusColor = (status) => {

    switch (status) {

      case "Approved":
        return "text-green-400";

      case "Pending":
        return "text-yellow-400";

      case "Rejected":
        return "text-red-400";

      default:
        return "text-white";

    }

  };

  return (

    <div className="bg-slate-800 rounded-2xl border border-slate-700 shadow-lg p-6 mt-12 overflow-x-auto">

      <div className="flex justify-between items-center mb-6">

        <div>

          <h2 className="text-2xl font-bold text-white">
            Recent Visitors
          </h2>

          <p className="text-slate-400 text-sm mt-1">
            Latest visitor records
          </p>

        </div>

      </div>

      <table className="w-full">

        <thead>

          <tr className="border-b border-slate-700 text-slate-400">

            <th className="text-left py-4">Visitor</th>

            <th className="text-left py-4">Company</th>

            <th className="text-left py-4">Purpose</th>

            <th className="text-left py-4">Person To Meet</th>

            <th className="text-left py-4">Visit Date</th>

            <th className="text-left py-4">Status</th>

          </tr>

        </thead>

        <tbody>

          {visitors.length > 0 ? (

            visitors
              .slice()
              .reverse()
              .slice(0, 5)
              .map((visitor) => (

                <tr
                  key={visitor.id}
                  className="border-b border-slate-700 hover:bg-slate-700 transition"
                >

                  <td className="py-5 text-white font-medium">

                    {visitor.visitor_name}

                  </td>

                  <td className="text-slate-300">

                    {visitor.company}

                  </td>

                  <td className="text-slate-300">

                    {visitor.purpose}

                  </td>

                  <td className="text-slate-300">

                    {visitor.person_to_meet}

                  </td>

                  <td className="text-slate-300">

                    {visitor.visit_date?.split("T")[0]}

                  </td>

                  <td>

                    <span
                      className={`font-semibold ${getStatusColor(visitor.status)}`}
                    >

                      {visitor.status}

                    </span>

                  </td>

                </tr>

              ))

          ) : (

            <tr>

              <td
                colSpan="6"
                className="text-center text-slate-400 py-10"
              >

                No Visitors Found

              </td>

            </tr>

          )}

        </tbody>

      </table>

    </div>

  );

}

export default RecentVisitorsTable;