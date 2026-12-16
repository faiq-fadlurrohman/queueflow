function DisplayScreen({ counters }) {
  return (
    <div className="min-h-screen bg-gray-950 p-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-white">QUEUEFLOW</h1>
          <p className="text-gray-400 mt-2">INFORMASI PEMANGGILAN ANTREAN</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {counters.map((counter) => (
            <div key={counter.name} className="bg-slate-800 rounded-2xl p-8 text-center">
              <h2 className="text-2xl font-bold text-blue-400">LOKET {counter.name}</h2>

              <p className="text-5xl font-bold text-white mt-5">
                {counter.name}-{String(counter.lastNumber).padStart(3, "0")}
              </p>

              <p className="text-gray-400 mt-4">Nomor Terakhir</p>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-400 mt-10">Mohon menuju loket sesuai nomor antrean Anda.</p>
      </div>
    </div>
  );
}

export default DisplayScreen;
