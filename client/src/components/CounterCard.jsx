function CounterCard({ name, lastNumber, onNext }) {
  const formattedNumber = String(lastNumber).padStart(3, "0");

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
      <p className="text-gray-500 text-sm">Loket</p>

      <h3 className="text-3xl font-bold text-blue-600 mt-2">{name}</h3>

      <div className="mt-5 border-t pt-4">
        <p className="text-sm text-gray-500">Nomor Terakhir</p>

        <p className="text-2xl font-bold mt-1">
          {name}-{formattedNumber}
        </p>
      </div>

      <p className="text-xs text-gray-400 mt-4">Kapasitas: {lastNumber} / 100</p>

      <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed" onClick={() => onNext(name)} disabled={lastNumber >= 100}>
        Next
      </button>
    </div>
  );
}

export default CounterCard;
