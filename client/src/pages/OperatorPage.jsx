import CounterCard from "../components/CounterCard";

function OperatorPage({ counters, onNext, onReset }) {
  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <header className="bg-white border-b px-6 py-4">
        <h1 className="text-2xl font-bold text-blue-600">QueueFlow</h1>
        <p className="text-sm text-gray-500">Digital Queue Management System</p>
      </header>

      {/* Main Content */}
      <main className="p-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Operator Dashboard</h2>
          <p className="text-gray-500 mt-1">Kelola pemanggilan nomor antrean.</p>
          <button onClick={onReset} className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">
            Reset Semua Antrean
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-white rounded-xl p-5 shadow-sm">
            <p className="text-gray-500 text-sm">Total Loket</p>
            <h3 className="text-3xl font-bold mt-2">4</h3>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm">
            <p className="text-gray-500 text-sm">Total Kapasitas</p>
            <h3 className="text-3xl font-bold mt-2">400</h3>
          </div>
        </div>

        {/* Counter Cards */}
        <h3 className="text-lg font-bold text-gray-800 mb-4">Daftar Loket</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {counters.map((counter) => (
            <CounterCard key={counter.name} name={counter.name} lastNumber={counter.lastNumber} onNext={onNext}></CounterCard>
          ))}
        </div>
      </main>
    </div>
  );
}

export default OperatorPage;
