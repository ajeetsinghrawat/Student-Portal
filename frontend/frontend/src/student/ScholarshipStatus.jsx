const ScholarshipStatus = () => {
  // Example: eligibility and status from backend
  const eligible = true;
  const status = 'Approved'; // Could be 'Pending', 'Rejected', etc.

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Scholarship Status</h1>
        <p className="text-gray-600">Check your scholarship eligibility and application status</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <span className="text-lg font-medium text-gray-700">Scholarship Eligibility</span>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
              eligible 
                ? 'bg-green-100 text-green-800' 
                : 'bg-red-100 text-red-800'
            }`}>
              {eligible ? 'Eligible' : 'Not Eligible'}
            </span>
          </div>
          
          {eligible && (
            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
              <span className="text-lg font-medium text-gray-700">Application Status</span>
              <span className="px-3 py-1 rounded-full text-sm font-semibold bg-[#0056CC] bg-opacity-10 text-[#0056CC]">
                {status}
              </span>
            </div>
          )}

          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-start space-x-3">
              <span className="text-green-500 text-xl">🎓</span>
              <div>
                <h3 className="font-semibold text-green-800 mb-1">Congratulations!</h3>
                <p className="text-green-700 text-sm">
                  You are eligible for the scholarship program. Your application has been approved and you will receive further details via email.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ScholarshipStatus 