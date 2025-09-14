type Filter = 'ALL' | 'PENDING' | 'COMPLETED';

export default function StatusFilter({
                                         value,
                                         onChange,
                                     }: {
    value: Filter;
    onChange: (v: Filter) => void;
}) {
    const base = 'rounded-full border px-3 py-1 text-xs';
    const active = 'bg-gray-900 text-white border-gray-900';
    const idle = 'bg-white text-gray-700 hover:bg-gray-50';

    return (
        <div className="flex gap-2">
            {(['ALL', 'PENDING', 'COMPLETED'] as Filter[]).map((v) => (
                <button
                    key={v}
                    className={`${base} ${value === v ? active : idle}`}
                    onClick={() => onChange(v)}
                    type="button"
                >
                    {v}
                </button>
            ))}
        </div>
    );
}
